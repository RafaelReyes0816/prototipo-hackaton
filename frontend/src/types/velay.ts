export type Zone = 'San Lorenzo' | 'Tomatitas'

export type PlaceCategory =
  | 'Viñedo familiar'
  | 'Bodega artesanal'
  | 'Quinta'
  | 'Comedor rural'

export type OperationalStatus =
  | 'Disponible'
  | 'Pocos cupos'
  | 'Completo'
  | 'Cerrado'
  | 'Pendiente de actualización'

export type BookingStatus =
  | 'Pendiente'
  | 'Confirmada'
  | 'Rechazada'
  | 'Cancelada'
  | 'Completada'
  | 'Vencida'

export type MatchReason =
  | 'Cerca de tu destino'
  | 'Disponible en tu horario'
  | 'Dentro de tu presupuesto'
  | 'Coincide con tus intereses'
  | 'Descubierto por otros viajeros'
  | 'Comunidad emergente'

export type LanguageCode = 'es' | 'en'

export type RouteId =
  | 'home'
  | 'explore'
  | 'top10'
  | 'discover'
  | 'bookings'
  | 'pass'
  | 'host'
  | 'ecosystem'
  | 'profile'

export type NetworkMode = 'online' | 'slow' | 'offline'

export interface PlaceReview {
  id: string
  author: string
  dateLabel: string
  rating: number
  text: string
  verifiedVisit: boolean
  incentivized?: boolean
}

export interface Place {
  id: string
  isDemo: true
  name: string
  hostName: string
  hostStory: string
  communityName: string
  communityStory: string
  culturalIdentity: string
  zone: Zone
  department: string
  country: string
  category: PlaceCategory
  imageUrl: string
  galleryUrls: string[]
  shortDescription: string
  addressHint: string
  directionsNote: string
  services: string[]
  coordinates: {
    lat: number
    lng: number
  }
  /** Coordenadas relativas (0..100) para el mapa topográfico interactivo de San Lorenzo y Tomatitas */
  mapPin: {
    x: number
    y: number
  }
  googleMapsUrl: string
  whatsappPhone: string
  pricePerPersonBs: number
  rating: number
  reviewCount: number
  isRecognizedGateway: boolean
  isEmergingCommunity: boolean
  isTrending: boolean
  isRecentDiscovery: boolean
  isSponsored: boolean
  primaryReason: MatchReason
  openTime: string
  closeTime: string
  scheduleNote: string
  capacityTotal: number
  spotsAvailable: number
  heldSpots: number
  confirmedSpots: number
  isOpen: boolean
  needsUpdate: boolean
  dailyMenu: string[]
  lastUpdatedAt: string
  lastUpdateSource: string
  reviews: PlaceReview[]
}

export interface BookingRequest {
  id: string
  code: string
  isDemo: boolean
  placeId: string
  placeName: string
  zone: Zone
  touristName: string
  touristPhone: string
  partySize: number
  date: string
  timeSlot: string
  notes: string
  channel: 'Web VelayRust' | 'WhatsApp' | 'Llamada' | 'Redes sociales' | 'Presencial'
  status: BookingStatus
  holdMinutes: number
  createdAt: string
  updatedAt: string
}

export interface VelayPulseEvent {
  id: string
  placeId: string
  placeName: string
  timestamp: string
  source: 'VelayHost' | 'VelayVoice' | 'Reserva Turista' | 'Bandeja Anfitrión' | 'VelayDiscover'
  summary: string
}

export interface VelayMatchRecommendation {
  place: Place
  distanceKm: number
  reasons: MatchReason[]
  score: number
}

export interface VoiceFieldExtraction<T> {
  value: T
  rawMatch: string | null
  ambiguous: boolean
  note?: string
}

export interface VelayVoiceExtraction {
  isDemoSimulation: true
  originalText: string
  targetDateLabel: VoiceFieldExtraction<string>
  isOpen: VoiceFieldExtraction<boolean>
  spotsAvailable: VoiceFieldExtraction<number | null>
  openTime: VoiceFieldExtraction<string | null>
  closeTime: VoiceFieldExtraction<string | null>
  dailyMenu: VoiceFieldExtraction<string[]>
  ambiguities: string[]
  confidenceLabel: 'Alta' | 'Media (requiere revisión)' | 'Baja (completar manualmente)'
}

export interface VelayVoiceReviewDraft {
  targetDateLabel: string
  isOpen: boolean
  spotsAvailable: number
  openTime: string
  closeTime: string
  dailyMenu: string[]
  scheduleNote: string
}

export type ContributionStatus =
  | 'Pendiente'
  | 'En revisión'
  | 'Validado'
  | 'Rechazado'
  | 'Requiere corrección'

export type ContributionType =
  | 'Nuevo emprendimiento'
  | 'Fotografía original'
  | 'Reseña útil'
  | 'Ubicación faltante'
  | 'Corrección de información'

export interface DiscoverContribution {
  id: string
  isDemo: boolean
  type: ContributionType
  title: string
  placeName: string
  community: string
  category: PlaceCategory
  author: string
  description: string
  imageUrl: string
  pointsReward: number
  status: ContributionStatus
  aiModerationNote: string
  tags: string[]
  createdAt: string
}

export interface StampItem {
  id: string
  name: string
  subtitle: string
  unlocked: boolean
  unlockedDate?: string
}
