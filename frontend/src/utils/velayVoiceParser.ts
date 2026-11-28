import type { BookingRequest, Place, VelayVoiceExtraction } from '../types/velay'

export interface VoiceDemoPreset {
  id: string
  label: string
  transcript: string
}

export const VELAY_VOICE_PRESETS: VoiceDemoPreset[] = [
  {
    id: 'preset-main',
    label: 'Ejemplo base (cupos + horario + menú)',
    transcript:
      'Mañana puedo recibir a veinte personas desde las doce hasta las tres. Tendremos chancho a la cruz y sopa de maní',
  },
  {
    id: 'preset-rain',
    label: 'Cierre por clima / lluvia',
    transcript:
      'Hoy llovió fuerte en el camino y cerramos temprano, cero cupos hasta mañana',
  },
  {
    id: 'preset-ambiguous',
    label: 'Mensaje incompleto (detecta ambigüedad)',
    transcript:
      'Para hoy tenemos saice tarijeño y chicha de uva, podemos recibir unas doce personas desde el mediodía',
  },
]

const SPANISH_NUMBER_WORDS: Record<string, number> = {
  cero: 0,
  un: 1,
  una: 1,
  uno: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6,
  siete: 7,
  ocho: 8,
  nueve: 9,
  diez: 10,
  once: 11,
  doce: 12,
  trece: 13,
  catorce: 14,
  quince: 15,
  dieciseis: 16,
  dieciséis: 16,
  diecisiete: 17,
  dieciocho: 18,
  diecinueve: 19,
  veinte: 20,
  veintidos: 22,
  veintidós: 22,
  veinticuatro: 24,
  veinticinco: 25,
  treinta: 30,
  treintaycinco: 35,
  cuarenta: 40,
  cincuenta: 50,
}

const KNOWN_TARIJA_DISHES: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /chancho a la cruz/i, label: 'Chancho a la cruz' },
  { pattern: /sopa de man[ií]/i, label: 'Sopa de maní' },
  { pattern: /saice(?:\s+tarije[ñn]o)?/i, label: 'Saice tarijeño' },
  { pattern: /picante de gallina(?:\s+criolla)?/i, label: 'Picante de gallina criolla' },
  { pattern: /chicha de uva(?:\s+artesanal)?/i, label: 'Chicha de uva artesanal' },
  { pattern: /vino patero(?:\s+dulce)?/i, label: 'Vino patero' },
  { pattern: /singani(?:\s+artesanal)?/i, label: 'Degustación de singani artesanal' },
  { pattern: /empanadas?\s+blanqueadas?/i, label: 'Empanadas blanqueadas' },
  { pattern: /humintas?(?:\s+a la piedra|\s+al horno)?/i, label: 'Humintas caseras' },
  { pattern: /cangrejitos?(?:\s+de tomatitas)?/i, label: 'Cangrejitos de Tomatitas' },
  { pattern: /misquinchos?(?:\s+fritos)?/i, label: 'Misquinchos fritos' },
  { pattern: /arvejada(?:\s+tarije[ñn]a)?/i, label: 'Arvejada tarijeña' },
  { pattern: /fresco de pel[oó]n/i, label: 'Fresco de pelón' },
  { pattern: /quesos?\s+de\s+cabra/i, label: 'Tabla de quesos de cabra' },
  { pattern: /chancao(?:\s+de\s+pollo)?/i, label: 'Chancao de pollo' },
]

function parseNumberToken(token: string): number | null {
  const clean = token.trim().toLowerCase()
  if (/^\d+$/.test(clean)) return Number(clean)
  if (clean in SPANISH_NUMBER_WORDS) return SPANISH_NUMBER_WORDS[clean]
  return null
}

function formatHour(hour: number, minute = 0): string {
  const hh = String(hour).padStart(2, '0')
  const mm = String(minute).padStart(2, '0')
  return `${hh}:${mm}`
}

/**
 * Parser estructurado local de demostración para VelayVoice.
 * NO llama a un LLM en producción: demuestra de forma transparente la extracción de
 * entidades rurales y la detección explícita de ambigüedades antes de la revisión humana.
 */
export function parseVelayVoiceTranscript(
  originalText: string,
  currentPlace: Place,
): VelayVoiceExtraction {
  const text = originalText.trim()
  const lower = text.toLowerCase()
  const ambiguities: string[] = []

  // 1. Fecha objetivo
  let dateLabel = 'Hoy'
  let dateRaw: string | null = null
  let dateAmbiguous = false
  if (/\bma[ñn]ana\b/i.test(lower)) {
    dateLabel = 'Mañana'
    dateRaw = 'mañana'
  } else if (/\bhoy\b/i.test(lower)) {
    dateLabel = 'Hoy'
    dateRaw = 'hoy'
  } else if (/\bs[áa]bado\b/i.test(lower)) {
    dateLabel = 'Sábado'
    dateRaw = 'sábado'
  } else if (/\bdomingo\b/i.test(lower)) {
    dateLabel = 'Domingo'
    dateRaw = 'domingo'
  } else {
    dateAmbiguous = true
    ambiguities.push('No indicaste fecha exacta; se asumió "Hoy". Confírmalo antes de publicar.')
  }

  // 2. Estado operativo (abierto / cerrado)
  const closedMatch = lower.match(/\b(cerramos|cerrado|no abrimos|no atenderemos|llovi[óo]\s+fuerte|sin atenci[óo]n)\b/i)
  const isOpenValue = !closedMatch

  // 3. Cupos disponibles
  let spotsValue: number | null = isOpenValue ? null : 0
  let spotsRaw: string | null = closedMatch ? closedMatch[0] : null
  let spotsAmbiguous = false
  let spotsNote: string | undefined

  const spotsRegex =
    /(?:recibir(?:\s+a)?|tengo|tenemos|quedan|disponibles?|hay|para|unas?|unos?)\s+(\d+|cero|un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|diecis[eé]is|diecisiete|dieciocho|diecinueve|veinte|veintid[oó]s|veinticuatro|veinticinco|treinta|cuarenta|cincuenta)\s+(?:personas?|cupos?|lugares?|visitantes?|comensales?)/i
  const spotsAltRegex =
    /(\d+|cero|veinte|quince|doce|diez|treinta|ocho|seis|cinco|veinticinco)\s+(?:personas?|cupos?|lugares?)/i

  const sMatch = lower.match(spotsRegex) || lower.match(spotsAltRegex)
  if (sMatch && isOpenValue) {
    const parsed = parseNumberToken(sMatch[1])
    if (parsed !== null) {
      spotsValue = parsed
      spotsRaw = sMatch[0]
      if (/unas?|unos?/i.test(sMatch[0])) {
        spotsAmbiguous = true
        spotsNote = 'Cantidad aproximada ("unas/unos"). Ajusta el número exacto.'
        ambiguities.push(`Se detectó una cantidad aproximada ("${sMatch[0]}"). Confirma el cupo exacto.`)
      }
      if (parsed > currentPlace.capacityTotal) {
        spotsAmbiguous = true
        spotsNote = `Supera la capacidad actual (${currentPlace.capacityTotal}). Si publicas, se ajustará al tope o revisa el número.`
        ambiguities.push(
          `Indicaste ${parsed} cupos, pero la capacidad configurada de ${currentPlace.name} es ${currentPlace.capacityTotal}.`,
        )
      }
    }
  } else if (isOpenValue) {
    spotsAmbiguous = true
    spotsNote = `No se mencionó cantidad de cupos; se mantiene referencia actual (${currentPlace.spotsAvailable}).`
    ambiguities.push('No se detectó un número de cupos en el mensaje. Revísalo en el paso 3.')
  }

  // 4. Horario (desde ... hasta ...)
  let openTime: string | null = null
  let closeTime: string | null = null
  let openRaw: string | null = null
  let closeRaw: string | null = null
  let openAmbiguous = false
  let closeAmbiguous = false
  let closeNote: string | undefined

  const rangeRegex =
    /(?:desde|de)\s+(?:las?\s+)?(\d{1,2}(?::\d{2})?|mediod[ií]a|doce|once|diez|nueve|ocho|una|dos|tres|cuatro|cinco|seis)\s+(?:hasta|a)\s+(?:las?\s+)?(\d{1,2}(?::\d{2})?|doce|una|dos|tres|cuatro|cinco|seis|siete|ocho)/i
  const rangeMatch = lower.match(rangeRegex)

  const parseHourToken = (rawToken: string, isEnd: boolean, startHourRef?: number) => {
    const clean = rawToken.trim().toLowerCase()
    if (/mediod[ií]a/.test(clean)) return { hour: 12, min: 0, assumedPm: false }
    if (clean.includes(':')) {
      const [h, m] = clean.split(':').map(Number)
      if (isEnd && startHourRef !== undefined && h < startHourRef && h <= 8) {
        return { hour: h + 12, min: m || 0, assumedPm: true }
      }
      return { hour: h, min: m || 0, assumedPm: false }
    }
    const n = parseNumberToken(clean)
    if (n === null) return null
    // En contexto de almuerzo rural, "hasta las tres" tras "desde las doce" significa 15:00 (con aviso de ambigüedad AM/PM)
    if (isEnd && startHourRef !== undefined && n <= startHourRef && n >= 1 && n <= 8) {
      return { hour: n + 12, min: 0, assumedPm: true }
    }
    if (!isEnd && n >= 1 && n <= 6) {
      return { hour: n + 12, min: 0, assumedPm: true }
    }
    return { hour: n, min: 0, assumedPm: false }
  }

  if (rangeMatch && isOpenValue) {
    const startParsed = parseHourToken(rangeMatch[1], false)
    const endParsed = parseHourToken(rangeMatch[2], true, startParsed?.hour)

    if (startParsed) {
      openTime = formatHour(startParsed.hour, startParsed.min)
      openRaw = rangeMatch[1]
      if (startParsed.assumedPm) {
        openAmbiguous = true
        ambiguities.push(`Hora de inicio "${rangeMatch[1]}" interpretada como ${openTime} (tarde).`)
      }
    }
    if (endParsed) {
      closeTime = formatHour(endParsed.hour, endParsed.min)
      closeRaw = rangeMatch[2]
      if (endParsed.assumedPm) {
        closeAmbiguous = true
        closeNote = `"${rangeMatch[2]}" no especifica AM/PM; interpretado como ${closeTime} (tarde).`
        ambiguities.push(
          `Hora de cierre "${rangeMatch[2]}" es ambigua sin AM/PM: interpretada como ${closeTime}. Verifica antes de confirmar.`,
        )
      }
    }
  } else if (isOpenValue) {
    if (/mediod[ií]a/i.test(lower)) {
      openTime = '12:00'
      openRaw = 'mediodía'
      closeAmbiguous = true
      closeNote = 'Falta hora de cierre; se conserva horario actual hasta que lo edites.'
      ambiguities.push('Indicaste inicio al mediodía pero no hora de cierre. Revisa el horario de salida.')
    } else {
      openAmbiguous = true
      closeAmbiguous = true
      ambiguities.push('No se detectó rango horario completo; se mantiene el horario actual como borrador.')
    }
  }

  // 5. Menú del día
  const detectedMenu: string[] = []
  for (const dish of KNOWN_TARIJA_DISHES) {
    if (dish.pattern.test(text)) {
      detectedMenu.push(dish.label)
    }
  }
  const menuAmbiguous = isOpenValue && detectedMenu.length === 0
  if (menuAmbiguous) {
    ambiguities.push('No se reconocieron platos del día; podrás escribirlos o conservar el menú vigente.')
  }

  const confidenceLabel =
    ambiguities.length === 0
      ? 'Alta'
      : ambiguities.length <= 2
        ? 'Media (requiere revisión)'
        : 'Baja (completar manualmente)'

  return {
    isDemoSimulation: true,
    originalText: text,
    targetDateLabel: {
      value: dateLabel,
      rawMatch: dateRaw,
      ambiguous: dateAmbiguous,
    },
    isOpen: {
      value: isOpenValue,
      rawMatch: closedMatch ? closedMatch[0] : 'Recepción activa',
      ambiguous: false,
    },
    spotsAvailable: {
      value: spotsValue,
      rawMatch: spotsRaw,
      ambiguous: spotsAmbiguous,
      note: spotsNote,
    },
    openTime: {
      value: openTime,
      rawMatch: openRaw,
      ambiguous: openAmbiguous,
    },
    closeTime: {
      value: closeTime,
      rawMatch: closeRaw,
      ambiguous: closeAmbiguous,
      note: closeNote,
    },
    dailyMenu: {
      value: detectedMenu,
      rawMatch: detectedMenu.length > 0 ? detectedMenu.join(', ') : null,
      ambiguous: menuAmbiguous,
    },
    ambiguities,
    confidenceLabel,
  }
}

export function buildTouristWhatsAppUrl(place: Place, booking: BookingRequest): string {
  const lines = [
    `Hola ${place.hostName}, solicité cupo vía VelayRust (Demo).`,
    `• Código: ${booking.code}`,
    `• Destino: ${place.name} (${place.zone})`,
    `• Visitante: ${booking.touristName}`,
    `• Fecha y horario: ${booking.date} a las ${booking.timeSlot}`,
    `• Personas: ${booking.partySize}`,
    `• Estado actual: PENDIENTE DE CONFIRMACIÓN`,
    booking.notes ? `• Nota: ${booking.notes}` : null,
    `¿Podrían confirmar mi solicitud en su panel VelayHost? ¡Gracias!`,
  ]
    .filter(Boolean)
    .join('\n')

  return `https://wa.me/${place.whatsappPhone}?text=${encodeURIComponent(lines)}`
}

export function buildHostReplyWhatsAppUrl(place: Place, booking: BookingRequest): string {
  const cleanPhone = booking.touristPhone.replace(/[^\d]/g, '') || place.whatsappPhone
  const msg =
    booking.status === 'Confirmada'
      ? `Hola ${booking.touristName}, te confirmamos tu reserva ${booking.code} en ${place.name} (${place.zone}) para ${booking.partySize} personas el ${booking.date} a las ${booking.timeSlot}. Ubicación exacta: ${place.googleMapsUrl}`
      : `Hola ${booking.touristName}, lamentamos no poder confirmar la solicitud ${booking.code} en ${place.name} para el horario ${booking.timeSlot}. Liberamos la solicitud para que puedas elegir otra alternativa cercana en VelayRust.`

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`
}

export function formatRelativeTime(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime()
  const diffMin = Math.max(0, Math.floor(diffMs / 60_000))
  if (diffMin < 1) return 'Hace instantes'
  if (diffMin < 60) return `Hace ${diffMin} min`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `Hace ${diffHr} h`
  const diffDays = Math.floor(diffHr / 24)
  return `Hace ${diffDays} d`
}
