"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"

interface AvaliacaoFormProps {
  localId: string
  onSuccess?: () => void
}

export function AvaliacaoForm({ localId, onSuccess }: AvaliacaoFormProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (rating === 0) {
      setError("Por favor, selecione uma nota.")
      return
    }

    setIsLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      window.location.href = "/auth/login"
      return
    }

    const { error: insertError } = await supabase
      .from("avaliacoes")
      .upsert({
        usuario_id: user.id,
        local_id: localId,
        nota: rating,
        comentario: comment || null,
      }, {
        onConflict: "usuario_id,local_id"
      })

    if (insertError) {
      setError("Erro ao enviar avaliação. Tente novamente.")
      console.error(insertError)
    } else {
      setRating(0)
      setComment("")
      onSuccess?.()
      window.location.reload()
    }

    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Sua avaliação</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              onMouseEnter={() => setHoveredRating(value)}
              onMouseLeave={() => setHoveredRating(0)}
              className="p-1 transition-transform hover:scale-110"
            >
              <Star
                className={`h-8 w-8 ${
                  value <= (hoveredRating || rating)
                    ? "fill-accent text-accent"
                    : "text-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Comentário (opcional)</label>
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Conte como foi sua experiência..."
          rows={3}
          className="bg-muted/50"
        />
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Enviando..." : "Enviar avaliação"}
      </Button>
    </form>
  )
}
