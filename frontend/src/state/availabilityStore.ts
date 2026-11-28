import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import {
  DEMO_BOOKINGS,
  DEMO_CONTRIBUTIONS,
  DEMO_PLACES,
  DEMO_PULSE_EVENTS,
  INITIAL_STAMPS,
} from '../data/demoPlaces'
import type {
  BookingRequest,
  ContributionStatus,
  ContributionType,
  DiscoverContribution,
  LanguageCode,
  NetworkMode,
  OperationalStatus,
  Place,
  PlaceCategory,
  StampItem,
  VelayPulseEvent,
  VelayVoiceReviewDraft,
} from '../types/velay'

const STORAGE_KEY = 'velayrust_mirror_edition_v2'

export interface AvailabilityState {
  places: Place[]
  bookings: BookingRequest[]
  pulseEvents: VelayPulseEvent[]
  contributions: DiscoverContribution[]
  favoriteIds: string[]
  velayPoints: number
  pendingPoints: number
  stamps: StampItem[]
  language: LanguageCode
  networkMode: NetworkMode
  pendingSyncCount: number
  lastBookingCreatedId: string | null
}

export interface CreateBookingInput {
  placeId: string
  touristName: string
  touristPhone: string
  partySize: number
  date: string
  timeSlot: string
  notes: string
  channel?: BookingRequest['channel']
}

export interface CreateBookingResult {
  ok: boolean
  error?: string
  booking?: BookingRequest
}

export interface CreateContributionInput {
  type: ContributionType
  title: string
  placeName: string
  community: string
  category: PlaceCategory
  author: string
  description: string
  imageUrl?: string
}

type Action =
  | { type: 'TOGGLE_OPEN'; placeId: string }
  | { type: 'ADJUST_SPOTS'; placeId: string; delta: number }
  | { type: 'SET_SPOTS'; placeId: string; spots: number }
  | { type: 'UPDATE_MENU'; placeId: string; menu: string[] }
  | { type: 'CONFIRM_STILL_CURRENT'; placeId: string }
  | { type: 'PUBLISH_VOICE_UPDATE'; placeId: string; draft: VelayVoiceReviewDraft }
  | { type: 'CREATE_BOOKING'; booking: BookingRequest }
  | { type: 'CONFIRM_BOOKING'; bookingId: string }
  | { type: 'REJECT_BOOKING'; bookingId: string }
  | { type: 'CANCEL_BOOKING'; bookingId: string }
  | { type: 'COMPLETE_BOOKING'; bookingId: string }
  | { type: 'TOGGLE_FAVORITE'; placeId: string }
  | { type: 'CREATE_CONTRIBUTION'; contribution: DiscoverContribution }
  | { type: 'MODERATE_CONTRIBUTION'; contributionId: string; status: ContributionStatus }
  | { type: 'SET_LANGUAGE'; language: LanguageCode }
  | { type: 'SET_NETWORK_MODE'; mode: NetworkMode }
  | { type: 'SYNC_PENDING' }
  | { type: 'RESET_DEMO' }

export function deriveOperationalStatus(place: Place): OperationalStatus {
  if (!place.isOpen) return 'Cerrado'
  if (place.needsUpdate) return 'Pendiente de actualización'
  if (place.spotsAvailable <= 0) return 'Completo'
  const lowThreshold = Math.max(4, Math.ceil(place.capacityTotal * 0.25))
  if (place.spotsAvailable <= lowThreshold) return 'Pocos cupos'
  return 'Disponible'
}

export function getTravelerLevel(points: number): {
  name: string
  nextThreshold: number | null
  progressPct: number
} {
  if (points >= 1000) return { name: 'Embajador global', nextThreshold: null, progressPct: 100 }
  if (points >= 500)
    return { name: 'Embajador rural', nextThreshold: 1000, progressPct: Math.round(((points - 500) / 500) * 100) }
  if (points >= 250)
    return { name: 'Explorador', nextThreshold: 500, progressPct: Math.round(((points - 250) / 250) * 100) }
  if (points >= 100)
    return { name: 'Descubridor', nextThreshold: 250, progressPct: Math.round(((points - 100) / 150) * 100) }
  return { name: 'Viajero', nextThreshold: 100, progressPct: Math.round((points / 100) * 100) }
}

const POINTS_BY_CONTRIBUTION: Record<ContributionType, number> = {
  'Fotografía original': 10,
  'Reseña útil': 15,
  'Ubicación faltante': 30,
  'Corrección de información': 10,
  'Nuevo emprendimiento': 50,
}

function defaultState(): AvailabilityState {
  return {
    places: DEMO_PLACES,
    bookings: DEMO_BOOKINGS,
    pulseEvents: DEMO_PULSE_EVENTS,
    contributions: DEMO_CONTRIBUTIONS,
    favoriteIds: ['bodega-los-parrales', 'comedor-dona-brigida'],
    velayPoints: 165,
    pendingPoints: 50,
    stamps: INITIAL_STAMPS,
    language: 'es',
    networkMode: 'online',
    pendingSyncCount: 0,
    lastBookingCreatedId: null,
  }
}

function getInitialState(): AvailabilityState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as AvailabilityState
        if (Array.isArray(parsed.places) && parsed.places.length > 0 && parsed.places[0].imageUrl) {
          return parsed
        }
      }
    } catch {
      // Fallback limpio
    }
  }
  return defaultState()
}

function createPulse(
  placeName: string,
  placeId: string,
  source: VelayPulseEvent['source'],
  summary: string,
): VelayPulseEvent {
  return {
    id: `pulse-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    placeId,
    placeName,
    timestamp: new Date().toISOString(),
    source,
    summary,
  }
}

function availabilityReducer(
  state: AvailabilityState,
  action: Action,
): AvailabilityState {
  const nowIso = new Date().toISOString()
  const addSyncIfOffline = state.networkMode === 'offline' ? 1 : 0

  switch (action.type) {
    case 'TOGGLE_OPEN': {
      const target = state.places.find((p) => p.id === action.placeId)
      if (!target) return state
      const nextIsOpen = !target.isOpen
      const places = state.places.map((p) =>
        p.id === action.placeId
          ? {
              ...p,
              isOpen: nextIsOpen,
              needsUpdate: false,
              lastUpdatedAt: nowIso,
              lastUpdateSource:
                state.networkMode === 'offline'
                  ? 'VelayHost (pendiente de sincronización)'
                  : 'VelayHost (cambio manual 1 toque)',
            }
          : p,
      )
      return {
        ...state,
        places,
        pendingSyncCount: state.pendingSyncCount + addSyncIfOffline,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            'VelayHost',
            nextIsOpen
              ? `Reabrió atención (${target.spotsAvailable}/${target.capacityTotal} cupos).`
              : 'Cambió estado a CERRADO para evitar traslados sin atención.',
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'ADJUST_SPOTS': {
      const target = state.places.find((p) => p.id === action.placeId)
      if (!target) return state
      const maxAvailable = Math.max(0, target.capacityTotal - target.heldSpots)
      const nextSpots = Math.max(0, Math.min(maxAvailable, target.spotsAvailable + action.delta))
      if (nextSpots === target.spotsAvailable && !target.needsUpdate) return state

      const places = state.places.map((p) =>
        p.id === action.placeId
          ? {
              ...p,
              spotsAvailable: nextSpots,
              needsUpdate: false,
              lastUpdatedAt: nowIso,
              lastUpdateSource:
                state.networkMode === 'offline'
                  ? 'VelayHost (pendiente de sincronización)'
                  : 'VelayHost (contador táctil)',
            }
          : p,
      )

      return {
        ...state,
        places,
        pendingSyncCount: state.pendingSyncCount + addSyncIfOffline,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            'VelayHost',
            `Actualizó disponibilidad a ${nextSpots}/${target.capacityTotal} cupos.`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'SET_SPOTS': {
      const target = state.places.find((p) => p.id === action.placeId)
      if (!target) return state
      const nextSpots = Math.max(0, Math.min(target.capacityTotal, action.spots))
      const places = state.places.map((p) =>
        p.id === action.placeId
          ? {
              ...p,
              spotsAvailable: nextSpots,
              needsUpdate: false,
              lastUpdatedAt: nowIso,
              lastUpdateSource: 'VelayHost (ajuste directo)',
            }
          : p,
      )
      return { ...state, places }
    }

    case 'UPDATE_MENU': {
      const target = state.places.find((p) => p.id === action.placeId)
      if (!target) return state
      const cleanMenu = action.menu.map((item) => item.trim()).filter(Boolean)
      const places = state.places.map((p) =>
        p.id === action.placeId
          ? {
              ...p,
              dailyMenu: cleanMenu.length > 0 ? cleanMenu : ['Consultar menú del día'],
              needsUpdate: false,
              lastUpdatedAt: nowIso,
              lastUpdateSource: 'VelayHost (menú del día)',
            }
          : p,
      )
      return {
        ...state,
        places,
        pendingSyncCount: state.pendingSyncCount + addSyncIfOffline,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            'VelayHost',
            `Actualizó menú del día (${cleanMenu.length} opciones visibles).`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'CONFIRM_STILL_CURRENT': {
      const target = state.places.find((p) => p.id === action.placeId)
      if (!target) return state
      const places = state.places.map((p) =>
        p.id === action.placeId
          ? {
              ...p,
              needsUpdate: false,
              lastUpdatedAt: nowIso,
              lastUpdateSource: 'VelayHost (vigencia confirmada hoy)',
            }
          : p,
      )
      return {
        ...state,
        places,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            'VelayHost',
            `Confirmó vigencia de cupos (${target.spotsAvailable}/${target.capacityTotal}).`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'PUBLISH_VOICE_UPDATE': {
      const target = state.places.find((p) => p.id === action.placeId)
      if (!target) return state
      const nextCapacity = Math.max(target.capacityTotal, action.draft.spotsAvailable)
      const nextSpots = action.draft.isOpen
        ? Math.max(0, Math.min(nextCapacity, action.draft.spotsAvailable))
        : 0

      const places = state.places.map((p) =>
        p.id === action.placeId
          ? {
              ...p,
              isOpen: action.draft.isOpen,
              needsUpdate: false,
              capacityTotal: nextCapacity,
              spotsAvailable: nextSpots,
              openTime: action.draft.openTime || p.openTime,
              closeTime: action.draft.closeTime || p.closeTime,
              scheduleNote:
                action.draft.scheduleNote ||
                `${action.draft.targetDateLabel}: ${action.draft.openTime}–${action.draft.closeTime}`,
              dailyMenu:
                action.draft.dailyMenu.length > 0 ? action.draft.dailyMenu : p.dailyMenu,
              lastUpdatedAt: nowIso,
              lastUpdateSource:
                state.networkMode === 'offline'
                  ? 'VelayVoice (en cola offline)'
                  : 'VelayVoice · Publicado tras confirmación humana',
            }
          : p,
      )

      return {
        ...state,
        places,
        pendingSyncCount: state.pendingSyncCount + addSyncIfOffline,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            'VelayVoice',
            action.draft.isOpen
              ? `Publicó vía VelayVoice (${action.draft.targetDateLabel}): ${nextSpots} cupos · ${action.draft.openTime}–${action.draft.closeTime} · ${action.draft.dailyMenu.join(', ')}.`
              : `Publicó vía VelayVoice (${action.draft.targetDateLabel}): CERRADO (0 cupos).`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'CREATE_BOOKING': {
      const { booking } = action
      const target = state.places.find((p) => p.id === booking.placeId)
      if (!target || !target.isOpen || target.spotsAvailable < booking.partySize) return state

      const isDirectConfirmed = booking.status === 'Confirmada'
      const places = state.places.map((p) =>
        p.id === booking.placeId
          ? {
              ...p,
              spotsAvailable: Math.max(0, p.spotsAvailable - booking.partySize),
              heldSpots: isDirectConfirmed ? p.heldSpots : p.heldSpots + booking.partySize,
              confirmedSpots: isDirectConfirmed
                ? p.confirmedSpots + booking.partySize
                : p.confirmedSpots,
              lastUpdatedAt: nowIso,
            }
          : p,
      )

      return {
        ...state,
        places,
        bookings: [booking, ...state.bookings],
        lastBookingCreatedId: booking.id,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            isDirectConfirmed ? 'VelayHost' : 'Reserva Turista',
            isDirectConfirmed
              ? `Registro multicanal (${booking.channel}) ${booking.code}: ${booking.partySize} cupos confirmados para ${booking.touristName}.`
              : `Solicitud ${booking.code} (${booking.touristName}, ${booking.partySize} pers., ${booking.timeSlot}) en PENDIENTE · ${booking.partySize} cupos retenidos.`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'CONFIRM_BOOKING': {
      const booking = state.bookings.find((b) => b.id === action.bookingId)
      if (!booking || booking.status !== 'Pendiente') return state
      const target = state.places.find((p) => p.id === booking.placeId)
      if (!target) return state

      const bookings = state.bookings.map((b) =>
        b.id === action.bookingId
          ? { ...b, status: 'Confirmada' as const, updatedAt: nowIso }
          : b,
      )
      const places = state.places.map((p) =>
        p.id === booking.placeId
          ? {
              ...p,
              heldSpots: Math.max(0, p.heldSpots - booking.partySize),
              confirmedSpots: p.confirmedSpots + booking.partySize,
              needsUpdate: false,
              lastUpdatedAt: nowIso,
              lastUpdateSource: 'VelayHost (reserva confirmada)',
            }
          : p,
      )

      return {
        ...state,
        places,
        bookings,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            'Bandeja Anfitrión',
            `Confirmó reserva ${booking.code} (${booking.touristName}, ${booking.partySize} pers.). Cupos consolidados.`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'REJECT_BOOKING':
    case 'CANCEL_BOOKING': {
      const booking = state.bookings.find((b) => b.id === action.bookingId)
      if (!booking || (booking.status !== 'Pendiente' && booking.status !== 'Confirmada')) {
        return state
      }
      const target = state.places.find((p) => p.id === booking.placeId)
      if (!target) return state

      const nextStatus =
        action.type === 'REJECT_BOOKING' ? ('Rechazada' as const) : ('Cancelada' as const)
      const wasPending = booking.status === 'Pendiente'

      const bookings = state.bookings.map((b) =>
        b.id === action.bookingId ? { ...b, status: nextStatus, updatedAt: nowIso } : b,
      )
      const places = state.places.map((p) =>
        p.id === booking.placeId
          ? {
              ...p,
              spotsAvailable: Math.min(p.capacityTotal, p.spotsAvailable + booking.partySize),
              heldSpots: wasPending ? Math.max(0, p.heldSpots - booking.partySize) : p.heldSpots,
              confirmedSpots: !wasPending
                ? Math.max(0, p.confirmedSpots - booking.partySize)
                : p.confirmedSpots,
              lastUpdatedAt: nowIso,
              lastUpdateSource: 'VelayHost (cupos liberados)',
            }
          : p,
      )

      return {
        ...state,
        places,
        bookings,
        pulseEvents: [
          createPulse(
            target.name,
            target.id,
            action.type === 'REJECT_BOOKING' ? 'Bandeja Anfitrión' : 'Reserva Turista',
            `${nextStatus} solicitud ${booking.code}. Se liberaron ${booking.partySize} cupos.`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'COMPLETE_BOOKING': {
      const booking = state.bookings.find((b) => b.id === action.bookingId)
      if (!booking || booking.status !== 'Confirmada') return state
      const target = state.places.find((p) => p.id === booking.placeId)
      const bonus = target?.isEmergingCommunity ? 50 : 20 // +20 visita verificada (+30 si comunidad emergente)

      const bookings = state.bookings.map((b) =>
        b.id === action.bookingId
          ? { ...b, status: 'Completada' as const, updatedAt: nowIso }
          : b,
      )
      const stamps = state.stamps.map((st) =>
        st.id === 'st-comunidad' && target?.isEmergingCommunity
          ? { ...st, unlocked: true, unlockedDate: 'Hoy (Demo)' }
          : st,
      )

      return {
        ...state,
        bookings,
        velayPoints: state.velayPoints + bonus,
        stamps,
        pulseEvents: [
          createPulse(
            booking.placeName,
            booking.placeId,
            'Reserva Turista',
            `Visita ${booking.code} completada · +${bonus} VelayPoints acreditados (demostrativo).`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'TOGGLE_FAVORITE': {
      const exists = state.favoriteIds.includes(action.placeId)
      return {
        ...state,
        favoriteIds: exists
          ? state.favoriteIds.filter((id) => id !== action.placeId)
          : [...state.favoriteIds, action.placeId],
      }
    }

    case 'CREATE_CONTRIBUTION': {
      return {
        ...state,
        contributions: [action.contribution, ...state.contributions],
        pendingPoints: state.pendingPoints + action.contribution.pointsReward,
        pulseEvents: [
          createPulse(
            action.contribution.placeName,
            action.contribution.id,
            'VelayDiscover',
            `Nuevo aporte "${action.contribution.title}" en estado ${action.contribution.status} (+${action.contribution.pointsReward} pts pendientes de validación).`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'MODERATE_CONTRIBUTION': {
      const item = state.contributions.find((c) => c.id === action.contributionId)
      if (!item || item.status === 'Validado') return state

      const wasPendingLike =
        item.status === 'Pendiente' ||
        item.status === 'En revisión' ||
        item.status === 'Requiere corrección'
      const becomingValid = action.status === 'Validado'
      const becomingRejected = action.status === 'Rechazado'

      const contributions = state.contributions.map((c) =>
        c.id === action.contributionId ? { ...c, status: action.status } : c,
      )

      const stamps = becomingValid
        ? state.stamps.map((s) =>
            s.id === 'st-comunidad' || s.id === 'st-embajador'
              ? { ...s, unlocked: true, unlockedDate: 'Hoy (Demo)' }
              : s,
          )
        : state.stamps

      return {
        ...state,
        contributions,
        velayPoints: becomingValid ? state.velayPoints + item.pointsReward : state.velayPoints,
        pendingPoints:
          wasPendingLike && (becomingValid || becomingRejected)
            ? Math.max(0, state.pendingPoints - item.pointsReward)
            : state.pendingPoints,
        stamps,
        pulseEvents: [
          createPulse(
            item.placeName,
            item.id,
            'VelayDiscover',
            `Moderación: "${item.title}" marcado como ${action.status}${becomingValid ? ` (+${item.pointsReward} VelayPoints acreditados).` : '.'}`,
          ),
          ...state.pulseEvents,
        ].slice(0, 30),
      }
    }

    case 'SET_LANGUAGE':
      return { ...state, language: action.language }

    case 'SET_NETWORK_MODE':
      return {
        ...state,
        networkMode: action.mode,
        pendingSyncCount: action.mode === 'online' ? 0 : state.pendingSyncCount,
      }

    case 'SYNC_PENDING':
      return {
        ...state,
        networkMode: 'online',
        pendingSyncCount: 0,
      }

    case 'RESET_DEMO': {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(STORAGE_KEY)
      }
      return defaultState()
    }

    default:
      return state
  }
}

export interface AvailabilityContextValue extends AvailabilityState {
  toggleOpen: (placeId: string) => void
  adjustSpots: (placeId: string, delta: number) => void
  setSpots: (placeId: string, spots: number) => void
  updateMenu: (placeId: string, menu: string[]) => void
  confirmStillCurrent: (placeId: string) => void
  publishVoiceUpdate: (placeId: string, draft: VelayVoiceReviewDraft) => void
  createBooking: (
    input: CreateBookingInput,
    options?: { directHostRegister?: boolean },
  ) => CreateBookingResult
  confirmBooking: (bookingId: string) => void
  rejectBooking: (bookingId: string) => void
  cancelBooking: (bookingId: string) => void
  completeBooking: (bookingId: string) => void
  toggleFavorite: (placeId: string) => void
  submitContribution: (input: CreateContributionInput) => DiscoverContribution
  moderateContribution: (id: string, status: ContributionStatus) => void
  setLanguage: (lang: LanguageCode) => void
  setNetworkMode: (mode: NetworkMode) => void
  syncPending: () => void
  resetDemo: () => void
}

const AvailabilityContext = createContext<AvailabilityContextValue | null>(null)

export function AvailabilityProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(availabilityReducer, undefined, getInitialState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignorar cuota local
    }
  }, [state])

  const value = useMemo<AvailabilityContextValue>(() => {
    const createBooking = (
      input: CreateBookingInput,
      options?: { directHostRegister?: boolean },
    ): CreateBookingResult => {
      const place = state.places.find((p) => p.id === input.placeId)
      if (!place) return { ok: false, error: 'Establecimiento no encontrado.' }
      if (!place.isOpen) {
        return {
          ok: false,
          error: 'Este anfitrión está cerrado hoy. Explora las alternativas de VelayMatch.',
        }
      }
      if (input.partySize < 1) {
        return { ok: false, error: 'Debes indicar al menos 1 persona.' }
      }
      if (input.partySize > place.spotsAvailable) {
        return {
          ok: false,
          error: `Solo quedan ${place.spotsAvailable} cupos disponibles en ${place.name}.`,
        }
      }
      if (!input.touristName.trim()) {
        return { ok: false, error: 'Ingresa el nombre del visitante.' }
      }

      const nowIso = new Date().toISOString()
      const codeNumber = 300 + state.bookings.length + 1
      const booking: BookingRequest = {
        id: `bk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        code: `VR-${codeNumber}`,
        isDemo: true,
        placeId: place.id,
        placeName: place.name,
        zone: place.zone,
        touristName: input.touristName.trim(),
        touristPhone: input.touristPhone.trim() || '+591 70000000',
        partySize: input.partySize,
        date: input.date,
        timeSlot: input.timeSlot,
        notes: input.notes.trim(),
        channel: input.channel ?? 'Web VelayRust',
        status: options?.directHostRegister ? 'Confirmada' : 'Pendiente',
        holdMinutes: 30,
        createdAt: nowIso,
        updatedAt: nowIso,
      }

      dispatch({ type: 'CREATE_BOOKING', booking })
      return { ok: true, booking }
    }

    const submitContribution = (input: CreateContributionInput): DiscoverContribution => {
      const pointsReward = POINTS_BY_CONTRIBUTION[input.type] ?? 15
      const contribution: DiscoverContribution = {
        id: `disc-${Date.now()}`,
        isDemo: true,
        type: input.type,
        title: input.title.trim(),
        placeName: input.placeName.trim(),
        community: input.community.trim(),
        category: input.category,
        author: input.author.trim() || 'Viajero Demo',
        description: input.description.trim(),
        imageUrl: input.imageUrl || '/images/comunidad-emergente.jpg',
        pointsReward,
        status: 'Pendiente',
        aiModerationNote:
          'Simulación IA: aporte clasificado sin duplicados aparentes. Pendiente de moderación humana; no modifica cupos ni horarios del anfitrión.',
        tags: [input.category, 'Aporte colaborativo'],
        createdAt: new Date().toISOString(),
      }
      dispatch({ type: 'CREATE_CONTRIBUTION', contribution })
      return contribution
    }

    return {
      ...state,
      toggleOpen: (placeId) => dispatch({ type: 'TOGGLE_OPEN', placeId }),
      adjustSpots: (placeId, delta) => dispatch({ type: 'ADJUST_SPOTS', placeId, delta }),
      setSpots: (placeId, spots) => dispatch({ type: 'SET_SPOTS', placeId, spots }),
      updateMenu: (placeId, menu) => dispatch({ type: 'UPDATE_MENU', placeId, menu }),
      confirmStillCurrent: (placeId) => dispatch({ type: 'CONFIRM_STILL_CURRENT', placeId }),
      publishVoiceUpdate: (placeId, draft) =>
        dispatch({ type: 'PUBLISH_VOICE_UPDATE', placeId, draft }),
      createBooking,
      confirmBooking: (bookingId) => dispatch({ type: 'CONFIRM_BOOKING', bookingId }),
      rejectBooking: (bookingId) => dispatch({ type: 'REJECT_BOOKING', bookingId }),
      cancelBooking: (bookingId) => dispatch({ type: 'CANCEL_BOOKING', bookingId }),
      completeBooking: (bookingId) => dispatch({ type: 'COMPLETE_BOOKING', bookingId }),
      toggleFavorite: (placeId) => dispatch({ type: 'TOGGLE_FAVORITE', placeId }),
      submitContribution,
      moderateContribution: (contributionId, status) =>
        dispatch({ type: 'MODERATE_CONTRIBUTION', contributionId, status }),
      setLanguage: (language) => dispatch({ type: 'SET_LANGUAGE', language }),
      setNetworkMode: (mode) => dispatch({ type: 'SET_NETWORK_MODE', mode }),
      syncPending: () => dispatch({ type: 'SYNC_PENDING' }),
      resetDemo: () => dispatch({ type: 'RESET_DEMO' }),
    }
  }, [state])

  return React.createElement(AvailabilityContext.Provider, { value }, children)
}

export function useAvailability(): AvailabilityContextValue {
  const ctx = useContext(AvailabilityContext)
  if (!ctx) {
    throw new Error('useAvailability debe usarse dentro de AvailabilityProvider')
  }
  return ctx
}
