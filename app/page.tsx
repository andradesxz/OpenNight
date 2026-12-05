import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { FeaturedLocais } from "@/components/sections/featured-locais"
import { EventosHoje } from "@/components/sections/eventos-hoje"
import { CategoriasSection } from "@/components/sections/categorias-section"
import { ComoFunciona } from "@/components/sections/como-funciona"
import { CTASection } from "@/components/sections/cta-section"
import { Spinner } from "@/components/ui/spinner"

function LoadingSection() {
  return (
    <div className="flex items-center justify-center py-20">
      <Spinner className="h-8 w-8 text-primary" />
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        
        <Suspense fallback={<LoadingSection />}>
          <FeaturedLocais />
        </Suspense>
        
        <Suspense fallback={<LoadingSection />}>
          <EventosHoje />
        </Suspense>
        
        <CategoriasSection />
        
        <ComoFunciona />
        
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
