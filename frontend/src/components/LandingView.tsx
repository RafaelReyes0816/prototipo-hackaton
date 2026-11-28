import { useState } from 'react'
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Star,
  Store,
  Users,
  Wine,
} from 'lucide-react'
import { getTodayISO } from '../data/demoPlaces'
import {
  deriveOperationalStatus,
  useAvailability,
} from '../state/availabilityStore'
import type { PlaceCategory, RouteId } from '../types/velay'
import { formatRelativeTime } from '../utils/velayVoiceParser'
import { OperationalStatusBadge } from './StatusBadge'

interface LandingViewProps {
  onNavigate: (route: RouteId) => void
  onOpenPlace: (placeId: string) => void
  onQuickSearch: (params: {
    query: string
    date: string
    partySize: number
    category: 'Todas' | PlaceCategory
  }) => void
  onOpenAI: () => void
}

const VISUAL_CATEGORIES: Array<{
  label: string
  filterCategory: 'Todas' | PlaceCategory
  image: string
  subtitle: string
}> = [
  {
    label: 'Viñedos familiares',
    filterCategory: 'Viñedo familiar',
    image: '/images/vinedo-familiar.jpg',
    subtitle: 'Moscatel de altura en San Lorenzo',
  },
  {
    label: 'Bodegas artesanales',
    filterCategory: 'Bodega artesanal',
    image: '/images/bodega-artesanal.jpg',
    subtitle: 'Vino patero y singani de adobe',
  },
  {
    label: 'Gastronomía rural',
    filterCategory: 'Comedor rural',
    image: '/images/comedor-tomatitas.jpg',
    subtitle: 'Chancho a la cruz, saice y sopa de maní',
  },
  {
    label: 'Naturaleza y quintas',
    filterCategory: 'Quinta',
    image: '/images/quinta-rio.jpg',
    subtitle: 'Sauces del río Guadalquivir',
  },
  {
    label: 'Cultura y tradiciones',
    filterCategory: 'Todas',
    image: '/images/hero-tarija.jpg',
    subtitle: 'Hospitalidad campesina viva',
  },
  {
    label: 'Comunidades emergentes',
    filterCategory: 'Todas',
    image: '/images/comunidad-emergente.jpg',
    subtitle: 'Más allá de los circuitos masivos',
  },
]

const GROWTH_CYCLE = [
  'Turistas descubren destinos conocidos',
  'VelayMatch recomienda comunidades emergentes',
  'Solicitan reservas con cupo verificado',
  'Anfitriones confirman en VelayHost / VelayVoice',
  'Completan experiencias auténticas',
  'Comparten fotos y reseñas en VelayDiscover',
  'Aportes validados acreditan VelayPoints',
  'Base colaborativa enriquece nuevas rutas',
]

export function LandingView({
  onNavigate,
  onOpenPlace,
  onQuickSearch,
  onOpenAI,
}: LandingViewProps) {
  const { places, contributions, language } = useAvailability()
  const en = language === 'en'

  const [destQuery, setDestQuery] = useState('')
  const [date, setDate] = useState(getTodayISO())
  const [partySize, setPartySize] = useState(2)
  const [category, setCategory] = useState<'Todas' | PlaceCategory>('Todas')

  const availableToday = places.filter((p) => p.isOpen && p.spotsAvailable > 0)
  const emergingPlaces = places.filter((p) => p.isEmergingCommunity)
  const fullGateway = places.find((p) => p.isOpen && p.spotsAvailable === 0) ?? places[0]
  const sponsoredPlace = places.find((p) => p.isSponsored) ?? places[4]
  const top3 = [...places]
    .sort((a, b) => b.rating * 10 + (b.isOpen ? 2 : 0) - (a.rating * 10 + (a.isOpen ? 2 : 0)))
    .slice(0, 3)

  const handleSubmitHeroSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onQuickSearch({ query: destQuery, date, partySize, category })
  }

  return (
    <div className="pb-24 lg:pb-12">
      {/* ================================================================
          PLANO 1 + 2 + 3: HERO PANORÁMICO CINEMATOGRÁFICO (85vh) + MIRROR GLASS
         ================================================================ */}
      <section className="relative min-h-[86vh] w-full overflow-hidden bg-[#191919]">
        {/* Fondo fotográfico cinematográfico de Tarija */}
        <img
          src="/images/hero-tarija.jpg"
          alt="Valle vitivinícola de San Lorenzo y Tomatitas en Tarija, Bolivia"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Capa plana oscura de contraste editorial (SIN degradados) */}
        <div
          className="absolute inset-0 bg-[#191919]/42"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[86vh] max-w-[1440px] flex-col justify-between px-4 pb-10 pt-28 sm:px-6 lg:pt-32">
          {/* Fila superior: etiqueta de expedición + tarjeta óptica en vivo */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="glass-mirror-smoked inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#FFFFFF]">
              <span className="h-2 w-2 rounded-full bg-[#C8102E]" aria-hidden="true" />
              <span>
                {en
                  ? 'San Lorenzo & Tomatitas, Tarija · Live Rural Availability (Demo)'
                  : 'San Lorenzo y Tomatitas, Tarija · Disponibilidad Rural en Vivo (Demo)'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenPlace(fullGateway.id)}
              className="glass-mirror-light inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-[#191919] transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
              <span>Probar P4: Destino 0 cupos → VelayMatch</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Titular editorial de alto impacto */}
          <div className="my-8 max-w-4xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#F7F5F0]">
              VELAYRUST · {en ? 'BEYOND THE KNOWN' : 'MÁS ALLÁ DE LO CONOCIDO'}
            </p>
            <h1 className="font-display mt-3 text-4xl font-bold leading-[1.03] text-[#FFFFFF] sm:text-6xl lg:text-7xl">
              {en
                ? 'The world does not end where the known ends'
                : 'El mundo no termina donde termina lo conocido'}
            </h1>
            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-[#F7F5F0] sm:text-lg">
              {en
                ? 'Discover authentic experiences, connect with local communities, and turn every journey into new opportunities.'
                : 'Descubre experiencias auténticas, conecta con comunidades locales y transforma cada viaje en nuevas oportunidades.'}
            </p>
          </div>

          {/* Buscador esculpido en Mirror Glass (Plano Frontal) */}
          <form
            onSubmit={handleSubmitHeroSearch}
            aria-label="Buscador principal VelayRust"
            className="glass-mirror-light rounded-3xl p-3 sm:p-4"
          >
            <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12">
              <div className="glass-data-plate rounded-2xl px-3.5 py-2.5 lg:col-span-3">
                <label
                  htmlFor="hero-dest"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#191919]/70"
                >
                  <MapPin className="h-3 w-3 text-[#C8102E]" aria-hidden="true" />
                  Destino o plato
                </label>
                <input
                  id="hero-dest"
                  type="text"
                  value={destQuery}
                  onChange={(e) => setDestQuery(e.target.value)}
                  placeholder="San Lorenzo, Tomatitas, saice..."
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#191919] placeholder:text-[#191919]/45 focus:outline-none"
                />
              </div>

              <div className="glass-data-plate rounded-2xl px-3.5 py-2.5 lg:col-span-2">
                <label
                  htmlFor="hero-date"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#191919]/70"
                >
                  <Calendar className="h-3 w-3 text-[#C8102E]" aria-hidden="true" />
                  Fecha
                </label>
                <input
                  id="hero-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#191919] focus:outline-none"
                />
              </div>

              <div className="glass-data-plate rounded-2xl px-3.5 py-2.5 lg:col-span-2">
                <label
                  htmlFor="hero-people"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#191919]/70"
                >
                  <Users className="h-3 w-3 text-[#C8102E]" aria-hidden="true" />
                  Personas
                </label>
                <div className="mt-0.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setPartySize(Math.max(1, partySize - 1))}
                    className="h-6 w-6 rounded-md bg-[#EAE5DC] text-xs font-bold text-[#191919]"
                  >
                    −
                  </button>
                  <span
                    id="hero-people"
                    className="font-display tabular-nums text-sm font-bold text-[#191919]"
                  >
                    {partySize} {partySize === 1 ? 'visitante' : 'visitantes'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPartySize(Math.min(20, partySize + 1))}
                    className="h-6 w-6 rounded-md bg-[#EAE5DC] text-xs font-bold text-[#191919]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="glass-data-plate rounded-2xl px-3.5 py-2.5 lg:col-span-2">
                <label
                  htmlFor="hero-cat"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#191919]/70"
                >
                  <Wine className="h-3 w-3 text-[#C8102E]" aria-hidden="true" />
                  Experiencia
                </label>
                <select
                  id="hero-cat"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as 'Todas' | PlaceCategory)
                  }
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#191919] focus:outline-none"
                >
                  <option value="Todas">Todas</option>
                  <option value="Viñedo familiar">Viñedos familiares</option>
                  <option value="Bodega artesanal">Bodegas artesanales</option>
                  <option value="Comedor rural">Comedores rurales</option>
                  <option value="Quinta">Quintas</option>
                </select>
              </div>

              <div className="flex gap-2 lg:col-span-3">
                <button
                  type="submit"
                  className="glass-mirror-red flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Explorar</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAI}
                  title="Abrir VelayAI asistente inteligente"
                  className="glass-mirror-smoked inline-flex items-center justify-center gap-1.5 rounded-2xl px-3.5 py-3 text-xs font-bold text-[#FFFFFF]"
                >
                  <Sparkles className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                  <span className="hidden xl:inline">VelayAI</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* ================================================================
          CATEGORÍAS VISUALES CINEMATOGRÁFICAS
         ================================================================ */}
      <section className="topo-surface border-b border-[#191919]/10 py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
                Territorio vivo · Tarija
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold text-[#191919] sm:text-3xl">
                Explora por experiencia rural
              </h2>
            </div>
            <p className="text-xs font-semibold text-[#191919]/70">
              Distribuir el turismo, multiplicar las oportunidades · Datos demostrativos P4
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {VISUAL_CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() =>
                  onQuickSearch({
                    query: '',
                    date,
                    partySize,
                    category: cat.filterCategory,
                  })
                }
                className="photo-lens-frame group relative h-44 rounded-2xl text-left"
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="glass-mirror-smoked absolute inset-x-2 bottom-2 rounded-xl px-2.5 py-2 text-[#FFFFFF]">
                  <p className="font-display text-xs font-bold leading-tight">
                    {cat.label}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-[#F7F5F0]/80">
                    {cat.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BENTO GRID EDITORIAL: DISPONIBLES HOY + DESTINO LLENO VELAYMATCH
         ================================================================ */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
              VelayPulse · Disponibles hoy
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#191919]">
              Cupos verificados por anfitriones rurales
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="vr-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
          >
            <Compass className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
            Abrir mapa interactivo y listado
          </button>
        </div>

        {/* Bento Grid Asimétrico */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tarjeta protagonista (7 cols): Bodega con cupo en vivo */}
          {availableToday[0] && (
            <article className="photo-lens-frame relative min-h-[400px] rounded-3xl lg:col-span-7">
              <img
                src={availableToday[0].imageUrl}
                alt={availableToday[0].name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
                <OperationalStatusBadge
                  status={deriveOperationalStatus(availableToday[0])}
                />
                <span className="glass-mirror-smoked rounded-full px-3 py-1 text-[11px] font-bold text-[#FFFFFF]">
                  {availableToday[0].zone} · Actualizado{' '}
                  {formatRelativeTime(availableToday[0].lastUpdatedAt)}
                </span>
              </div>

              <div className="glass-mirror-light absolute inset-x-4 bottom-4 rounded-2xl p-3">
                <div className="glass-data-plate flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8102E]">
                      {availableToday[0].primaryReason} · {availableToday[0].category}
                    </span>
                    <h3 className="font-display mt-1 text-2xl font-bold text-[#191919]">
                      {availableToday[0].name}
                    </h3>
                    <p className="mt-1 text-xs text-[#191919]/75">
                      Menú hoy: <strong>{availableToday[0].dailyMenu.join(' · ')}</strong>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="text-right">
                      <span className="font-display tabular-nums block text-2xl font-bold text-[#191919]">
                        {availableToday[0].spotsAvailable}
                        <span className="text-sm text-[#191919]/60">
                          /{availableToday[0].capacityTotal}
                        </span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#191919]/70">
                        Bs {availableToday[0].pricePerPersonBs}/pers.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPlace(availableToday[0].id)}
                      className="glass-mirror-red rounded-xl px-4 py-3 text-xs"
                    >
                      Reservar
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Columna derecha (5 cols): Puerta de entrada completa -> VelayMatch + Joya emergente */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Destino reconocido completo (dispara VelayMatch) */}
            <article className="glass-mirror-paper rounded-3xl p-4">
              <div className="glass-data-plate rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8102E]">
                    Caso P4 · Destino completo
                  </span>
                  <OperationalStatusBadge status={deriveOperationalStatus(fullGateway)} />
                </div>
                <h3 className="font-display mt-2 text-xl font-bold text-[#191919]">
                  {fullGateway.name} ({fullGateway.zone})
                </h3>
                <p className="mt-1 text-xs text-[#191919]/75">
                  Si llegas a un lugar con <strong>0 cupos</strong>, VelayMatch redirige
                  tu visita a una comunidad cercana con disponibilidad confirmada.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenPlace(fullGateway.id)}
                  className="glass-mirror-red mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs"
                >
                  Ver transición VelayMatch
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Sección gratuita: No necesitas ser famoso para ser descubierto */}
            {emergingPlaces[0] && (
              <article className="photo-lens-frame relative min-h-[210px] flex-1 rounded-3xl">
                <img
                  src={emergingPlaces[0].imageUrl}
                  alt={emergingPlaces[0].name}
                  className="h-full w-full object-cover"
                />
                <div className="glass-mirror-smoked absolute inset-x-3 bottom-3 rounded-2xl p-3.5 text-[#FFFFFF]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F7F5F0]">
                    No necesitas ser famoso para ser descubierto
                  </span>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        {emergingPlaces[0].name}
                      </h3>
                      <p className="text-xs text-[#F7F5F0]/80">
                        {emergingPlaces[0].communityName} · {emergingPlaces[0].spotsAvailable} cupos
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPlace(emergingPlaces[0].id)}
                      className="rounded-xl bg-[#FFFFFF] px-3 py-2 text-xs font-bold text-[#191919] hover:bg-[#EAE5DC]"
                    >
                      Descubrir
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          TOP 10 PREVIEW — NÚMEROS EDITORIALES GIGANTES + PATROCINADO
         ================================================================ */}
      <section className="bg-[#191919] py-14 text-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                Ranking orgánico · Experiencias verificadas
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold sm:text-4xl">
                Top 10 — Experiencias que no puedes perderte
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('top10')}
              className="glass-mirror-red inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
            >
              Ver Top 10 completo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {top3.map((place, idx) => (
              <article
                key={place.id}
                className="photo-lens-frame relative min-h-[340px] rounded-3xl"
              >
                <img
                  src={place.imageUrl}
                  alt={place.name}
                  className="h-full w-full object-cover"
                />
                {/* Número editorial gigante parcialmente superpuesto */}
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute left-4 top-2 text-7xl font-bold leading-none text-[#FFFFFF]/90"
                  style={{ textShadow: '0 6px 24px rgba(25,25,25,0.65)' }}
                >
                  0{idx + 1}
                </span>

                <div className="glass-mirror-smoked absolute inset-x-3 bottom-3 rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#F7F5F0]">{place.communityName}</span>
                    <span className="inline-flex items-center gap-1 font-display font-bold">
                      <Star className="h-3.5 w-3.5 fill-[#C8102E] text-[#C8102E]" aria-hidden="true" />
                      {place.rating}
                    </span>
                  </div>
                  <h3 className="font-display mt-1 text-lg font-bold text-[#FFFFFF]">
                    {place.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-[#F7F5F0]/85">
                      Bs {place.pricePerPersonBs} ·{' '}
                      {place.isOpen ? `${place.spotsAvailable} cupos` : 'Cerrado'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenPlace(place.id)}
                      className="rounded-lg bg-[#C8102E] px-3 py-1.5 text-xs font-bold text-[#FFFFFF]"
                    >
                      Explorar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Destacado comercial VelayBoost claramente separado del ranking orgánico */}
          {sponsoredPlace && (
            <div className="glass-mirror-smoked mt-6 flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <img
                  src={sponsoredPlace.imageUrl}
                  alt={sponsoredPlace.name}
                  className="h-16 w-24 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <span className="inline-block rounded-md bg-[#EAE5DC] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#191919]">
                    Patrocinado · VelayBoost
                  </span>
                  <h3 className="font-display mt-1 text-base font-bold text-[#FFFFFF]">
                    {sponsoredPlace.name} — {sponsoredPlace.communityName}
                  </h3>
                  <p className="text-xs text-[#F7F5F0]/80">
                    La promoción amplía visibilidad sin alterar valoraciones ni ranking orgánico.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPlace(sponsoredPlace.id)}
                className="vr-btn-secondary shrink-0 rounded-xl px-4 py-2.5 text-xs"
              >
                Ver experiencia
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          MÁS ALLÁ DE LO CONOCIDO + APORTES DE VIAJEROS + CICLO COLABORATIVO
         ================================================================ */}
      <section className="topo-surface py-12">
        <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6">
          {/* Si te gusta este lugar, imagina lo que aún no conoces */}
          <div className="glass-mirror-paper rounded-3xl p-5 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
                  VelayMatch · Más allá de lo conocido
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#191919] sm:text-3xl">
                  Si te gusta este lugar, imagina lo que aún no conoces
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="vr-btn-dark rounded-xl px-4 py-2.5 text-xs"
              >
                Deja tu huella en VelayDiscover
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {contributions.slice(0, 3).map((item) => (
                <article
                  key={item.id}
                  className="glass-data-plate overflow-hidden rounded-2xl"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-4">
                    <span className="rounded-md bg-[#EAE5DC] px-2 py-0.5 text-[10px] font-bold uppercase text-[#191919]">
                      {item.type} · +{item.pointsReward} pts
                    </span>
                    <h3 className="font-display mt-2 text-base font-bold text-[#191919]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#191919]/75">{item.community}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Ciclo de crecimiento colaborativo (Apartado 25) */}
          <div className="rounded-3xl border border-[#191919]/15 bg-[#EAE5DC] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
                  Ecosistema VelayRust
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#191919]">
                  Ciclo de crecimiento colaborativo
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('host')}
                className="glass-mirror-red inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
              >
                <Store className="h-4 w-4" aria-hidden="true" />
                Probar Panel Anfitrión (VelayHost)
              </button>
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {GROWTH_CYCLE.map((step, i) => (
                <li
                  key={step}
                  className="glass-data-plate flex items-start gap-3 rounded-2xl p-3.5"
                >
                  <span className="font-display flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#191919] text-xs font-bold text-[#FFFFFF]">
                    0{i + 1}
                  </span>
                  <span className="text-xs font-semibold leading-snug text-[#191919]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}
