"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"
import { 
  Star, MapPin, Clock, Phone, Globe, Instagram, 
  Heart, Share2, CheckCircle, Calendar, ChevronLeft,
  ChevronRight, MessageSquare, ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { EventCard } from "@/components/event-card"
import { AvaliacaoForm } from "@/components/avaliacao-form"
import type { LocalComEventos } from "@/lib/types"
import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

const MapView = dynamic(() => import("@/components/map-view").then(mod => mod.MapView), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-muted/50 rounded-xl flex items-center justify-center">
      <span className="text-muted-foreground">Carregando mapa...</span>
    </div>
  ),
})

interface LocalDetailProps {
  local: LocalComEventos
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

const DIAS_SEMANA: Record<string, string> = {
  seg: "Segunda",
  ter: "Terça",
  qua: "Quarta",
  qui: "Quinta",
  sex: "Sexta",
  sab: "Sábado",
  dom: "Domingo",
}

export function LocalDetail({ local }: LocalDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [showAvaliacaoForm, setShowAvaliacaoForm] = useState(false)

  const allPhotos = [local.foto_capa, ...(local.fotos || [])].filter(Boolean) as string[]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allPhotos.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length)
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: local.nome,
        text: local.descricao || `Confira ${local.nome} no openNight!`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div>
      {/* Hero Image Gallery */}
      <div className="relative h-[50vh] min-h-[400px] bg-muted">
        {allPhotos.length > 0 && (
          <>
            <Image
              src={allPhotos[currentImageIndex]}
              alt={local.nome}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            
            {/* Navigation arrows */}
            {allPhotos.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
                
                {/* Image indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {allPhotos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex ? "bg-white w-6" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* Back button */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="absolute top-4 left-4 bg-black/50 hover:bg-black/70 text-white rounded-full"
        >
          <Link href="/explorar">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        </Button>

        {/* Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            className="bg-black/50 hover:bg-black/70 text-white rounded-full"
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-black/50 hover:bg-black/70 text-white rounded-full"
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <Card className="bg-card/95 backdrop-blur-xl border-border/50">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start gap-3 mb-4">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {getCategoriaLabel(local.categoria)}
                  </Badge>
                  {local.destaque && (
                    <Badge className="bg-accent/20 text-accent">Em Alta</Badge>
                  )}
                  {local.verificado && (
                    <Badge variant="outline" className="border-green-500/50 text-green-400">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verificado
                    </Badge>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold mb-4 flex items-center gap-3">
                  {local.nome}
                  {local.preco && (
                    <span className="text-xl text-muted-foreground font-normal">
                      {local.preco}
                    </span>
                  )}
                </h1>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-1.5">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="font-bold text-lg">{local.media_avaliacoes.toFixed(1)}</span>
                    <span className="text-muted-foreground">
                      ({local.total_avaliacoes} avaliações)
                    </span>
                  </div>
                  <Separator orientation="vertical" className="h-5" />
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{local.bairro}</span>
                  </div>
                </div>

                {local.descricao && (
                  <p className="text-muted-foreground leading-relaxed">
                    {local.descricao}
                  </p>
                )}

                {local.tags && local.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {local.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Events */}
            {local.eventos && local.eventos.length > 0 && (
              <Card className="bg-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Próximos eventos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {local.eventos.map((evento) => (
                      <EventCard key={evento.id} evento={evento} variant="compact" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Reviews */}
            <Card className="bg-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Avaliações
                </CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowAvaliacaoForm(!showAvaliacaoForm)}
                >
                  Avaliar
                </Button>
              </CardHeader>
              <CardContent>
                {showAvaliacaoForm && (
                  <div className="mb-6 pb-6 border-b border-border">
                    <AvaliacaoForm 
                      localId={local.id} 
                      onSuccess={() => setShowAvaliacaoForm(false)} 
                    />
                  </div>
                )}

                {local.avaliacoes && local.avaliacoes.length > 0 ? (
                  <div className="space-y-6">
                    {local.avaliacoes.map((avaliacao) => (
                      <div key={avaliacao.id} className="flex gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {(avaliacao.profile?.nome || "U")[0].toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">
                              {avaliacao.profile?.nome || "Usuário"}
                            </span>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3.5 w-3.5 ${
                                    i < avaliacao.nota
                                      ? "fill-accent text-accent"
                                      : "text-muted"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {format(parseISO(avaliacao.created_at), "d 'de' MMM", { locale: ptBR })}
                            </span>
                          </div>
                          {avaliacao.comentario && (
                            <p className="text-sm text-muted-foreground">
                              {avaliacao.comentario}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    Seja o primeiro a avaliar este lugar!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info Card */}
            <Card className="bg-card border-border/50 sticky top-20">
              <CardContent className="p-6 space-y-6">
                {/* Hours */}
                {(local.horario_abertura || local.horario_fechamento) && (
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      Horário de funcionamento
                    </h3>
                    <p className="text-muted-foreground">
                      {local.horario_abertura?.slice(0, 5)} - {local.horario_fechamento?.slice(0, 5)}
                    </p>
                    {local.dias_funcionamento && local.dias_funcionamento.length > 0 && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {local.dias_funcionamento.map(d => DIAS_SEMANA[d] || d).join(", ")}
                      </p>
                    )}
                  </div>
                )}

                <Separator />

                {/* Address */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Endereço
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {local.endereco}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {local.bairro}, {local.cidade} - {local.estado}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    asChild
                  >
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${local.latitude},${local.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Abrir no Google Maps
                    </a>
                  </Button>
                </div>

                {/* Map */}
                <div className="h-[200px] rounded-xl overflow-hidden">
                  <MapView locais={[local]} selectedLocal={local} />
                </div>

                <Separator />

                {/* Contact */}
                <div className="space-y-3">
                  {local.telefone && (
                    <a 
                      href={`tel:${local.telefone}`}
                      className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span className="text-sm">{local.telefone}</span>
                    </a>
                  )}
                  {local.whatsapp && (
                    <a 
                      href={`https://wa.me/55${local.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span className="text-sm">WhatsApp</span>
                    </a>
                  )}
                  {local.instagram && (
                    <a 
                      href={`https://instagram.com/${local.instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                      <span className="text-sm">{local.instagram}</span>
                    </a>
                  )}
                  {local.website && (
                    <a 
                      href={local.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Globe className="h-4 w-4" />
                      <span className="text-sm">Website</span>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
