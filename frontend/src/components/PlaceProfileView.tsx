import { useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react'
import {
  deriveOperationalStatus,
  useAvailability,
} from '../state/availabilityStore'
import type { BookingRequest, Place } from '../types/velay'
import { getVelayMatchAlternatives } from '../utils/velayMatch'
import {
  buildTouristWhatsAppUrl,
  formatRelativeTime,
} from '../utils/velayVoiceParser'
import { BookingStatusBadge, OperationalStatusBadge } from './StatusBadge'

interface PlaceProfileViewProps {
  placeId: string
  defaultDate: string
  defaultPartySize: number
  onBack: () => void
  onSelectPlace: (placeId: string) => void
  onGoToHost: (placeId: string) => void
}

export function PlaceProfileView({
  placeId,
  defaultDate,
  defaultPartySize,
  onBack,
  onSelectPlace,
  onGoToHost,
}: PlaceProfileViewProps) {
  const { places, bookings, favoriteIds, toggleFavorite, createBooking } =
    useAvailability()
  const place = places.find((p) => p.id === placeId) ?? places[0]
  const status = deriveOperationalStatus(place)
  const isFav = favoriteIds.includes(place.id)

  const [activePhoto, setActivePhoto] = useState(0)
  const [touristName, setTouristName] = useState('')
  const [touristPhone, setTouristPhone] = useState('')
  const [partySize, setPartySize] = useState(defaultPartySize)
  const [date, setDate] = useState(defaultDate)
  const [timeSlot, setTimeSlot] = useState('12:30')
  const [notes, setNotes] = useState('')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const createdBooking: BookingRequest | undefined = createdBookingId
    ? bookings.find((b) => b.id === createdBookingId)
    : undefined

  const isUnavailable =
    !place.isOpen || place.spotsAvailable === 0 || partySize > place.spotsAvailable

  const matchRecommendations = getVelayMatchAlternatives(place, places, partySize)

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    const res = createBooking({
      placeId: place.id,
      touristName,
      touristPhone,
      partySize,
      date,
      timeSlot,
      notes,
      channel: 'Web VelayRust',
    })
    if (!res.ok) {
      setErrorMsg(res.error ?? 'No se pudo enviar la solicitud.')
      return
    }
    if (res.booking) setCreatedBookingId(res.booking.id)
  }

  const handleSwitchAlternative = (alt: Place) => {
    setCreatedBookingId(null)
    setErrorMsg(null)
    setActivePhoto(0)
    onSelectPlace(alt.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="topo-surface min-h-screen pb-24 pt-20 lg:pb-14">
      {/* Galería panorámica cinematográfica */}
      <section className="relative h-[46vh] min-h-[340px] w-full overflow-hidden bg-[#191919]">
        <img
          src={place.galleryUrls[activePhoto] ?? place.imageUrl}
          alt={place.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#191919]/35" aria-hidden="true" />

        <div className="absolute inset-x-0 top-5 mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="glass-mirror-smoked inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver a explorar
          </button>

          <button
            type="button"
            onClick={() => toggleFavorite(place.id)}
            className="glass-mirror-smoked inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-[#FFFFFF]"
          >
            <Heart
              className={`h-4 w-4 ${isFav ? 'fill-[#C8102E] text-[#C8102E]' : ''}`}
              aria-hidden="true"
            />
            {isFav ? 'En favoritos' : 'Guardar'}
          </button>
        </div>

        {/* Placa óptica inferior sobre la fotografía */}
        <div className="absolute inset-x-0 bottom-5 mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="glass-mirror-smoked max-w-2xl rounded-2xl p-4 text-[#FFFFFF]">
              <div className="flex flex-wrap items-center gap-2">
                <OperationalStatusBadge status={status} />
                <span className="rounded-md bg-[#FFFFFF]/15 px-2 py-0.5 text-[11px] font-bold">
                  {place.communityName} · {place.category}
                </span>
                <span className="rounded-md bg-[#EAE5DC] px-2 py-0.5 text-[10px] font-bold uppercase text-[#191919]">
                  Demo
                </span>
              </div>
              <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
                {place.name}
              </h1>
              <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#F7F5F0]/90">
                <span>Anfitrión: {place.hostName}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-[#C8102E] text-[#C8102E]" aria-hidden="true" />
                  {place.rating} ({place.reviewCount} reseñas demo)
                </span>
                <span>•</span>
                <span>Última actualización: {formatRelativeTime(place.lastUpdatedAt)}</span>
              </p>
            </div>

            {/* Selector de miniaturas de galería */}
            {place.galleryUrls.length > 1 && (
              <div className="glass-mirror-smoked flex gap-2 rounded-2xl p-2">
                {place.galleryUrls.map((url, idx) => (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    className={`h-12 w-16 overflow-hidden rounded-xl border-2 ${
                      activePhoto === idx ? 'border-[#C8102E]' : 'border-transparent opacity-75'
                    }`}
                  >
                    <img src={url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contenido editorial + Panel flotante de reserva */}
      <div className="mx-auto mt-8 grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
        {/* Columna principal editorial (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          {/* TRANSICIÓN VELAYMATCH cuando no hay cupos o está cerrado */}
          {isUnavailable && (
            <section
              aria-label="Alternativas VelayMatch"
              className="glass-mirror-paper rounded-3xl border-[#C8102E] p-4 sm:p-5"
            >
              <div className="glass-data-plate rounded-2xl border-[#C8102E]/40 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  VelayMatch · Destino sin cupo disponible
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-[#191919] sm:text-3xl">
                  Tu destino está completo, pero tu aventura no termina aquí
                </h2>
                <p className="mt-1.5 text-sm text-[#191919]/80">
                  {!place.isOpen
                    ? `${place.name} se encuentra cerrado hoy (${place.scheduleNote}).`
                    : place.spotsAvailable === 0
                      ? `${place.name} tiene 0 cupos disponibles en este momento.`
                      : `${place.name} solo dispone de ${place.spotsAvailable} cupos para tu grupo de ${partySize}.`}{' '}
                  Descubre estas alternativas cercanas con disponibilidad confirmada:
                </p>

                {/* Bento Grid asimétrico de alternativas */}
                <div className="mt-5 grid grid-cols-1 gap-4">
                  {matchRecommendations.map(({ place: alt, distanceKm, reasons }) => (
                    <article
                      key={alt.id}
                      className="flex flex-col gap-4 rounded-2xl border border-[#191919]/12 bg-[#F7F5F0] p-3.5 sm:flex-row sm:items-center"
                    >
                      <img
                        src={alt.imageUrl}
                        alt={alt.name}
                        className="h-28 w-full shrink-0 rounded-xl object-cover sm:w-36"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-bold text-[#191919]">
                            {alt.name}
                          </h3>
                          <span className="rounded-md bg-[#EAE5DC] px-2 py-0.5 text-[11px] font-bold text-[#191919]">
                            a {distanceKm} km · {alt.zone}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {reasons.map((r) => (
                            <span
                              key={r}
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                r === 'Comunidad emergente'
                                  ? 'border border-[#C8102E] bg-[#FFFFFF] text-[#C8102E]'
                                  : 'border border-[#191919]/20 bg-[#FFFFFF] text-[#191919]'
                              }`}
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                        <p className="mt-2 text-xs text-[#191919]/80">
                          <strong className="font-display tabular-nums text-[#191919]">
                            {alt.spotsAvailable} cupos reales
                          </strong>{' '}
                          · {alt.openTime}–{alt.closeTime} · Bs {alt.pricePerPersonBs}/pers.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSwitchAlternative(alt)}
                        className="glass-mirror-red inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
                      >
                        Elegir alternativa
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Historia del anfitrión y la comunidad (superficie opaca de alta legibilidad) */}
          <section className="glass-data-plate rounded-3xl p-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
              Identidad cultural · {place.culturalIdentity}
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#191919]">
              Historia del anfitrión y su comunidad
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#191919]/85">
              {place.hostStory}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#191919]/80">
              <strong>Comunidad ({place.communityName}):</strong> {place.communityStory}
            </p>

            {/* Menú del día y servicios */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#191919]/10 pt-5 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-1.5 font-display text-sm font-bold uppercase text-[#191919]">
                  <Utensils className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                  Menú y experiencias hoy
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#191919]">
                  {place.dailyMenu.map((dish) => (
                    <li
                      key={dish}
                      className="rounded-xl bg-[#F7F5F0] px-3 py-2 font-medium"
                    >
                      {dish}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold uppercase text-[#191919]">
                  Servicios y cómo llegar
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {place.services.map((srv) => (
                    <span
                      key={srv}
                      className="rounded-lg border border-[#191919]/15 bg-[#F7F5F0] px-2.5 py-1 text-xs font-semibold text-[#191919]"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#191919]/80">
                  <strong>Referencias:</strong> {place.directionsNote}
                </p>
                <a
                  href={place.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#C8102E] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrir coordenadas GPS exactas
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* El impacto de tu visita (sin inventar cifras económicas) */}
          <section className="rounded-3xl border border-[#191919]/15 bg-[#EAE5DC] p-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
              Propósito VelayRust
            </span>
            <h2 className="font-display mt-1 text-xl font-bold text-[#191919]">
              El impacto de tu visita
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#191919]/85">
              Visitar viñedos familiares, bodegas artesanales, quintas y comedores rurales
              con cupos confirmados ayuda a reducir el desperdicio de alimentos, evitar
              aglomeraciones en pocos puntos masivos y distribuir las oportunidades del
              turismo hacia más familias de San Lorenzo y Tomatitas.
            </p>
          </section>

          {/* Reseñas verificadas */}
          <section className="glass-data-plate rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold text-[#191919]">
              Reseñas de viajeros (demostrativas)
            </h2>
            {place.reviews.length === 0 ? (
              <p className="mt-2 text-xs text-[#191919]/75">
                Aún no hay reseñas registradas en el prototipo para este anfitrión.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {place.reviews.map((rev) => (
                  <div key={rev.id} className="rounded-2xl bg-[#F7F5F0] p-4">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-[#191919]">{rev.author}</strong>
                      <span className="text-[#191919]/70">{rev.dateLabel}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#191919]/85">{rev.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Si te gusta este lugar, imagina lo que aún no conoces */}
          {!isUnavailable && matchRecommendations.length > 0 && (
            <section className="glass-mirror-paper rounded-3xl p-5">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
                VelayMatch · Comunidades cercanas
              </span>
              <h2 className="font-display mt-1 text-xl font-bold text-[#191919]">
                Si te gusta este lugar, imagina lo que aún no conoces
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {matchRecommendations.slice(0, 2).map(({ place: alt, distanceKm, reasons }) => (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => handleSwitchAlternative(alt)}
                    className="glass-data-plate flex items-center gap-3 rounded-2xl p-3 text-left hover:border-[#C8102E]"
                  >
                    <img
                      src={alt.imageUrl}
                      alt={alt.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase text-[#C8102E]">
                        {reasons[0]} · {distanceKm} km
                      </span>
                      <p className="font-display truncate text-sm font-bold text-[#191919]">
                        {alt.name}
                      </p>
                      <p className="text-[11px] text-[#191919]/75">
                        {alt.spotsAvailable} cupos · Bs {alt.pricePerPersonBs}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Columna derecha: Panel flotante de reserva en Mirror Glass (5 cols) */}
        <aside className="lg:col-span-5">
          <div className="glass-mirror-paper sticky top-24 rounded-3xl p-3.5">
            <div className="glass-data-plate rounded-2xl p-5">
              <div className="flex items-end justify-between border-b border-[#191919]/10 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#191919]/70">
                    Cupos disponibles ahora
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span
                      className={`font-display tabular-nums text-4xl font-bold leading-none ${
                        !place.isOpen || place.spotsAvailable === 0
                          ? 'text-[#C8102E]'
                          : 'text-[#191919]'
                      }`}
                    >
                      {place.isOpen ? place.spotsAvailable : 0}
                    </span>
                    <span className="font-display tabular-nums text-sm font-semibold text-[#191919]/60">
                      / {place.capacityTotal} lugares
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-display tabular-nums text-2xl font-bold text-[#191919]">
                    Bs {place.pricePerPersonBs}
                  </span>
                  <span className="block text-[11px] text-[#191919]/70">por persona</span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#191919]/75">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {place.openTime}–{place.closeTime}
                </span>
                <span>
                  Retenidos: <strong>{place.heldSpots}</strong> · Confirmados:{' '}
                  <strong>{place.confirmedSpots}</strong>
                </span>
              </div>

              {status === 'Pendiente de actualización' && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-dashed border-[#A85B00] bg-[#F7F5F0] p-3 text-xs text-[#191919]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A85B00]" aria-hidden="true" />
                  <span>
                    Disponibilidad no confirmada hoy. Tu solicitud quedará en{' '}
                    <strong>Pendiente</strong> hasta respuesta del anfitrión.
                  </span>
                </div>
              )}

              {/* Comprobante de solicitud creada (PENDIENTE + WhatsApp) */}
              {createdBooking ? (
                <div className="mt-4 space-y-3 rounded-2xl border-2 border-[#191919] bg-[#F7F5F0] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold uppercase text-[#191919]">
                      Código {createdBooking.code}
                    </span>
                    <BookingStatusBadge status={createdBooking.status} />
                  </div>
                  <p className="text-xs leading-relaxed text-[#191919]/85">
                    Retuvimos <strong>{createdBooking.partySize} cupos</strong> durante{' '}
                    {createdBooking.holdMinutes} min mientras{' '}
                    <strong>{place.hostName}</strong> revisa tu solicitud.{' '}
                    <strong className="text-[#C8102E]">
                      Aún no está confirmada
                    </strong>{' '}
                    hasta que el anfitrión la apruebe en VelayHost.
                  </p>

                  <a
                    href={buildTouristWhatsAppUrl(place, createdBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-mirror-red flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Enviar solicitud por WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `VelayRust ${createdBooking.code} · ${place.name} · ${createdBooking.touristName} · ${createdBooking.partySize} pers. · ${createdBooking.date} ${createdBooking.timeSlot} (Pendiente)`,
                      )
                      setCopied(true)
                      setTimeout(() => setCopied(false), 2000)
                    }}
                    className="vr-btn-secondary flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Mensaje copiado' : 'Copiar resumen de solicitud'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onGoToHost(place.id)}
                    className="w-full pt-1 text-center text-xs font-bold text-[#C8102E] hover:underline"
                  >
                    Confirmar o rechazar esta solicitud en VelayHost →
                  </button>
                </div>
              ) : place.isOpen && place.spotsAvailable > 0 ? (
                <form onSubmit={handleBook} className="mt-4 space-y-3">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#C8102E] bg-[#F7F5F0] px-3 py-2 text-xs font-semibold text-[#C8102E]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label htmlFor="pf-name" className="mb-1 block text-xs font-bold text-[#191919]">
                      Nombre completo *
                    </label>
                    <input
                      id="pf-name"
                      type="text"
                      required
                      value={touristName}
                      onChange={(e) => setTouristName(e.target.value)}
                      placeholder="Ej. Camila Torrez"
                      className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#191919] focus:border-[#C8102E] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="pf-phone" className="mb-1 block text-xs font-bold text-[#191919]">
                      WhatsApp de contacto
                    </label>
                    <input
                      id="pf-phone"
                      type="tel"
                      value={touristPhone}
                      onChange={(e) => setTouristPhone(e.target.value)}
                      placeholder="+591 7XXXXXXX"
                      className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#191919] focus:border-[#C8102E] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label htmlFor="pf-date" className="mb-1 block text-[11px] font-bold">
                        Fecha
                      </label>
                      <input
                        id="pf-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-2 py-2 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label htmlFor="pf-time" className="mb-1 block text-[11px] font-bold">
                        Horario
                      </label>
                      <input
                        id="pf-time"
                        type="time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-2 py-2 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label htmlFor="pf-party" className="mb-1 block text-[11px] font-bold">
                        Personas
                      </label>
                      <input
                        id="pf-party"
                        type="number"
                        min={1}
                        max={20}
                        value={partySize}
                        onChange={(e) => setPartySize(Math.max(1, Number(e.target.value) || 1))}
                        className="font-display tabular-nums w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-2 py-2 text-xs font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pf-notes" className="mb-1 block text-xs font-bold text-[#191919]">
                      Nota o platos deseados
                    </label>
                    <input
                      id="pf-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. Chancho a la cruz y mesa bajo parral"
                      className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs text-[#191919] focus:border-[#C8102E] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-[#EAE5DC] px-3 py-2 text-xs">
                    <span>Referencia total ({partySize} pers.)</span>
                    <strong className="font-display tabular-nums text-sm text-[#191919]">
                      Bs {place.pricePerPersonBs * partySize}
                    </strong>
                  </div>

                  <button
                    type="submit"
                    disabled={partySize > place.spotsAvailable}
                    className="glass-mirror-red flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Solicitar reserva (Pendiente)
                  </button>
                </form>
              ) : (
                <div className="mt-4 rounded-2xl bg-[#F7F5F0] p-4 text-xs text-[#191919]/85">
                  No es posible solicitar reserva mientras el destino esté sin cupos o cerrado.
                  Selecciona una alternativa confirmada en el panel <strong>VelayMatch</strong>.
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
