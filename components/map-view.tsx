"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import Link from "next/link"
import { Star, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Local } from "@/lib/types"
import "leaflet/dist/leaflet.css"

// Custom marker icon
const createCustomIcon = (isHighlighted: boolean = false) => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: 36px;
        height: 36px;
        background: ${isHighlighted ? "linear-gradient(135deg, #d946ef, #f97316)" : "linear-gradient(135deg, #a855f7, #ec4899)"};
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          width: 12px;
          height: 12px;
          background: white;
          border-radius: 50%;
          transform: rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  })
}

function MapController({ center }: { center: [number, number] }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, 13)
  }, [center, map])
  
  return null
}

interface MapViewProps {
  locais: Local[]
  selectedLocal?: Local | null
  onSelectLocal?: (local: Local) => void
}

export function MapView({ locais, selectedLocal, onSelectLocal }: MapViewProps) {
  const [mounted, setMounted] = useState(false)
  
  // São Paulo center
  const defaultCenter: [number, number] = [-23.5505, -46.6333]
  
  const center: [number, number] = selectedLocal 
    ? [Number(selectedLocal.latitude), Number(selectedLocal.longitude)]
    : locais.length > 0 
      ? [Number(locais[0].latitude), Number(locais[0].longitude)]
      : defaultCenter

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full h-full bg-muted/50 rounded-xl flex items-center justify-center">
        <span className="text-muted-foreground">Carregando mapa...</span>
      </div>
    )
  }

  return (
    <MapContainer
      center={center}
      zoom={13}
      className="w-full h-full"
      style={{ background: "#1a0a1f" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController center={center} />
      
      {locais.map((local) => (
        <Marker
          key={local.id}
          position={[Number(local.latitude), Number(local.longitude)]}
          icon={createCustomIcon(selectedLocal?.id === local.id)}
          eventHandlers={{
            click: () => onSelectLocal?.(local),
          }}
        >
          <Popup>
            <div className="min-w-[200px] p-1">
              <h3 className="font-semibold text-foreground mb-1">{local.nome}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span>{local.media_avaliacoes.toFixed(1)}</span>
                </div>
                <span>·</span>
                <span>{local.preco}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                <MapPin className="h-3 w-3" />
                <span>{local.bairro}</span>
              </div>
              <Button asChild size="sm" className="w-full bg-primary hover:bg-primary/90">
                <Link href={`/local/${local.slug}`}>
                  Ver detalhes
                </Link>
              </Button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
