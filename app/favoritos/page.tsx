import { redirect } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LocalCard } from "@/components/local-card"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { Heart, Search } from "lucide-react"
import type { Local } from "@/lib/types"

async function getFavoritos(): Promise<Local[]> {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return []
  }

  const { data, error } = await supabase
    .from("favoritos")
    .select(`
      local:locais(*)
    `)
    .eq("usuario_id", user.id)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching favoritos:", error)
    return []
  }

  return data?.map(f => f.local).filter(Boolean) as Local[] || []
}

export default async function FavoritosPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const favoritos = await getFavoritos()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <h1 className="text-3xl font-bold">
                Meus <span className="gradient-text">favoritos</span>
              </h1>
            </div>
            <p className="text-muted-foreground">
              {favoritos.length} {favoritos.length === 1 ? "lugar salvo" : "lugares salvos"}
            </p>
          </div>

          {favoritos.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoritos.map((local) => (
                <LocalCard key={local.id} local={local} showFavorite={false} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">Nenhum favorito ainda</h2>
              <p className="text-muted-foreground mb-6">
                Explore os melhores rolês e salve seus lugares preferidos!
              </p>
              <Button asChild>
                <Link href="/explorar">
                  <Search className="h-4 w-4 mr-2" />
                  Explorar lugares
                </Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
