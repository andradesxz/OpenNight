"use client"

import Link from "next/link"
import { Beer, PartyPopper, UtensilsCrossed, Music, Building, CircleDot, Martini, GraduationCap } from "lucide-react"

const categorias = [
  { 
    slug: "bar", 
    label: "Bares", 
    icon: Beer,
    description: "Choppinho gelado e boa conversa",
    gradient: "from-amber-500/20 to-orange-500/20",
    borderColor: "hover:border-amber-500/50"
  },
  { 
    slug: "balada", 
    label: "Baladas", 
    icon: PartyPopper,
    description: "Dance até o sol nascer",
    gradient: "from-pink-500/20 to-purple-500/20",
    borderColor: "hover:border-pink-500/50"
  },
  { 
    slug: "show", 
    label: "Shows", 
    icon: Music,
    description: "Música ao vivo de qualidade",
    gradient: "from-violet-500/20 to-indigo-500/20",
    borderColor: "hover:border-violet-500/50"
  },
  { 
    slug: "restaurante", 
    label: "Restaurantes", 
    icon: UtensilsCrossed,
    description: "Gastronomia de primeira",
    gradient: "from-red-500/20 to-pink-500/20",
    borderColor: "hover:border-red-500/50"
  },
  { 
    slug: "rooftop", 
    label: "Rooftops", 
    icon: Building,
    description: "Vista panorâmica da cidade",
    gradient: "from-cyan-500/20 to-blue-500/20",
    borderColor: "hover:border-cyan-500/50"
  },
  { 
    slug: "pub", 
    label: "Pubs", 
    icon: CircleDot,
    description: "Ambiente descontraído",
    gradient: "from-green-500/20 to-emerald-500/20",
    borderColor: "hover:border-green-500/50"
  },
  { 
    slug: "lounge", 
    label: "Lounges", 
    icon: Martini,
    description: "Sofisticação e bons drinks",
    gradient: "from-fuchsia-500/20 to-purple-500/20",
    borderColor: "hover:border-fuchsia-500/50"
  },
  { 
    slug: "evento_universitario", 
    label: "Universitários", 
    icon: GraduationCap,
    description: "Festas e eventos da galera",
    gradient: "from-yellow-500/20 to-orange-500/20",
    borderColor: "hover:border-yellow-500/50"
  },
]

export function CategoriasSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Explore por <span className="gradient-text">categoria</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Encontre exatamente o tipo de rolê que você está procurando
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categorias.map((categoria) => {
            const Icon = categoria.icon
            return (
              <Link
                key={categoria.slug}
                href={`/explorar?categoria=${categoria.slug}`}
                className={`group relative p-6 rounded-2xl bg-gradient-to-br ${categoria.gradient} border border-border/50 ${categoria.borderColor} transition-all hover:scale-[1.02] card-hover`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-xl bg-background/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-foreground" />
                  </div>
                  <h3 className="font-semibold mb-1">{categoria.label}</h3>
                  <p className="text-xs text-muted-foreground">{categoria.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
