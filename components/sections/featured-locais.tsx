import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LocalCard } from "@/components/local-card"
import { createClient } from "@/lib/supabase/server"
import type { Local } from "@/lib/types"

async function getFeaturedLocais(): Promise<Local[]> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("locais")
    .select("*")
    .eq("destaque", true)
    .order("media_avaliacoes", { ascending: false })
    .limit(8)

  if (error) {
    console.error("Error fetching featured locais:", error)
    return []
  }

  return data || []
}

export async function FeaturedLocais() {
  const locais = await getFeaturedLocais()

  if (locais.length === 0) {
    return null
  }

  // Separate first 2 for featured display
  const featuredLocais = locais.slice(0, 2)
  const regularLocais = locais.slice(2)

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Abertos <span className="gradient-text">agora</span>
            </h2>
            <p className="text-muted-foreground">
              Os melhores lugares para curtir neste momento
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link href="/explorar?aberto=true">
              Ver todos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Featured Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featuredLocais.map((local) => (
            <LocalCard key={local.id} local={local} variant="featured" />
          ))}
        </div>

        {/* Regular Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {regularLocais.map((local) => (
            <LocalCard key={local.id} local={local} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/explorar?aberto=true">
              Ver todos os lugares
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
