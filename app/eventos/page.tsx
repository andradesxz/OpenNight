import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { EventCard } from "@/components/event-card"
import { createClient } from "@/lib/supabase/server"
import type { Evento } from "@/lib/types"
import { Calendar } from "lucide-react"

async function getEventos(): Promise<Evento[]> {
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

  if (error) {
    console.error("Error fetching eventos:", error)
    return []
  }

  return data || []
}

export default async function EventosPage() {
  const eventos = await getEventos()
  
  // Group events by date
  const eventosPorData = eventos.reduce((acc, evento) => {
    const data = evento.data
    if (!acc[data]) acc[data] = []
    acc[data].push(evento)
    return acc
  }, {} as Record<string, Evento[]>)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold">
                Eventos <span className="gradient-text">em destaque</span>
              </h1>
            </div>
            <p className="text-muted-foreground">
              Festas, shows e promoções imperdíveis em São Paulo
            </p>
          </div>

          {/* Featured Events */}
          {eventos.filter(e => e.destaque).length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Destaques da semana</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {eventos.filter(e => e.destaque).map((evento) => (
                  <EventCard key={evento.id} evento={evento} variant="featured" />
                ))}
              </div>
            </div>
          )}

          {/* All Events by Date */}
          {Object.keys(eventosPorData).length > 0 ? (
            <div className="space-y-8">
              {Object.entries(eventosPorData).map(([data, eventosData]) => {
                const dateObj = new Date(data + "T00:00:00")
                const isToday = new Date().toDateString() === dateObj.toDateString()
                const isTomorrow = new Date(Date.now() + 86400000).toDateString() === dateObj.toDateString()
                
                let dateLabel = dateObj.toLocaleDateString("pt-BR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })
                
                if (isToday) dateLabel = "Hoje"
                if (isTomorrow) dateLabel = "Amanhã"

                return (
                  <div key={data}>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <span className={`${isToday ? "text-green-400" : ""}`}>
                        {dateLabel}
                      </span>
                      {isToday && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                          Acontecendo
                        </span>
                      )}
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {eventosData.map((evento) => (
                        <EventCard key={evento.id} evento={evento} />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">Nenhum evento programado</h2>
              <p className="text-muted-foreground">
                Novos eventos serão adicionados em breve!
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
