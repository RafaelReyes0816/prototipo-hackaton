import { Check, Clock, MessageCircle, Users, X } from 'lucide-react'
import { useAvailability } from '../state/availabilityStore'
import type { Place } from '../types/velay'
import {
  buildHostReplyWhatsAppUrl,
  formatRelativeTime,
} from '../utils/velayVoiceParser'
import { BookingStatusBadge } from './StatusBadge'

interface HostBookingInboxProps {
  selectedPlace: Place
  showAllHosts: boolean
  onToggleScope: (all: boolean) => void
}

export function HostBookingInbox({
  selectedPlace,
  showAllHosts,
  onToggleScope,
}: HostBookingInboxProps) {
  const { places, bookings, confirmBooking, rejectBooking } = useAvailability()

  const visibleBookings = showAllHosts
    ? bookings
    : bookings.filter((b) => b.placeId === selectedPlace.id)

  const pending = visibleBookings.filter((b) => b.status === 'Pendiente')
  const resolved = visibleBookings.filter((b) => b.status !== 'Pendiente')

  return (
    <section
      aria-label="Bandeja de solicitudes de reserva"
      className="glass-mirror-paper rounded-3xl p-4 sm:p-5"
    >
      <div className="glass-data-plate rounded-2xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#191919]/10 pb-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#191919]">
            Bandeja de solicitudes de reserva
          </h2>
          <p className="mt-0.5 text-xs text-[#191919]/75">
            Confirma o rechaza con 1 toque. Al rechazar, los cupos retenidos se liberan
            automáticamente para otros visitantes.
          </p>
        </div>

        <div className="flex rounded-xl border border-[#191919]/15 bg-[#F7F5F0] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onToggleScope(false)}
            className={`rounded-lg px-3 py-1.5 ${
              !showAllHosts
                ? 'bg-[#191919] text-[#FFFFFF]'
                : 'text-[#191919] hover:bg-[#EAE5DC]'
            }`}
          >
            Solo {selectedPlace.name.split(' ')[0]}
          </button>
          <button
            type="button"
            onClick={() => onToggleScope(true)}
            className={`rounded-lg px-3 py-1.5 ${
              showAllHosts
                ? 'bg-[#191919] text-[#FFFFFF]'
                : 'text-[#191919] hover:bg-[#EAE5DC]'
            }`}
          >
            Todas ({bookings.filter((b) => b.status === 'Pendiente').length} pend.)
          </button>
        </div>
      </div>

      {/* Solicitudes Pendientes */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#C8102E]">
            Pendientes de respuesta ({pending.length})
          </h3>
        </div>

        {pending.length === 0 ? (
          <div className="rounded-xl bg-[#F7F5F0] p-4 text-xs text-[#191919]/75">
            No hay solicitudes pendientes en esta vista. Cuando un turista solicite cupo,
            aparecerá aquí al instante.
          </div>
        ) : (
          pending.map((bk) => {
            const place = places.find((p) => p.id === bk.placeId)
            return (
              <div
                key={bk.id}
                className="rounded-2xl border-2 border-[#C8102E] bg-[#F7F5F0] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-[#191919]">
                        {bk.code} · {bk.placeName}
                      </span>
                      <span className="rounded-md bg-[#EAE5DC] px-2 py-0.5 text-[10px] font-bold uppercase text-[#191919]">
                        Canal: {bk.channel}
                      </span>
                    </div>
                    <h4 className="font-display mt-1 text-base font-bold text-[#191919]">
                      {bk.touristName}
                    </h4>
                  </div>
                  <BookingStatusBadge status={bk.status} />
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#191919]">
                  <span className="inline-flex items-center gap-1 font-display tabular-nums font-bold">
                    <Users className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
                    {bk.partySize} {bk.partySize === 1 ? 'cupo retenido' : 'cupos retenidos'}
                  </span>
                  <span>
                    {bk.date} · <strong>{bk.timeSlot}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#191919]/70">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatRelativeTime(bk.createdAt)}
                  </span>
                </div>

                {bk.notes && (
                  <p className="mt-2 rounded-lg bg-[#FFFFFF] px-3 py-2 text-xs text-[#191919]/85">
                    Nota: {bk.notes}
                  </p>
                )}

                {place && (
                  <p className="mt-2 text-[11px] text-[#191919]/75">
                    Disponibilidad actual en {place.name}:{' '}
                    <strong className="font-display tabular-nums text-[#191919]">
                      {place.spotsAvailable}/{place.capacityTotal}
                    </strong>{' '}
                    (si rechazas, volverá a{' '}
                    <strong className="font-display tabular-nums text-[#191919]">
                      {Math.min(place.capacityTotal, place.spotsAvailable + bk.partySize)}
                    </strong>
                    ).
                  </p>
                )}

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => confirmBooking(bk.id)}
                    className="vr-btn-dark inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Confirmar reserva
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectBooking(bk.id)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border-2 border-[#C8102E] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#C8102E] hover:bg-[#C8102E] hover:text-[#FFFFFF]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Rechazar y liberar {bk.partySize} cupos
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Historial de confirmadas / rechazadas */}
      {resolved.length > 0 && (
        <div className="mt-6 space-y-2.5 border-t border-[#191919]/10 pt-4">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#191919]/70">
            Resueltas ({resolved.length})
          </h3>
          {resolved.map((bk) => {
            const place = places.find((p) => p.id === bk.placeId)
            return (
              <div
                key={bk.id}
                className="flex flex-col justify-between gap-2 rounded-xl bg-[#F7F5F0] p-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xs font-bold text-[#191919]">
                      {bk.code} · {bk.touristName} ({bk.partySize} pers.)
                    </span>
                    <BookingStatusBadge status={bk.status} />
                  </div>
                  <p className="mt-1 text-xs text-[#191919]/75">
                    {bk.placeName} · {bk.date} {bk.timeSlot} · Actualizado{' '}
                    {formatRelativeTime(bk.updatedAt)}
                  </p>
                </div>
                {place && (
                  <a
                    href={buildHostReplyWhatsAppUrl(place, bk)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vr-btn-secondary inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Avisar por WhatsApp
                  </a>
                )}
              </div>
            )
          })}
          </div>
        )}
      </div>
    </section>
  )
}
