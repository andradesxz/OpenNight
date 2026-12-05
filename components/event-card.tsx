"use client"

import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, MapPin, Ticket } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Evento } from "@/lib/types"
import { format, parseISO, isToday, isTomorrow, isThisWeek } from "date-fns"
import { ptBR } from "date-fns/locale"

interface EventCardProps {
  evento: Evento
  variant?: "default" | "compact" | "featured"
}

function getEventTypeLabel(tipo: string | null): string {
  const labels: Record<string, string> = {
    festa: "Festa",
    show: "Show",
    happy_hour: "Happy Hour",
    promocao: "Promoção",
    evento_especial: "Evento Especial",
  }
  return tipo ? labels[tipo] || tipo : "Evento"
}

function getEventTypeColor(tipo: string | null): string {
  const colors: Record<string, string> = {
    festa: "bg-pink-500/20 text-pink-400 border-pink-500/50",
    show: "bg-purple-500/20 text-purple-400 border-purple-500/50",
    happy_hour: "bg-amber-500/20 text-amber-400 border-amber-500/50",
    promocao: "bg-green-500/20 text-green-400 border-green-500/50",
    evento_especial: "bg-blue-500/20 text-blue-400 border-blue-500/50",
  }
  return tipo ? colors[tipo] || "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground"
}

function formatEventDate(dateString: string): string {
  const date = parseISO(dateString)
  if (isToday(date)) return "Hoje"
  if (isTomorrow(date)) return "Amanhã"
  if (isThisWeek(date)) return format(date, "EEEE", { locale: ptBR })
  return format(date, "dd 'de' MMM", { locale: ptBR })
}

export function EventCard({ evento, variant = "default" }: EventCardProps) {
  const eventDate = formatEventDate(evento.data)
  const isHappening = isToday(parseISO(evento.data))

  if (variant === "compact") {
    return (
      <Link href={`/evento/${evento.id}`} className="group block">
        <div className="flex gap-3 p-3 rounded-xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all card-hover">
          <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
            {evento.foto_capa ? (
              <Image
                src={evento.foto_capa}
                alt={evento.nome}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className={`text-xs ${getEventTypeColor(evento.tipo)}`}>
                {getEventTypeLabel(evento.tipo)}
              </Badge>
              {isHappening && (
                <Badge className="bg-green-500 text-white text-xs">Hoje</Badge>
              )}
            </div>
            <h3 className="font-semibold text-sm truncate">{evento.nome}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {eventDate} · {evento.hora_inicio?.slice(0, 5)}
            </p>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === "featured") {
    return (
      <Link href={`/evento/${evento.id}`} className="group block">
        <div className="relative h-[300px] rounded-2xl overflow-hidden card-hover">
          {evento.foto_capa ? (
            <Image
              src={evento.foto_capa}
              alt={evento.nome}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/50 to-accent/50" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          {/* Top badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge variant="outline" className={getEventTypeColor(evento.tipo)}>
              {getEventTypeLabel(evento.tipo)}
            </Badge>
            {isHappening && (
              <Badge className="bg-green-500 text-white">Acontecendo Hoje</Badge>
            )}
            {evento.destaque && (
              <Badge className="bg-primary text-primary-foreground">Destaque</Badge>
            )}
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-2xl font-bold text-white mb-3">{evento.nome}</h3>
            
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{eventDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{evento.hora_inicio?.slice(0, 5)}</span>
                {evento.hora_fim && <span>- {evento.hora_fim.slice(0, 5)}</span>}
              </div>
              {evento.local && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  <span>{evento.local.nome}</span>
                </div>
              )}
              {evento.valor !== null && evento.valor > 0 && (
                <div className="flex items-center gap-1.5">
                  <Ticket className="h-4 w-4" />
                  <span>R$ {evento.valor.toFixed(2).replace(".", ",")}</span>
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
    <Link href={`/evento/${evento.id}`} className="group block">
      <div className="relative rounded-xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all card-hover">
        <div className="relative aspect-[16/10] overflow-hidden">
          {evento.foto_capa ? (
            <Image
              src={evento.foto_capa}
              alt={evento.nome}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
              <Calendar className="h-12 w-12 text-primary/50" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant="outline" className={`text-xs ${getEventTypeColor(evento.tipo)}`}>
              {getEventTypeLabel(evento.tipo)}
            </Badge>
          </div>

          {/* Date badge */}
          <div className="absolute top-3 right-3">
            <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1.5 text-center">
              <span className={`text-sm font-bold ${isHappening ? "text-green-400" : "text-white"}`}>
                {eventDate}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-foreground line-clamp-2 mb-2">{evento.nome}</h3>
          
          <div className="flex flex-col gap-1.5 text-muted-foreground text-sm">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>{evento.hora_inicio?.slice(0, 5)}</span>
              {evento.hora_fim && <span>- {evento.hora_fim.slice(0, 5)}</span>}
            </div>
            {evento.local && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{evento.local.nome} · {evento.local.bairro}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
            {evento.valor !== null && evento.valor > 0 ? (
              <div className="flex items-center gap-2">
                {evento.valor_promocional ? (
                  <>
                    <span className="text-xs text-muted-foreground line-through">
                      R$ {evento.valor.toFixed(2).replace(".", ",")}
                    </span>
                    <span className="font-bold text-green-400">
                      R$ {evento.valor_promocional.toFixed(2).replace(".", ",")}
                    </span>
                  </>
                ) : (
                  <span className="font-medium">
                    R$ {evento.valor.toFixed(2).replace(".", ",")}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-sm text-green-400 font-medium">Entrada Gratuita</span>
            )}
            
            <Button size="sm" variant="outline" className="h-8">
              Ver mais
            </Button>
          </div>
        </div>
      </div>
    </Link>
  )
}
