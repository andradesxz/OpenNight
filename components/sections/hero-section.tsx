"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Search, MapPin, Sparkles, Clock, Star, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/explorar?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const quickFilters = [
    { label: "Hoje", icon: Clock, href: "/explorar?aberto=true" },
    { label: "Perto de mim", icon: MapPin, href: "/explorar?perto=true" },
    { label: "Em alta", icon: Sparkles, href: "/explorar?destaque=true" },
  ]

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=1920"
          alt="Vida noturna de São Paulo"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative mx-auto px-4 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <Badge variant="outline" className="mb-6 px-4 py-1.5 border-primary/50 text-primary">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            Descubra os melhores rolês de SP
          </Badge>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-balance">
            Os melhores{" "}
            <span className="gradient-text">rolês</span>
            {" "}estão{" "}
            <span className="gradient-text">aqui</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl">
            Encontre bares, festas, shows e eventos abertos agora na sua região. 
            Avalie, compartilhe e descubra lugares incríveis.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por nome, tipo de rolê ou lugar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-12 pr-32 text-base bg-card/80 backdrop-blur-sm border-border/50 focus:border-primary rounded-xl"
              />
              <Button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-6 bg-primary hover:bg-primary/90 rounded-lg"
              >
                Buscar
              </Button>
            </div>
          </form>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-3">
            {quickFilters.map((filter) => (
              <Button
                key={filter.label}
                variant="outline"
                onClick={() => router.push(filter.href)}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-card/80"
              >
                <filter.icon className="h-4 w-4 mr-2" />
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-border/30">
            <div>
              <p className="text-3xl font-bold gradient-text">500+</p>
              <p className="text-sm text-muted-foreground">Estabelecimentos</p>
            </div>
            <div>
              <p className="text-3xl font-bold gradient-text">50k+</p>
              <p className="text-sm text-muted-foreground">Avaliações</p>
            </div>
            <div>
              <p className="text-3xl font-bold gradient-text">100+</p>
              <p className="text-sm text-muted-foreground">Eventos por semana</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Cards - Desktop only */}
      <div className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 space-y-4 w-[320px]">
        <div className="bg-card/90 backdrop-blur-xl rounded-2xl p-4 border border-border/50 shadow-2xl card-hover">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=100"
                alt="Skye Bar"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold">Skye Bar</h3>
              <p className="text-xs text-muted-foreground">Rooftop · $$$$</p>
            </div>
            <Badge className="ml-auto bg-green-500/20 text-green-400 border-green-500/50">
              Aberto
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span>4.7</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>Jardim Paulista</span>
            </div>
          </div>
        </div>

        <div className="bg-card/90 backdrop-blur-xl rounded-2xl p-4 border border-border/50 shadow-2xl card-hover ml-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=100"
                alt="D-Edge"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold">D-Edge</h3>
              <p className="text-xs text-muted-foreground">Balada · $$$$</p>
            </div>
            <Badge className="ml-auto bg-primary/20 text-primary border-primary/50">
              Em Alta
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span>4.8</span>
            </div>
            <div className="flex items-center gap-1">
              <Compass className="h-4 w-4" />
              <span>Barra Funda</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
