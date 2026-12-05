import { Search, MapPin, Star, PartyPopper } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Descubra",
    description: "Encontre rolês incríveis com filtros e recomendações personalizadas.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Escolha",
    description: "Veja informações, avaliações, fotos, mapas e horários de funcionamento.",
  },
  {
    number: "03",
    icon: PartyPopper,
    title: "Vá e aproveite",
    description: "Partiu rolê! Aproveite o melhor da sua cidade com quem entende do assunto: você!",
  },
  {
    number: "04",
    icon: Star,
    title: "Avalie",
    description: "Compartilhe sua experiência e ajude outros a descobrir lugares incríveis.",
  },
]

export function ComoFunciona() {
  return (
    <section className="py-16 lg:py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Como <span className="gradient-text">funciona</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Encontrar o rolê perfeito nunca foi tão fácil
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px bg-gradient-to-r from-primary/50 to-transparent" />
                )}
                
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
