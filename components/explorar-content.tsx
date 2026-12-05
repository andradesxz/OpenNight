"use client"

import { useState, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import dynamic from "next/dynamic"
import { Search, SlidersHorizontal, X, MapIcon, LayoutGrid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CategoryFilter } from "@/components/category-filter"
import { LocalCard } from "@/components/local-card"
import type { Local, Categoria } from "@/lib/types"
import { BAIRROS_SP, PRECOS } from "@/lib/types"

// Dynamic import for map to avoid SSR issues
const MapView = dynamic(() => import("@/components/map-view").then(mod => mod.MapView), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-muted/50 rounded-xl flex items-center justify-center">
      <span className="text-muted-foreground">Carregando mapa...</span>
    </div>
  ),
})

interface ExplorarContentProps {
  locais: Local[]
  initialParams: {
    q?: string
    categoria?: string
    bairro?: string
    preco?: string
  }
}

export function ExplorarContent({ locais, initialParams }: ExplorarContentProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [searchQuery, setSearchQuery] = useState(initialParams.q || "")
  const [selectedCategoria, setSelectedCategoria] = useState<Categoria | "todos">(
    (initialParams.categoria as Categoria) || "todos"
  )
  const [selectedBairro, setSelectedBairro] = useState(initialParams.bairro || "todos")
  const [selectedPreco, setSelectedPreco] = useState(initialParams.preco || "todos")
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid")
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const filteredLocais = useMemo(() => {
    let filtered = locais

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (local) =>
          local.nome.toLowerCase().includes(query) ||
          local.descricao?.toLowerCase().includes(query) ||
          local.bairro.toLowerCase().includes(query) ||
          local.tags?.some((tag) => tag.toLowerCase().includes(query))
      )
    }

    if (selectedCategoria !== "todos") {
      filtered = filtered.filter((local) => local.categoria === selectedCategoria)
    }

    if (selectedBairro !== "todos") {
      filtered = filtered.filter((local) => local.bairro === selectedBairro)
    }

    if (selectedPreco !== "todos") {
      filtered = filtered.filter((local) => local.preco === selectedPreco)
    }

    return filtered
  }, [locais, searchQuery, selectedCategoria, selectedBairro, selectedPreco])

  const updateUrl = (params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams.toString())
    Object.entries(params).forEach(([key, value]) => {
      if (value && value !== "todos") {
        newParams.set(key, value)
      } else {
        newParams.delete(key)
      }
    })
    router.push(`/explorar?${newParams.toString()}`)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    updateUrl({ q: searchQuery })
  }

  const handleCategoriaChange = (categoria: Categoria | "todos") => {
    setSelectedCategoria(categoria)
    updateUrl({ categoria })
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategoria("todos")
    setSelectedBairro("todos")
    setSelectedPreco("todos")
    router.push("/explorar")
  }

  const activeFiltersCount = [
    selectedCategoria !== "todos",
    selectedBairro !== "todos",
    selectedPreco !== "todos",
  ].filter(Boolean).length

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Explorar <span className="gradient-text">rolês</span>
        </h1>
        <p className="text-muted-foreground">
          {filteredLocais.length} lugares encontrados em São Paulo
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 mb-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nome, bairro ou tipo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border/50"
            />
          </div>
          <Button type="submit">Buscar</Button>
          
          {/* Mobile Filters */}
          <Sheet open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden relative">
                <SlidersHorizontal className="h-4 w-4" />
                {activeFiltersCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-primary text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle>Filtros</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Bairro</label>
                  <Select value={selectedBairro} onValueChange={setSelectedBairro}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos os bairros" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos os bairros</SelectItem>
                      {BAIRROS_SP.map((bairro) => (
                        <SelectItem key={bairro} value={bairro}>{bairro}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Faixa de preço</label>
                  <Select value={selectedPreco} onValueChange={setSelectedPreco}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todas as faixas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todas as faixas</SelectItem>
                      {PRECOS.map((preco) => (
                        <SelectItem key={preco.value} value={preco.value}>
                          {preco.value} - {preco.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={clearFilters} variant="outline" className="w-full">
                  Limpar filtros
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </form>

        {/* Category Filter */}
        <CategoryFilter selected={selectedCategoria} onChange={handleCategoriaChange} />

        {/* Desktop Filters + View Toggle */}
        <div className="hidden lg:flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Select value={selectedBairro} onValueChange={setSelectedBairro}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Bairro" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os bairros</SelectItem>
                {BAIRROS_SP.map((bairro) => (
                  <SelectItem key={bairro} value={bairro}>{bairro}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedPreco} onValueChange={setSelectedPreco}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Preço" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                {PRECOS.map((preco) => (
                  <SelectItem key={preco.value} value={preco.value}>
                    {preco.value} - {preco.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                <X className="h-4 w-4 mr-1" />
                Limpar filtros
              </Button>
            )}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="h-8"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "map" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("map")}
              className="h-8"
            >
              <MapIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredLocais.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-4">Nenhum lugar encontrado com esses filtros.</p>
          <Button variant="outline" onClick={clearFilters}>
            Limpar filtros
          </Button>
        </div>
      ) : viewMode === "map" ? (
        <div className="h-[600px] rounded-xl overflow-hidden border border-border/50">
          <MapView locais={filteredLocais} />
        </div>
      ) : viewMode === "list" ? (
        <div className="space-y-4">
          {filteredLocais.map((local) => (
            <LocalCard key={local.id} local={local} variant="compact" />
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredLocais.map((local) => (
            <LocalCard key={local.id} local={local} />
          ))}
        </div>
      )}
    </div>
  )
}
