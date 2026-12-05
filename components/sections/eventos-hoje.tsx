import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EventCard } from "@/components/event-card"
import { createClient } from "@/lib/supabase/server"
import type { Evento } from "@/lib/types"

async function getEventosProximos(): Promise<Evento[]> {
  const supabase = await createClient()
  
  const today = new Date().toISOString().split('T')[0]
  
  const { data, error } = await supabase
    .from("eventos")
    .select(`
      *,
      local:locais(*)
    `)
    .gte("data", today)
    .order("data", { ascending: true })
    .order("destaque", { ascending: false })
    .limit(6)

  if (error) {
    console.error("Error fetching eventos:", error)
    return []
  }

  return data || []
}

export async function EventosHoje() {
  const eventos = await getEventosProximos()

  if (eventos.length === 0) {
    return null
  }

  const featuredEvento = eventos.find(e => e.destaque)
  const otherEventos = eventos.filter(e => e.id !== featuredEvento?.id).slice(0, 4)

  return (
    <section className="py-16 lg:py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h2 className="text-2xl sm:text-3xl font-bold">
                Eventos <span className="gradient-text">em destaque</span>
              </h2>
            </div>
            <p className="text-muted-foreground">
              Festas, shows e promoções imperdíveis
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link href="/eventos">
              Ver todos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Event */}
          {featuredEvento && (
            <div className="lg:row-span-2">
              <EventCard evento={featuredEvento} variant="featured" />
            </div>
          )}
          
          {/* Other Events */}
          <div className="grid sm:grid-cols-2 gap-4">
            {otherEventos.map((evento) => (
              <EventCard key={evento.id} evento={evento} variant="compact" />
            ))}
          </div>
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/eventos">
              Ver todos os eventos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
