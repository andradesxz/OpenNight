"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Store, MapPin, Clock, Phone, Instagram, Globe, Upload, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/client"
import { CATEGORIAS, PRECOS, BAIRROS_SP } from "@/lib/types"

const DIAS_SEMANA = [
  { value: "seg", label: "Segunda" },
  { value: "ter", label: "Terça" },
  { value: "qua", label: "Quarta" },
  { value: "qui", label: "Quinta" },
  { value: "sex", label: "Sexta" },
  { value: "sab", label: "Sábado" },
  { value: "dom", label: "Domingo" },
]

export default function CadastroEstabelecimentoPage() {
  const router = useRouter()
  const supabase = createClient()
  
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  // Form data
  const [formData, setFormData] = useState({
    nome: "",
    categoria: "",
    descricao: "",
    endereco: "",
    bairro: "",
    preco: "",
    horario_abertura: "",
    horario_fechamento: "",
    dias_funcionamento: [] as string[],
    telefone: "",
    whatsapp: "",
    instagram: "",
    website: "",
  })

  const updateFormData = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleDia = (dia: string) => {
    setFormData((prev) => ({
      ...prev,
      dias_funcionamento: prev.dias_funcionamento.includes(dia)
        ? prev.dias_funcionamento.filter((d) => d !== dia)
        : [...prev.dias_funcionamento, dia],
    }))
  }

  const handleSubmit = async () => {
    setError("")
    setIsLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      router.push("/auth/login")
      return
    }

    // Generate slug
    const slug = formData.nome
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()

    // For demo, using approximate coordinates for São Paulo bairros
    const bairroCoords: Record<string, { lat: number; lng: number }> = {
      "Vila Madalena": { lat: -23.5562, lng: -46.6891 },
      "Pinheiros": { lat: -23.5631, lng: -46.6819 },
      "Jardins": { lat: -23.5612, lng: -46.6621 },
      "Itaim Bibi": { lat: -23.5912, lng: -46.6823 },
      "Moema": { lat: -23.6012, lng: -46.6678 },
      "Consolação": { lat: -23.5548, lng: -46.6583 },
      "Barra Funda": { lat: -23.5267, lng: -46.6656 },
      "República": { lat: -23.5445, lng: -46.6445 },
      "Liberdade": { lat: -23.5556, lng: -46.6334 },
      "Cerqueira César": { lat: -23.5612, lng: -46.6567 },
      "Jardim Paulista": { lat: -23.5823, lng: -46.6678 },
      "Água Branca": { lat: -23.5256, lng: -46.6745 },
    }

    const coords = bairroCoords[formData.bairro] || { lat: -23.5505, lng: -46.6333 }

    const { error: insertError } = await supabase.from("locais").insert({
      nome: formData.nome,
      slug: `${slug}-${Date.now().toString(36)}`,
      categoria: formData.categoria,
      descricao: formData.descricao || null,
      endereco: formData.endereco,
      bairro: formData.bairro,
      latitude: coords.lat,
      longitude: coords.lng,
      preco: formData.preco || null,
      horario_abertura: formData.horario_abertura || null,
      horario_fechamento: formData.horario_fechamento || null,
      dias_funcionamento: formData.dias_funcionamento.length > 0 ? formData.dias_funcionamento : null,
      telefone: formData.telefone || null,
      whatsapp: formData.whatsapp || null,
      instagram: formData.instagram || null,
      website: formData.website || null,
      owner_id: user.id,
      destaque: false,
      verificado: false,
    })

    if (insertError) {
      setError("Erro ao cadastrar estabelecimento. Tente novamente.")
      console.error(insertError)
      setIsLoading(false)
      return
    }

    setSuccess(true)
    setIsLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-card border-border/50">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-green-500" />
              </div>
              <CardTitle className="text-2xl">Cadastro enviado!</CardTitle>
              <CardDescription>
                Seu estabelecimento foi cadastrado com sucesso. Nossa equipe irá verificar 
                as informações e em breve ele estará disponível na plataforma.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button asChild className="w-full">
                <Link href="/">Voltar para o início</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/estabelecimento/cadastro">Cadastrar outro</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Store className="h-5 w-5" />
              <span className="text-sm font-medium">Cadastro de Estabelecimento</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">
              Divulgue seu <span className="gradient-text">estabelecimento</span>
            </h1>
            <p className="text-muted-foreground">
              Alcance milhares de pessoas procurando o próximo rolê perfeito
            </p>
          </div>

          {/* Progress */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-16 rounded-full transition-colors ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>

          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Informações básicas</h2>
                  </div>
                  
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Nome do estabelecimento *</FieldLabel>
                      <Input
                        value={formData.nome}
                        onChange={(e) => updateFormData("nome", e.target.value)}
                        placeholder="Ex: Bar do João"
                        className="bg-muted/50"
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Categoria *</FieldLabel>
                      <Select value={formData.categoria} onValueChange={(v) => updateFormData("categoria", v)}>
                        <SelectTrigger className="bg-muted/50">
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIAS.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.icon} {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field>
                      <FieldLabel>Descrição</FieldLabel>
                      <Textarea
                        value={formData.descricao}
                        onChange={(e) => updateFormData("descricao", e.target.value)}
                        placeholder="Conte um pouco sobre o seu estabelecimento..."
                        rows={4}
                        className="bg-muted/50"
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Faixa de preço</FieldLabel>
                      <Select value={formData.preco} onValueChange={(v) => updateFormData("preco", v)}>
                        <SelectTrigger className="bg-muted/50">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          {PRECOS.map((p) => (
                            <SelectItem key={p.value} value={p.value}>
                              {p.value} - {p.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </FieldGroup>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => setStep(2)}
                      disabled={!formData.nome || !formData.categoria}
                    >
                      Próximo
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Localização e Horários</h2>
                  </div>
                  
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Endereço completo *</FieldLabel>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={formData.endereco}
                          onChange={(e) => updateFormData("endereco", e.target.value)}
                          placeholder="Rua, número - complemento"
                          className="bg-muted/50 pl-10"
                          required
                        />
                      </div>
                    </Field>

                    <Field>
                      <FieldLabel>Bairro *</FieldLabel>
                      <Select value={formData.bairro} onValueChange={(v) => updateFormData("bairro", v)}>
                        <SelectTrigger className="bg-muted/50">
                          <SelectValue placeholder="Selecione o bairro" />
                        </SelectTrigger>
                        <SelectContent>
                          {BAIRROS_SP.map((bairro) => (
                            <SelectItem key={bairro} value={bairro}>
                              {bairro}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>

                    <div className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel>Horário de abertura</FieldLabel>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            type="time"
                            value={formData.horario_abertura}
                            onChange={(e) => updateFormData("horario_abertura", e.target.value)}
                            className="bg-muted/50 pl-10"
                          />
                        </div>
                      </Field>
                      <Field>
                        <FieldLabel>Horário de fechamento</FieldLabel>
                        <Input
                          type="time"
                          value={formData.horario_fechamento}
                          onChange={(e) => updateFormData("horario_fechamento", e.target.value)}
                          className="bg-muted/50"
                        />
                      </Field>
                    </div>

                    <Field>
                      <FieldLabel>Dias de funcionamento</FieldLabel>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {DIAS_SEMANA.map((dia) => (
                          <label
                            key={dia.value}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                              formData.dias_funcionamento.includes(dia.value)
                                ? "bg-primary/20 text-primary border border-primary/50"
                                : "bg-muted/50 border border-border hover:border-primary/30"
                            }`}
                          >
                            <Checkbox
                              checked={formData.dias_funcionamento.includes(dia.value)}
                              onCheckedChange={() => toggleDia(dia.value)}
                              className="sr-only"
                            />
                            <span className="text-sm">{dia.label}</span>
                          </label>
                        ))}
                      </div>
                    </Field>
                  </FieldGroup>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Voltar
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      disabled={!formData.endereco || !formData.bairro}
                    >
                      Próximo
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Contato e Redes Sociais</h2>
                  </div>
                  
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Telefone</FieldLabel>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={formData.telefone}
                          onChange={(e) => updateFormData("telefone", e.target.value)}
                          placeholder="(11) 99999-9999"
                          className="bg-muted/50 pl-10"
                        />
                      </div>
                    </Field>

                    <Field>
                      <FieldLabel>WhatsApp</FieldLabel>
                      <Input
                        value={formData.whatsapp}
                        onChange={(e) => updateFormData("whatsapp", e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="bg-muted/50"
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Instagram</FieldLabel>
                      <div className="relative">
                        <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={formData.instagram}
                          onChange={(e) => updateFormData("instagram", e.target.value)}
                          placeholder="@seuinstagram"
                          className="bg-muted/50 pl-10"
                        />
                      </div>
                    </Field>

                    <Field>
                      <FieldLabel>Website</FieldLabel>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={formData.website}
                          onChange={(e) => updateFormData("website", e.target.value)}
                          placeholder="https://seusite.com.br"
                          className="bg-muted/50 pl-10"
                        />
                      </div>
                    </Field>
                  </FieldGroup>

                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Voltar
                    </Button>
                    <Button onClick={handleSubmit} disabled={isLoading}>
                      {isLoading ? "Cadastrando..." : "Finalizar cadastro"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
