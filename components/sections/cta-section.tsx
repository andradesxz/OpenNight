import Link from "next/link"
import { ArrowRight, Store, Users, Sparkles, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* For Users */}
          <div className="relative p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Para você</h3>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                A noite é sua.
                <br />
                <span className="gradient-text">A escolha é nossa.</span>
              </h2>

              <p className="text-muted-foreground mb-6">
                Crie sua conta gratuitamente e tenha acesso a avaliações, favoritos, 
                recomendações personalizadas e muito mais.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span>Recomendações personalizadas</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span>Rolês em alta</span>
                </div>
              </div>

              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/auth/sign-up">
                  Criar conta grátis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* For Businesses */}
          <div className="relative p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-accent/10 via-accent/5 to-transparent border border-accent/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Store className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Para estabelecimentos</h3>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Divulgue seu
                <br />
                <span className="text-accent">estabelecimento</span>
              </h2>

              <p className="text-muted-foreground mb-6">
                Cadastre seu bar, restaurante ou casa de shows. Alcance milhares de pessoas 
                procurando o próximo rolê perfeito.
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Cadastro gratuito</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Gerencie eventos e promoções</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>Planos premium para mais destaque</span>
                </li>
              </ul>

              <Button asChild size="lg" variant="outline" className="border-accent/50 hover:bg-accent/10">
                <Link href="/estabelecimento/cadastro">
                  Cadastrar estabelecimento
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
