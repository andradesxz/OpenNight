"use client"

import Link from "next/link"
import Image from "next/image"
import { Star, MapPin, Clock, Heart, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Local } from "@/lib/types"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface LocalCardProps {
  local: Local
  variant?: "default" | "compact" | "featured"
  showFavorite?: boolean
}

function getCategoriaIcon(categoria: string): string {
  const icons: Record<string, string> = {
    bar: "🍺",
    balada: "🎉",
    restaurante: "🍽️",
    show: "🎸",
    rooftop: "🌃",
    pub: "🍻",
    lounge: "🍸",
    evento_universitario: "🎓",
  }
  return icons[categoria] || "📍"
}

function getCategoriaLabel(categoria: string): string {
  const labels: Record<string, string> = {
    bar: "Bar",
    balada: "Balada",
    restaurante: "Restaurante",
    show: "Show",
    rooftop: "Rooftop",
    pub: "Pub",
    lounge: "Lounge",
    evento_universitario: "Universitário",
  }
  return labels[categoria] || categoria
}

function isOpenNow(horarioAbertura: string | null, horarioFechamento: string | null): boolean {
  if (!horarioAbertura || !horarioFechamento) return false
  
  const now = new Date()
  const currentTime = now.getHours() * 60 + now.getMinutes()
  
  const [openHour, openMin] = horarioAbertura.split(":").map(Number)
  const [closeHour, closeMin] = horarioFechamento.split(":").map(Number)
  
  const openTime = openHour * 60 + openMin
  let closeTime = closeHour * 60 + closeMin
  
  // Handle overnight hours (e.g., 22:00 - 05:00)
  if (closeTime < openTime) {
    closeTime += 24 * 60
    const adjustedCurrent = currentTime < openTime ? currentTime + 24 * 60 : currentTime
    return adjustedCurrent >= openTime && adjustedCurrent <= closeTime
  }
  
  return currentTime >= openTime && currentTime <= closeTime
}

export function LocalCard({ local, variant = "default", showFavorite = true }: LocalCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const isOpen = isOpenNow(local.horario_abertura, local.horario_fechamento)

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    setIsLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      window.location.href = "/auth/login"
      return
    }

    if (isFavorite) {
      await supabase
        .from("favoritos")
        .delete()
        .eq("usuario_id", user.id)
        .eq("local_id", local.id)
    } else {
      await supabase
        .from("favoritos")
        .insert({ usuario_id: user.id, local_id: local.id })
    }
    
    setIsFavorite(!isFavorite)
    setIsLoading(false)
  }

  if (variant === "compact") {
    return (
      <Link href={`/local/${local.slug}`} className="group block">
        <div className="flex gap-3 p-3 rounded-xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all card-hover">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
            <Image
              src={local.foto_capa || "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=200"}
              alt={local.nome}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm truncate">{local.nome}</h3>
              {local.verificado && (
                <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />
              )}
            </div>
            <p className="text-xs text-muted-foreground">{getCategoriaLabel(local.categoria)} · {local.preco}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-accent text-accent" />
                <span className="text-xs font-medium">{local.media_avaliacoes.toFixed(1)}</span>
              </div>
              <span className={`text-xs ${isOpen ? "text-green-500" : "text-muted-foreground"}`}>
                {isOpen ? "Aberto" : "Fechado"}
              </span>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === "featured") {
    return (
      <Link href={`/local/${local.slug}`} className="group block">
        <div className="relative h-[400px] rounded-2xl overflow-hidden card-hover">
          <Image
            src={local.foto_capa || "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"}
            alt={local.nome}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          {/* Top badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <div className="flex gap-2">
              {local.destaque && (
                <Badge className="bg-primary text-primary-foreground">Em Alta</Badge>
              )}
              {isOpen && (
                <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                  Aberto agora
                </Badge>
              )}
            </div>
            {showFavorite && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFavorite}
                disabled={isLoading}
                className="h-9 w-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm"
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-white"}`} />
              </Button>
            )}
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{getCategoriaIcon(local.categoria)}</span>
              <Badge variant="secondary" className="bg-white/10 text-white border-none">
                {getCategoriaLabel(local.categoria)}
              </Badge>
              <span className="text-white/70">{local.preco}</span>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              {local.nome}
              {local.verificado && <CheckCircle className="h-5 w-5 text-primary" />}
            </h3>
            
            <div className="flex items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-medium">{local.media_avaliacoes.toFixed(1)}</span>
                <span className="text-white/60">({local.total_avaliacoes})</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{local.bairro}</span>
              </div>
              {local.horario_fechamento && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>até {local.horario_fechamento.slice(0, 5)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  // Default variant
  return (
    <Link href={`/local/${local.slug}`} className="group block">
      <div className="relative rounded-xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all card-hover">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={local.foto_capa || "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600"}
            alt={local.nome}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <div className="flex gap-2">
              {isOpen && (
                <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50 text-xs">
                  Aberto
                </Badge>
              )}
            </div>
            {showFavorite && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFavorite}
                disabled={isLoading}
                className="h-8 w-8 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm"
              >
                <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : "text-white"}`} />
              </Button>
            )}
          </div>

          {/* Category badge */}
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="bg-black/50 text-white border-none backdrop-blur-sm">
              {getCategoriaIcon(local.categoria)} {getCategoriaLabel(local.categoria)}
            </Badge>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground line-clamp-1 flex items-center gap-1.5">
              {local.nome}
              {local.verificado && <CheckCircle className="h-4 w-4 text-primary shrink-0" />}
            </h3>
            <span className="text-sm text-muted-foreground shrink-0">{local.preco}</span>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
            <MapPin className="h-3.5 w-3.5" />
            <span className="line-clamp-1">{local.bairro}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="font-medium text-sm">{local.media_avaliacoes.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({local.total_avaliacoes})</span>
            </div>
            {local.horario_fechamento && (
              <span className="text-xs text-muted-foreground">
                até {local.horario_fechamento.slice(0, 5)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
