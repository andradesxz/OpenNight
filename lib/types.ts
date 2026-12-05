export type Categoria = 'bar' | 'balada' | 'restaurante' | 'show' | 'evento_universitario' | 'rooftop' | 'pub' | 'lounge'

export type PrecoFaixa = '$' | '$$' | '$$$' | '$$$$'

export type TipoEvento = 'festa' | 'show' | 'happy_hour' | 'promocao' | 'evento_especial'

export type TipoUsuario = 'usuario' | 'estabelecimento' | 'admin'

export interface Profile {
  id: string
  nome: string | null
  avatar_url: string | null
  tipo: TipoUsuario
  created_at: string
}

export interface Local {
  id: string
  nome: string
  slug: string
  categoria: Categoria
  descricao: string | null
  endereco: string
  bairro: string
  cidade: string
  estado: string
  latitude: number
  longitude: number
  preco: PrecoFaixa | null
  horario_abertura: string | null
  horario_fechamento: string | null
  dias_funcionamento: string[] | null
  telefone: string | null
  whatsapp: string | null
  instagram: string | null
  website: string | null
  foto_capa: string | null
  fotos: string[] | null
  tags: string[] | null
  destaque: boolean
  verificado: boolean
  owner_id: string | null
  media_avaliacoes: number
  total_avaliacoes: number
  created_at: string
  updated_at: string
}

export interface Evento {
  id: string
  local_id: string
  nome: string
  descricao: string | null
  data: string
  hora_inicio: string
  hora_fim: string | null
  valor: number | null
  valor_promocional: number | null
  tipo: TipoEvento | null
  foto_capa: string | null
  link_ingresso: string | null
  destaque: boolean
  created_at: string
  local?: Local
}

export interface Avaliacao {
  id: string
  usuario_id: string
  local_id: string
  nota: number
  comentario: string | null
  fotos: string[] | null
  created_at: string
  profile?: Profile
}

export interface Favorito {
  id: string
  usuario_id: string
  local_id: string
  created_at: string
  local?: Local
}

export interface LocalComEventos extends Local {
  eventos?: Evento[]
  avaliacoes?: Avaliacao[]
}

export const CATEGORIAS: { value: Categoria; label: string; icon: string }[] = [
  { value: 'bar', label: 'Bar', icon: '🍺' },
  { value: 'balada', label: 'Balada', icon: '🎉' },
  { value: 'restaurante', label: 'Restaurante', icon: '🍽️' },
  { value: 'show', label: 'Show', icon: '🎸' },
  { value: 'rooftop', label: 'Rooftop', icon: '🌃' },
  { value: 'pub', label: 'Pub', icon: '🍻' },
  { value: 'lounge', label: 'Lounge', icon: '🍸' },
  { value: 'evento_universitario', label: 'Universitário', icon: '🎓' },
]

export const PRECOS: { value: PrecoFaixa; label: string }[] = [
  { value: '$', label: 'Barato' },
  { value: '$$', label: 'Moderado' },
  { value: '$$$', label: 'Caro' },
  { value: '$$$$', label: 'Luxo' },
]

export const BAIRROS_SP = [
  'Vila Madalena',
  'Pinheiros',
  'Jardins',
  'Itaim Bibi',
  'Moema',
  'Consolação',
  'Barra Funda',
  'República',
  'Liberdade',
  'Cerqueira César',
  'Jardim Paulista',
  'Água Branca',
]
