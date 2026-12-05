-- Tabela de perfis de usuários
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome TEXT,
  avatar_url TEXT,
  tipo TEXT DEFAULT 'usuario' CHECK (tipo IN ('usuario', 'estabelecimento', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_all" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- Trigger para criar perfil automaticamente
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, nome, tipo)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'nome', new.email),
    COALESCE(new.raw_user_meta_data ->> 'tipo', 'usuario')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Tabela de locais/estabelecimentos
CREATE TABLE IF NOT EXISTS public.locais (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  categoria TEXT NOT NULL CHECK (categoria IN ('bar', 'balada', 'restaurante', 'show', 'evento_universitario', 'rooftop', 'pub', 'lounge')),
  descricao TEXT,
  endereco TEXT NOT NULL,
  bairro TEXT NOT NULL,
  cidade TEXT DEFAULT 'São Paulo',
  estado TEXT DEFAULT 'SP',
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  preco TEXT CHECK (preco IN ('$', '$$', '$$$', '$$$$')),
  horario_abertura TIME,
  horario_fechamento TIME,
  dias_funcionamento TEXT[],
  telefone TEXT,
  whatsapp TEXT,
  instagram TEXT,
  website TEXT,
  foto_capa TEXT,
  fotos TEXT[],
  tags TEXT[],
  destaque BOOLEAN DEFAULT FALSE,
  verificado BOOLEAN DEFAULT FALSE,
  owner_id UUID REFERENCES public.profiles(id),
  media_avaliacoes DECIMAL(2, 1) DEFAULT 0,
  total_avaliacoes INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.locais ENABLE ROW LEVEL SECURITY;

CREATE POLICY "locais_select_all" ON public.locais FOR SELECT USING (true);
CREATE POLICY "locais_insert_owner" ON public.locais FOR INSERT WITH CHECK (auth.uid() = owner_id OR owner_id IS NULL);
CREATE POLICY "locais_update_owner" ON public.locais FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "locais_delete_owner" ON public.locais FOR DELETE USING (auth.uid() = owner_id);

-- Tabela de eventos
CREATE TABLE IF NOT EXISTS public.eventos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  local_id UUID REFERENCES public.locais(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  descricao TEXT,
  data DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fim TIME,
  valor DECIMAL(10, 2),
  valor_promocional DECIMAL(10, 2),
  tipo TEXT CHECK (tipo IN ('festa', 'show', 'happy_hour', 'promocao', 'evento_especial')),
  foto_capa TEXT,
  link_ingresso TEXT,
  destaque BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.eventos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "eventos_select_all" ON public.eventos FOR SELECT USING (true);
CREATE POLICY "eventos_insert_owner" ON public.eventos FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.locais WHERE id = local_id AND owner_id = auth.uid())
);
CREATE POLICY "eventos_update_owner" ON public.eventos FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.locais WHERE id = local_id AND owner_id = auth.uid())
);
CREATE POLICY "eventos_delete_owner" ON public.eventos FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.locais WHERE id = local_id AND owner_id = auth.uid())
);

-- Tabela de avaliações
CREATE TABLE IF NOT EXISTS public.avaliacoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  local_id UUID NOT NULL REFERENCES public.locais(id) ON DELETE CASCADE,
  nota INTEGER NOT NULL CHECK (nota >= 1 AND nota <= 5),
  comentario TEXT,
  fotos TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(usuario_id, local_id)
);

ALTER TABLE public.avaliacoes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "avaliacoes_select_all" ON public.avaliacoes FOR SELECT USING (true);
CREATE POLICY "avaliacoes_insert_own" ON public.avaliacoes FOR INSERT WITH CHECK (auth.uid() = usuario_id);
CREATE POLICY "avaliacoes_update_own" ON public.avaliacoes FOR UPDATE USING (auth.uid() = usuario_id);
CREATE POLICY "avaliacoes_delete_own" ON public.avaliacoes FOR DELETE USING (auth.uid() = usuario_id);

-- Tabela de favoritos
CREATE TABLE IF NOT EXISTS public.favoritos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  local_id UUID NOT NULL REFERENCES public.locais(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(usuario_id, local_id)
);

ALTER TABLE public.favoritos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "favoritos_select_own" ON public.favoritos FOR SELECT USING (auth.uid() = usuario_id);
CREATE POLICY "favoritos_insert_own" ON public.favoritos FOR INSERT WITH CHECK (auth.uid() = usuario_id);
CREATE POLICY "favoritos_delete_own" ON public.favoritos FOR DELETE USING (auth.uid() = usuario_id);

-- Função para atualizar média de avaliações
CREATE OR REPLACE FUNCTION public.update_local_rating()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.locais
  SET 
    media_avaliacoes = (
      SELECT ROUND(AVG(nota)::numeric, 1)
      FROM public.avaliacoes
      WHERE local_id = COALESCE(NEW.local_id, OLD.local_id)
    ),
    total_avaliacoes = (
      SELECT COUNT(*)
      FROM public.avaliacoes
      WHERE local_id = COALESCE(NEW.local_id, OLD.local_id)
    ),
    updated_at = NOW()
  WHERE id = COALESCE(NEW.local_id, OLD.local_id);
  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS on_avaliacao_change ON public.avaliacoes;
CREATE TRIGGER on_avaliacao_change
  AFTER INSERT OR UPDATE OR DELETE ON public.avaliacoes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_local_rating();

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_locais_categoria ON public.locais(categoria);
CREATE INDEX IF NOT EXISTS idx_locais_bairro ON public.locais(bairro);
CREATE INDEX IF NOT EXISTS idx_locais_destaque ON public.locais(destaque);
CREATE INDEX IF NOT EXISTS idx_locais_coords ON public.locais(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_eventos_data ON public.eventos(data);
CREATE INDEX IF NOT EXISTS idx_eventos_local ON public.eventos(local_id);
CREATE INDEX IF NOT EXISTS idx_avaliacoes_local ON public.avaliacoes(local_id);
CREATE INDEX IF NOT EXISTS idx_favoritos_usuario ON public.favoritos(usuario_id);
