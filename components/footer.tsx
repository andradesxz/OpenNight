import Link from "next/link"
import { Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold">
                <span className="text-foreground">open</span>
                <span className="gradient-text">Night</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm mb-4">
              A noite é sua. A escolha é nossa.
            </p>
            <p className="text-muted-foreground text-sm">
              Seu guia para os melhores momentos da cidade.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Explorar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/explorar?categoria=bar" className="text-muted-foreground hover:text-foreground transition-colors">
                  Bares
                </Link>
              </li>
              <li>
                <Link href="/explorar?categoria=balada" className="text-muted-foreground hover:text-foreground transition-colors">
                  Baladas
                </Link>
              </li>
              <li>
                <Link href="/explorar?categoria=restaurante" className="text-muted-foreground hover:text-foreground transition-colors">
                  Restaurantes
                </Link>
              </li>
              <li>
                <Link href="/eventos" className="text-muted-foreground hover:text-foreground transition-colors">
                  Eventos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Para Estabelecimentos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/estabelecimento/cadastro" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cadastre seu Estabelecimento
                </Link>
              </li>
              <li>
                <Link href="/estabelecimento/planos" className="text-muted-foreground hover:text-foreground transition-colors">
                  Planos Premium
                </Link>
              </li>
              <li>
                <Link href="/estabelecimento/anuncie" className="text-muted-foreground hover:text-foreground transition-colors">
                  Anuncie Conosco
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Suporte</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/ajuda" className="text-muted-foreground hover:text-foreground transition-colors">
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-muted-foreground hover:text-foreground transition-colors">
                  Fale Conosco
                </Link>
              </li>
              <li>
                <Link href="/termos" className="text-muted-foreground hover:text-foreground transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} openNight. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="https://instagram.com" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href="https://twitter.com" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
