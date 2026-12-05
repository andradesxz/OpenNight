"use client"

import { cn } from "@/lib/utils"
import { Beer, PartyPopper, UtensilsCrossed, Music, Building, CircleDot, Martini, GraduationCap, LayoutGrid } from "lucide-react"
import type { Categoria } from "@/lib/types"

const categories: { value: Categoria | "todos"; label: string; icon: React.ElementType }[] = [
  { value: "todos", label: "Todos", icon: LayoutGrid },
  { value: "bar", label: "Bar", icon: Beer },
  { value: "balada", label: "Balada", icon: PartyPopper },
  { value: "show", label: "Show", icon: Music },
  { value: "restaurante", label: "Restaurante", icon: UtensilsCrossed },
  { value: "rooftop", label: "Rooftop", icon: Building },
  { value: "pub", label: "Pub", icon: CircleDot },
  { value: "lounge", label: "Lounge", icon: Martini },
  { value: "evento_universitario", label: "Universitário", icon: GraduationCap },
]

interface CategoryFilterProps {
  selected: Categoria | "todos"
  onChange: (category: Categoria | "todos") => void
  className?: string
}

export function CategoryFilter({ selected, onChange, className }: CategoryFilterProps) {
  return (
    <div className={cn("flex gap-2 overflow-x-auto pb-2 scrollbar-hide", className)}>
      {categories.map((category) => {
        const Icon = category.icon
        const isSelected = selected === category.value
        return (
          <button
            key={category.value}
            onClick={() => onChange(category.value)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0",
              isSelected
                ? "bg-primary text-primary-foreground glow-primary"
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
            )}
          >
            <Icon className="h-4 w-4" />
            {category.label}
          </button>
        )
      })}
    </div>
  )
}
