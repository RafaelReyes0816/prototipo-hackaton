import { useState } from 'react'
import { ArrowRight, Send, Sparkles, X } from 'lucide-react'
import { useAvailability } from '../state/availabilityStore'
import type { Place } from '../types/velay'

interface VelayAIOverlayProps {
  open: boolean
  onToggle: (open: boolean) => void
  onOpenPlace: (placeId: string) => void
}

interface AIMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  recommendedPlaces?: Place[]
}

const SAMPLE_PROMPTS = [
  'Tengo cuatro horas libres y quiero conocer una bodega artesanal',
  'Somos cinco personas y buscamos gastronomía rural',
  'Tengo un presupuesto de 60 bolivianos por persona',
  'Quiero conocer una comunidad que pocos turistas visiten',
  'I want to discover authentic Bolivian experiences',
]

function queryLiveCatalog(prompt: string, places: Place[]): {
  reply: string
  matches: Place[]
} {
  const lower = prompt.toLowerCase()
  const isEnglish = /\b(want|discover|authentic|bolivian|wine|food)\b/i.test(lower)

  const openAndFresh = places.filter(
    (p) => p.isOpen && !p.needsUpdate && p.spotsAvailable > 0,
  )

  let filtered = [...openAndFresh]

  // Filtrar por presupuesto si se menciona número en bolivianos
  const budgetMatch = lower.match(/(\d{2,3})\s*(?:bs|bolivianos?)/i)
  if (budgetMatch) {
    const cap = Number(budgetMatch[1])
    filtered = filtered.filter((p) => p.pricePerPersonBs <= cap)
  }

  // Filtrar por cantidad de personas
  if (/\b(cinco|5)\b/i.test(lower)) {
    filtered = filtered.filter((p) => p.spotsAvailable >= 5)
  }

  // Filtrar por intención
  if (/bodega|vino|singani|winery|wine/i.test(lower)) {
    filtered = filtered.filter(
      (p) => p.category === 'Bodega artesanal' || p.category === 'Viñedo familiar',
    )
  } else if (/gastronom|comer|almuerzo|chancho|saice|food/i.test(lower)) {
    filtered = filtered.filter(
      (p) => p.category === 'Comedor rural' || p.category === 'Quinta',
    )
  } else if (/pocos turistas|emergente|oculta|comunidad|authentic/i.test(lower)) {
    filtered = filtered.filter((p) => p.isEmergingCommunity)
  }

  if (filtered.length === 0) {
    return {
      reply: isEnglish
        ? 'No currently open hosts match every constraint right now. I never invent places or availability — try adjusting budget or party size.'
        : 'No encontré establecimientos abiertos con cupo vigente para todos esos criterios en este momento. No invento lugares ni cupos: prueba ampliar presupuesto o personas.',
      matches: [],
    }
  }

  const top = filtered.slice(0, 3)
  return {
    reply: isEnglish
      ? `Based strictly on live demo availability in San Lorenzo & Tomatitas, here are ${top.length} verified rural experiences with real spots today:`
      : `Consultando exclusivamente los cupos vigentes registrados en VelayRust (Demo), encontré ${top.length} experiencias rurales confirmadas hoy:`,
    matches: top,
  }
}

export function VelayAIOverlay({
  open,
  onToggle,
  onOpenPlace,
}: VelayAIOverlayProps) {
  const { places } = useAvailability()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'ai-welcome',
      role: 'assistant',
      text: 'Hola, soy VelayAI (asistente demostrativo conectado al catálogo en vivo). Consulto únicamente cupos, precios y horarios registrados; nunca invento datos.',
    },
  ])

  const sendPrompt = (text: string) => {
    const clean = text.trim()
    if (!clean) return
    const { reply, matches } = queryLiveCatalog(clean, places)
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: clean },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: reply,
        recommendedPlaces: matches,
      },
    ])
    setInput('')
  }

  return (
    <>
      {/* Esfera óptica flotante Mirror Glass accesible desde todas las pantallas */}
      {!open && (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Abrir asistente turístico VelayAI"
          className="optical-orb fixed bottom-20 right-4 z-50 flex h-16 w-16 items-center justify-center transition-transform hover:scale-105 lg:bottom-6 lg:right-6"
        >
          <Sparkles className="relative z-10 h-6 w-6 text-[#FFFFFF]" aria-hidden="true" />
        </button>
      )}

      {/* Panel conversacional Liquid Glass */}
      {open && (
        <aside
          aria-label="VelayAI Asistente Turístico Internacional"
          className="glass-mirror-smoked fixed bottom-20 right-3 z-50 flex max-h-[76vh] w-[calc(100vw-1.5rem)] max-w-md flex-col overflow-hidden rounded-3xl text-[#FFFFFF] lg:bottom-6 lg:right-6"
        >
          <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="optical-orb flex h-10 w-10 items-center justify-center">
                <Sparkles className="relative z-10 h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold">VelayAI · Asistente</h2>
                <p className="text-[10px] text-[#F7F5F0]/75">
                  Demo local sobre cupos reales · ES / EN
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Cerrar VelayAI"
              className="rounded-xl bg-[#FFFFFF]/12 p-2 hover:bg-[#FFFFFF]/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Consultas rápidas */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-[#FFFFFF]/12 px-3 py-2">
            {SAMPLE_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendPrompt(q)}
                className="shrink-0 rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#F7F5F0] hover:bg-[#C8102E]"
              >
                {q.length > 36 ? `${q.slice(0, 36)}…` : q}
              </button>
            ))}
          </div>

          {/* Conversación y tarjetas contextuales */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`space-y-2 ${m.role === 'user' ? 'text-right' : 'text-left'}`}
              >
                <div
                  className={`inline-block max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#C8102E] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#191919]'
                  }`}
                >
                  {m.text}
                </div>

                {m.recommendedPlaces && m.recommendedPlaces.length > 0 && (
                  <div className="space-y-2">
                    {m.recommendedPlaces.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onToggle(false)
                          onOpenPlace(p.id)
                        }}
                        className="flex w-full items-center gap-3 rounded-2xl bg-[#FFFFFF] p-2.5 text-left text-[#191919] hover:bg-[#F7F5F0]"
                      >
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-bold uppercase text-[#C8102E]">
                            {p.primaryReason}
                          </span>
                          <p className="font-display truncate text-xs font-bold">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#191919]/75">
                            {p.spotsAvailable} cupos · {p.openTime}–{p.closeTime} · Bs{' '}
                            {p.pricePerPersonBs}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#C8102E]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendPrompt(input)
            }}
            className="flex gap-2 border-t border-[#FFFFFF]/15 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta en español o inglés..."
              className="flex-1 rounded-xl bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#191919] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar consulta a VelayAI"
              className="glass-mirror-red flex h-9 w-9 items-center justify-center rounded-xl"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </aside>
      )}
    </>
  )
}
