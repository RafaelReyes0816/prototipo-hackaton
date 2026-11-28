import { useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquarePlus,
  Minus,
  Plus,
  Power,
  Radio,
  RefreshCw,
  Store,
  Utensils,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react'
import { getTodayISO } from '../data/demoPlaces'
import {
  deriveOperationalStatus,
  useAvailability,
} from '../state/availabilityStore'
import type { BookingRequest, NetworkMode } from '../types/velay'
import { formatRelativeTime } from '../utils/velayVoiceParser'
import { HostBookingInbox } from './HostBookingInbox'
import { OperationalStatusBadge } from './StatusBadge'
import { VelayVoiceModule } from './VelayVoiceModule'

interface HostViewProps {
  selectedPlaceId: string
  onSelectPlaceId: (placeId: string) => void
  onPreviewAsTourist: () => void
}

const WEEK_DAYS = [
  { day: 'Vie', label: '11:30–16:00 · Abierto' },
  { day: 'Sáb', label: '11:00–16:30 · Alta demanda' },
  { day: 'Dom', label: '11:30–15:30 · Turno hoy' },
  { day: 'Lun', label: 'Cosecha · Cerrado' },
]

export function HostView({
  selectedPlaceId,
  onSelectPlaceId,
  onPreviewAsTourist,
}: HostViewProps) {
  const {
    places,
    pulseEvents,
    networkMode,
    pendingSyncCount,
    toggleOpen,
    adjustSpots,
    updateMenu,
    confirmStillCurrent,
    createBooking,
    setNetworkMode,
    syncPending,
  } = useAvailability()

  const place = places.find((p) => p.id === selectedPlaceId) ?? places[0]
  const status = deriveOperationalStatus(place)

  const [newDish, setNewDish] = useState('')
  const [showAllHostsInbox, setShowAllHostsInbox] = useState(true)

  // Registro rápido de reserva externa multicanal (WhatsApp / Llamada / Redes / Presencial)
  const [extName, setExtName] = useState('')
  const [extParty, setExtParty] = useState(4)
  const [extTime, setExtTime] = useState('13:00')
  const [extChannel, setExtChannel] =
    useState<BookingRequest['channel']>('WhatsApp')
  const [extFeedback, setExtFeedback] = useState<string | null>(null)

  const maxAdjustable = Math.max(0, place.capacityTotal - place.heldSpots)

  const handleAddExternalBooking = (e: React.FormEvent) => {
    e.preventDefault()
    setExtFeedback(null)
    const res = createBooking(
      {
        placeId: place.id,
        touristName: extName || `Cliente ${extChannel}`,
        touristPhone: '+591 70000999',
        partySize: extParty,
        date: getTodayISO(),
        timeSlot: extTime,
        notes: `Registrado por anfitrión desde canal ${extChannel}`,
        channel: extChannel,
      },
      { directHostRegister: true },
    )
    if (!res.ok) {
      setExtFeedback(res.error ?? 'No hay cupos suficientes.')
      return
    }
    setExtName('')
    setExtFeedback(
      `Registrado (${res.booking?.code}) por ${extChannel}. Se descontaron ${extParty} cupos del mismo control central.`,
    )
  }

  return (
    <div className="topo-surface min-h-screen pb-24 pt-24 lg:pb-12">
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 sm:px-6">
        {/* Cabecera Mirror Glass con selector de anfitrión + estado de red VelayPulse */}
        <section className="glass-mirror-paper rounded-3xl p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src={place.imageUrl}
                alt={place.name}
                className="h-16 w-16 shrink-0 rounded-2xl object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                    <Store className="h-3.5 w-3.5" aria-hidden="true" />
                    VelayHost · Panel del anfitrión rural
                  </span>
                  <OperationalStatusBadge status={status} />
                </div>
                <h1 className="font-display mt-0.5 text-2xl font-bold text-[#191919]">
                  {place.name}
                </h1>
                <p className="text-xs text-[#191919]/75">
                  {place.hostName} · {place.communityName} · Última actualización:{' '}
                  <strong>{formatRelativeTime(place.lastUpdatedAt)}</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
              <div>
                <label
                  htmlFor="vh-select"
                  className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#191919]/70"
                >
                  Cambiar anfitrión demo
                </label>
                <select
                  id="vh-select"
                  value={place.id}
                  onChange={(e) => onSelectPlaceId(e.target.value)}
                  className="glass-data-plate rounded-xl px-3 py-2.5 text-xs font-bold text-[#191919]"
                >
                  {places.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.zone}) — {p.isOpen ? `${p.spotsAvailable} cupos` : 'Cerrado'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Simulador de estado de conexión VelayPulse */}
              <div>
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#191919]/70">
                  Estado de red (VelayPulse)
                </span>
                <div className="glass-data-plate inline-flex rounded-xl p-1 text-[11px] font-bold">
                  {(
                    [
                      { id: 'online', label: 'En línea' },
                      { id: 'slow', label: 'Lenta' },
                      { id: 'offline', label: 'Sin señal' },
                    ] as Array<{ id: NetworkMode; label: string }>
                  ).map((net) => (
                    <button
                      key={net.id}
                      type="button"
                      onClick={() => setNetworkMode(net.id)}
                      className={`rounded-lg px-2.5 py-1 ${
                        networkMode === net.id
                          ? 'bg-[#191919] text-[#FFFFFF]'
                          : 'text-[#191919]'
                      }`}
                    >
                      {net.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Aviso de red lenta / offline pendiente de sincronización */}
          {networkMode !== 'online' && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#A85B00] bg-[#FFFFFF] px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 font-semibold text-[#191919]">
                {networkMode === 'offline' ? (
                  <WifiOff className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                ) : (
                  <Wifi className="h-4 w-4 text-[#A85B00]" aria-hidden="true" />
                )}
                {networkMode === 'offline'
                  ? `Sin conexión rural · ${pendingSyncCount} cambios en cola local (no marcados como publicados en servidor).`
                  : 'Conexión rural lenta · Modo ligero activado, confirmaciones priorizadas.'}
              </span>
              {pendingSyncCount > 0 && (
                <button
                  type="button"
                  onClick={syncPending}
                  className="glass-mirror-red rounded-lg px-3 py-1 text-xs"
                >
                  Reconectar y sincronizar ({pendingSyncCount})
                </button>
              )}
            </div>
          )}
        </section>

        {/* Bento Grid principal: Control 1 toque + VelayVoice + Agenda Multicanal + Bandeja */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Columna izquierda (5 cols): Control táctil grande + Menú + Agenda Multicanal + VelayPulse */}
          <div className="space-y-6 xl:col-span-5">
            {/* Control táctil 1 toque */}
            <section className="glass-mirror-paper rounded-3xl p-4 sm:p-5">
              <div className="glass-data-plate rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#191919]">
                    Disponibilidad en 1 toque
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#191919]/75">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatRelativeTime(place.lastUpdatedAt)}
                  </span>
                </div>

                {place.needsUpdate && (
                  <button
                    type="button"
                    onClick={() => confirmStillCurrent(place.id)}
                    className="glass-mirror-red mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Confirmar que mis datos siguen vigentes hoy
                  </button>
                )}

                {/* Botón táctil grande ABIERTO / CERRADO */}
                <button
                  type="button"
                  onClick={() => toggleOpen(place.id)}
                  className={`mt-4 flex min-h-[68px] w-full items-center justify-between rounded-2xl px-5 py-4 text-left ${
                    place.isOpen ? 'vr-btn-dark' : 'glass-mirror-red'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Power className="h-6 w-6" aria-hidden="true" />
                    <div>
                      <span className="font-display block text-xl font-bold">
                        {place.isOpen ? 'ABIERTO HOY' : 'CERRADO HOY'}
                      </span>
                      <span className="text-xs opacity-85">
                        {place.isOpen
                          ? 'Recibiendo consultas y solicitudes'
                          : 'VelayMatch sugiere alternativas cercanas'}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold text-[#191919]">
                    Cambiar
                  </span>
                </button>

                {/* Contador gigante + / - de cupos */}
                <div className="mt-4 rounded-2xl bg-[#F7F5F0] p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#191919]/75">
                    <span>CUPOS DISPONIBLES</span>
                    <span className="font-display tabular-nums text-[#191919]">
                      Capacidad total: {place.capacityTotal}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={!place.isOpen || place.spotsAvailable <= 0}
                      onClick={() => adjustSpots(place.id, -1)}
                      aria-label="Restar 1 cupo"
                      className="vr-btn-secondary flex h-16 w-16 items-center justify-center rounded-2xl disabled:opacity-40"
                    >
                      <Minus className="h-7 w-7" aria-hidden="true" />
                    </button>

                    <div className="text-center">
                      <span
                        className={`font-display tabular-nums text-5xl font-bold leading-none ${
                          !place.isOpen || place.spotsAvailable === 0
                            ? 'text-[#C8102E]'
                            : 'text-[#191919]'
                        }`}
                      >
                        {place.isOpen ? place.spotsAvailable : 0}
                      </span>
                      <span className="font-display tabular-nums text-lg font-bold text-[#191919]/55">
                        /{place.capacityTotal}
                      </span>
                      <p className="mt-1 text-[11px] font-semibold text-[#191919]/75">
                        {place.heldSpots} retenidos · {place.confirmedSpots} confirmados
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!place.isOpen || place.spotsAvailable >= maxAdjustable}
                      onClick={() => adjustSpots(place.id, 1)}
                      aria-label="Sumar 1 cupo"
                      className="glass-mirror-red flex h-16 w-16 items-center justify-center rounded-2xl"
                    >
                      <Plus className="h-7 w-7" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      disabled={!place.isOpen || place.spotsAvailable === 0}
                      onClick={() => adjustSpots(place.id, -place.spotsAvailable)}
                      className="vr-btn-secondary rounded-xl py-2 text-xs disabled:opacity-40"
                    >
                      Marcar 0 (Lleno)
                    </button>
                    <button
                      type="button"
                      disabled={!place.isOpen || place.spotsAvailable + 5 > maxAdjustable}
                      onClick={() => adjustSpots(place.id, 5)}
                      className="vr-btn-secondary rounded-xl py-2 text-xs disabled:opacity-40"
                    >
                      +5 cupos
                    </button>
                    <button
                      type="button"
                      disabled={!place.isOpen || place.spotsAvailable < 5}
                      onClick={() => adjustSpots(place.id, -5)}
                      className="vr-btn-secondary rounded-xl py-2 text-xs disabled:opacity-40"
                    >
                      −5 cupos
                    </button>
                  </div>
                </div>

                {/* Menú del día rápido */}
                <div className="mt-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#191919]">
                    <Utensils className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
                    Menú del día
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {place.dailyMenu.map((dish) => (
                      <span
                        key={dish}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EAE5DC] px-2.5 py-1 text-xs font-bold text-[#191919]"
                      >
                        {dish}
                        <button
                          type="button"
                          onClick={() =>
                            updateMenu(
                              place.id,
                              place.dailyMenu.filter((d) => d !== dish),
                            )
                          }
                          aria-label={`Quitar ${dish}`}
                        >
                          <X className="h-3 w-3 hover:text-[#C8102E]" aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={newDish}
                      onChange={(e) => setNewDish(e.target.value)}
                      placeholder="Agregar plato hoy..."
                      className="flex-1 rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newDish.trim()) return
                        updateMenu(place.id, [...place.dailyMenu, newDish.trim()])
                        setNewDish('')
                      }}
                      className="vr-btn-dark rounded-xl px-3 py-2 text-xs"
                    >
                      Añadir
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Agenda multicanal centralizada (WhatsApp, Llamada, Redes, Presencial) */}
            <section className="glass-mirror-paper rounded-3xl p-4 sm:p-5">
              <div className="glass-data-plate rounded-2xl p-5">
                <h2 className="font-display flex items-center gap-2 text-base font-bold text-[#191919]">
                  <MessageSquarePlus className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                  Agenda multicanal (WhatsApp · Llamada · Presencial)
                </h2>
                <p className="mt-1 text-xs text-[#191919]/75">
                  Registra reservas recibidas fuera de la web usando el mismo control de cupos
                  para evitar sobreventa.
                </p>

                <form onSubmit={handleAddExternalBooking} className="mt-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={extName}
                      onChange={(e) => setExtName(e.target.value)}
                      placeholder="Nombre cliente (ej. Don Luis)"
                      className="rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                    />
                    <select
                      value={extChannel}
                      onChange={(e) =>
                        setExtChannel(e.target.value as BookingRequest['channel'])
                      }
                      className="rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Llamada">Llamada</option>
                      <option value="Redes sociales">Redes sociales</option>
                      <option value="Presencial">Presencial</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={extParty}
                      onChange={(e) => setExtParty(Math.max(1, Number(e.target.value) || 1))}
                      className="font-display tabular-nums rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-bold"
                    />
                    <input
                      type="time"
                      value={extTime}
                      onChange={(e) => setExtTime(e.target.value)}
                      className="rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-2.5 py-2 text-xs font-semibold"
                    />
                    <button
                      type="submit"
                      className="vr-btn-dark rounded-xl px-3 py-2 text-xs"
                    >
                      Descontar cupo
                    </button>
                  </div>
                  {extFeedback && (
                    <p className="text-xs font-semibold text-[#191919]">{extFeedback}</p>
                  )}
                </form>

                {/* Vista semanal compacta + concepto integración WhatsApp */}
                <div className="mt-4 border-t border-[#191919]/10 pt-3">
                  <span className="flex items-center gap-1 text-[11px] font-bold uppercase text-[#191919]/75">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Agenda semanal referencial
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {WEEK_DAYS.map((w) => (
                      <div key={w.day} className="rounded-xl bg-[#F7F5F0] px-3 py-2 text-[11px]">
                        <strong className="font-display text-[#191919]">{w.day}:</strong>{' '}
                        <span className="text-[#191919]/75">{w.label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 rounded-xl bg-[#EAE5DC] px-3 py-2 text-[11px] text-[#191919]">
                    <strong>Propuesta futura conceptual:</strong> sincronización directa con
                    WhatsApp Business API para responder cupos sin salir del chat.
                  </p>
                </div>
              </div>
            </section>

            {/* VelayPulse Feed */}
            <section className="glass-mirror-paper rounded-3xl p-4 sm:p-5">
              <div className="glass-data-plate rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display flex items-center gap-2 text-base font-bold text-[#191919]">
                    <Radio className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                    VelayPulse · Registro de cambios
                  </h2>
                </div>
                <ol className="mt-3 space-y-2">
                  {pulseEvents.slice(0, 5).map((evt) => (
                    <li key={evt.id} className="rounded-xl bg-[#F7F5F0] p-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="font-display text-[#191919]">{evt.placeName}</strong>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#191919]/70">
                          <CheckCircle2 className="h-3 w-3 text-[#C8102E]" aria-hidden="true" />
                          {evt.source} · {formatRelativeTime(evt.timestamp)}
                        </span>
                      </div>
                      <p className="mt-1 text-[#191919]/80">{evt.summary}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </div>

          {/* Columna derecha (7 cols): VelayVoice (5 pasos) + Bandeja de solicitudes */}
          <div className="space-y-6 xl:col-span-7">
            <VelayVoiceModule
              place={place}
              onPreviewAsTourist={onPreviewAsTourist}
            />
            <HostBookingInbox
              selectedPlace={place}
              showAllHosts={showAllHostsInbox}
              onToggleScope={setShowAllHostsInbox}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
