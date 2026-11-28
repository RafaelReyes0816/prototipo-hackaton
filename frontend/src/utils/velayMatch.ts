import type { MatchReason, Place, VelayMatchRecommendation } from '../types/velay'

export function calculateDistanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const lat1 = (a.lat * Math.PI) / 180
  const lat2 = (b.lat * Math.PI) / 180

  const sinLat = Math.sin(dLat / 2)
  const sinLng = Math.sin(dLng / 2)
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
  return Math.round(R * c * 10) / 10
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

function schedulesOverlap(a: Place, b: Place): boolean {
  const startA = toMinutes(a.openTime)
  const endA = toMinutes(a.closeTime)
  const startB = toMinutes(b.openTime)
  const endB = toMinutes(b.closeTime)
  return Math.max(startA, startB) < Math.min(endA, endB)
}

/**
 * VelayMatch — Motor determinístico transparente:
 * Nunca recomienda como disponibles lugares cerrados, sin cupo o con información desactualizada.
 * Nunca inventa porcentajes falsos de coincidencia; muestra motivos verificables.
 */
export function getVelayMatchAlternatives(
  target: Place,
  allPlaces: Place[],
  partySize: number,
  maxBudgetBs?: number,
): VelayMatchRecommendation[] {
  const budgetCap = maxBudgetBs ?? target.pricePerPersonBs + 10

  const candidates = allPlaces.filter(
    (p) =>
      p.id !== target.id &&
      p.isOpen &&
      !p.needsUpdate &&
      p.spotsAvailable >= Math.max(1, partySize),
  )

  const scored: VelayMatchRecommendation[] = candidates.map((candidate) => {
    const distanceKm = calculateDistanceKm(target.coordinates, candidate.coordinates)
    const reasons: MatchReason[] = []
    let score = 0

    if (distanceKm <= 3.5 || candidate.zone === target.zone) {
      reasons.push('Cerca de tu destino')
      score += distanceKm <= 1.8 ? 42 : 30
    }

    if (schedulesOverlap(target, candidate)) {
      reasons.push('Disponible en tu horario')
      score += 24
    }

    if (candidate.pricePerPersonBs <= budgetCap) {
      reasons.push('Dentro de tu presupuesto')
      score += 20
    }

    if (candidate.isEmergingCommunity) {
      reasons.push('Comunidad emergente')
      score += 22
    }

    if (candidate.category === target.category) {
      reasons.push('Coincide con tus intereses')
      score += 12
    } else if (candidate.isRecentDiscovery) {
      reasons.push('Descubierto por otros viajeros')
      score += 10
    }

    score -= Math.min(distanceKm * 2, 16)

    return {
      place: candidate,
      distanceKm,
      reasons: reasons.slice(0, 4),
      score,
    }
  })

  return scored.sort((a, b) => b.score - a.score).slice(0, 3)
}
