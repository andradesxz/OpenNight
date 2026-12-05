import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ExplorarContent } from "@/components/explorar-content"
import { Spinner } from "@/components/ui/spinner"
import { createClient } from "@/lib/supabase/server"
import type { Local } from "@/lib/types"

interface PageProps {
  searchParams: Promise<{
    q?: string
    categoria?: string
    bairro?: string
    preco?: string
    aberto?: string
    destaque?: string
  }>
}

async function getLocais(params: Awaited<PageProps["searchParams"]>): Promise<Local[]> {
  const supabase = await createClient()
  
  let query = supabase.from("locais").select("*")

  if (params.q) {
    query = query.or(`nome.ilike.%${params.q}%,descricao.ilike.%${params.q}%,bairro.ilike.%${params.q}%,tags.cs.{${params.q}}`)
  }

  if (params.categoria && params.categoria !== "todos") {
    query = query.eq("categoria", params.categoria)
  }

  if (params.bairro) {
    query = query.eq("bairro", params.bairro)
  }

  if (params.preco) {
    query = query.eq("preco", params.preco)
  }

  if (params.destaque === "true") {
    query = query.eq("destaque", true)
  }

  const { data, error } = await query
    .order("destaque", { ascending: false })
    .order("media_avaliacoes", { ascending: false })

  if (error) {
    console.error("Error fetching locais:", error)
    return []
  }

  return data || []
}

export default async function ExplorarPage({ searchParams }: PageProps) {
  const params = await searchParams
  const locais = await getLocais(params)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <Spinner className="h-8 w-8 text-primary" />
          </div>
        }>
          <ExplorarContent locais={locais} initialParams={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
