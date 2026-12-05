import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LocalDetail } from "@/components/local-detail"
import { createClient } from "@/lib/supabase/server"
import type { LocalComEventos, Avaliacao, Evento } from "@/lib/types"
import type { Metadata } from "next"

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getLocal(slug: string): Promise<LocalComEventos | null> {
  const supabase = await createClient()
  
  const { data: local, error } = await supabase
    .from("locais")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error || !local) {
    return null
  }

  // Get events
  const today = new Date().toISOString().split('T')[0]
  const { data: eventos } = await supabase
    .from("eventos")
    .select("*")
    .eq("local_id", local.id)
    .gte("data", today)
    .order("data", { ascending: true })
    .limit(5)

  // Get reviews
  const { data: avaliacoes } = await supabase
    .from("avaliacoes")
    .select(`
      *,
      profile:profiles(*)
    `)
    .eq("local_id", local.id)
    .order("created_at", { ascending: false })
    .limit(10)

  return {
    ...local,
    eventos: eventos || [],
    avaliacoes: avaliacoes || [],
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const local = await getLocal(slug)
  
  if (!local) {
    return { title: "Local não encontrado | openNight" }
  }

  return {
    title: `${local.nome} - ${local.bairro} | openNight`,
    description: local.descricao || `Descubra ${local.nome} em ${local.bairro}, São Paulo. Avaliações, fotos, horários e mais no openNight.`,
    openGraph: {
      title: `${local.nome} | openNight`,
      description: local.descricao || `Descubra ${local.nome} em ${local.bairro}`,
      images: local.foto_capa ? [local.foto_capa] : [],
    },
  }
}

export default async function LocalPage({ params }: PageProps) {
  const { slug } = await params
  const local = await getLocal(slug)

  if (!local) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <LocalDetail local={local} />
      </main>
      <Footer />
    </div>
  )
}
