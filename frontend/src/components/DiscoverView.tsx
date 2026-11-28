import { useState } from 'react'
import { Camera, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react'
import { useAvailability } from '../state/availabilityStore'
import type { ContributionType, PlaceCategory } from '../types/velay'
import { formatRelativeTime } from '../utils/velayVoiceParser'
import { ContributionStatusBadge } from './StatusBadge'

interface DiscoverViewProps {
  onGoToModeration: () => void
}

const PHOTO_OPTIONS = [
  { label: 'Comunidad emergente (adobe y valle)', url: '/images/comunidad-emergente.jpg' },
  { label: 'Viñedo familiar (Moscatel)', url: '/images/vinedo-familiar.jpg' },
  { label: 'Bodega artesanal', url: '/images/bodega-artesanal.jpg' },
  { label: 'Gastronomía rural Tomatitas', url: '/images/comedor-tomatitas.jpg' },
  { label: 'Quinta junto al río', url: '/images/quinta-rio.jpg' },
]

export function DiscoverView({ onGoToModeration }: DiscoverViewProps) {
  const { contributions, submitContribution } = useAvailability()

  const [type, setType] = useState<ContributionType>('Nuevo emprendimiento')
  const [placeName, setPlaceName] = useState('')
  const [community, setCommunity] = useState('San Lorenzo')
  const [category, setCategory] = useState<PlaceCategory>('Comedor rural')
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [description, setDescription] = useState('')
  const [imageUrl, setImageUrl] = useState(PHOTO_OPTIONS[0].url)
  const [submittedNote, setSubmittedNote] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!placeName.trim() || !title.trim()) return
    const created = submitContribution({
      type,
      title,
      placeName,
      community,
      category,
      author: author || 'Viajero Explorador (Demo)',
      description:
        description ||
        'Aporte colaborativo registrado con referencia comunitaria para validación.',
      imageUrl,
    })
    setSubmittedNote(
      `Aporte registrado en estado "${created.status}" (+${created.pointsReward} VelayPoints pendientes hasta moderación).`,
    )
    setPlaceName('')
    setTitle('')
    setDescription('')
  }

  return (
    <div className="topo-surface min-h-screen pb-24 pt-24 lg:pb-14">
      <div className="mx-auto max-w-[1440px] space-y-8 px-4 sm:px-6">
        {/* Encabezado VelayDiscover */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
              <Camera className="h-4 w-4" aria-hidden="true" />
              VelayDiscover · Base de datos colaborativa
            </span>
            <h1 className="font-display mt-1 text-3xl font-bold text-[#191919] sm:text-4xl">
              Deja tu huella
            </h1>
            <p className="mt-1.5 text-sm text-[#191919]/80">
              «Tu descubrimiento puede convertirse en la próxima aventura de alguien más».
              Comparte fotografías, ubicaciones faltantes, reseñas o nuevos emprendimientos
              rurales.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToModeration}
            className="vr-btn-dark rounded-xl px-4 py-2.5 text-xs"
          >
            Validar aportes en Panel Admin →
          </button>
        </div>

        {/* Regla de integridad operativa */}
        <div className="glass-mirror-paper flex items-start gap-3 rounded-2xl p-4 text-xs text-[#191919]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" aria-hidden="true" />
          <p>
            <strong>Regla de gobierno colaborativo:</strong> Los aportes de viajeros
            enriquecen el mapa y las recomendaciones tras validación, pero{' '}
            <strong>nunca modifican automáticamente horarios, precios ni cupos</strong>.
            Todo anfitrión nuevo debe autorizar su incorporación antes de recibir reservas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Formulario para descubrir / aportar */}
          <section className="glass-mirror-paper rounded-3xl p-4 lg:col-span-5">
            <form onSubmit={handleSubmit} className="glass-data-plate space-y-3 rounded-2xl p-5">
              <h2 className="font-display text-lg font-bold text-[#191919]">
                Registrar nuevo aporte o emprendimiento
              </h2>

              {submittedNote && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-[#1E6B45] bg-[#F7F5F0] p-3 text-xs font-semibold text-[#1E6B45]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submittedNote}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="dc-type" className="mb-1 block text-xs font-bold">
                    Tipo de aporte
                  </label>
                  <select
                    id="dc-type"
                    value={type}
                    onChange={(e) => setType(e.target.value as ContributionType)}
                    className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                  >
                    <option value="Nuevo emprendimiento">Nuevo emprendimiento (+50 pts)</option>
                    <option value="Ubicación faltante">Ubicación faltante (+30 pts)</option>
                    <option value="Reseña útil">Reseña útil (+15 pts)</option>
                    <option value="Fotografía original">Fotografía original (+10 pts)</option>
                    <option value="Corrección de información">Corrección (+10 pts)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="dc-cat" className="mb-1 block text-xs font-bold">
                    Categoría
                  </label>
                  <select
                    id="dc-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as PlaceCategory)}
                    className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                  >
                    <option value="Comedor rural">Comedor rural</option>
                    <option value="Viñedo familiar">Viñedo familiar</option>
                    <option value="Bodega artesanal">Bodega artesanal</option>
                    <option value="Quinta">Quinta</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="dc-place" className="mb-1 block text-xs font-bold">
                    Establecimiento *
                  </label>
                  <input
                    id="dc-place"
                    required
                    type="text"
                    value={placeName}
                    onChange={(e) => setPlaceName(e.target.value)}
                    placeholder="Ej. Quinta El Sauce Viejo"
                    className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label htmlFor="dc-comm" className="mb-1 block text-xs font-bold">
                    Comunidad *
                  </label>
                  <input
                    id="dc-comm"
                    required
                    type="text"
                    value={community}
                    onChange={(e) => setCommunity(e.target.value)}
                    placeholder="Ej. Erquis Norte · San Lorenzo"
                    className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="dc-title" className="mb-1 block text-xs font-bold">
                  Título del descubrimiento *
                </label>
                <input
                  id="dc-title"
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Humintas a la piedra y acceso directo desde camino vecinal"
                  className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                />
              </div>

              <div>
                <label htmlFor="dc-desc" className="mb-1 block text-xs font-bold">
                  Descripción y referencias para llegar
                </label>
                <textarea
                  id="dc-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe ambiente familiar, referencias de camino y autorización del anfitrión..."
                  className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] p-2.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="dc-photo" className="mb-1 block text-xs font-bold">
                    Fotografía demostrativa
                  </label>
                  <select
                    id="dc-photo"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                  >
                    {PHOTO_OPTIONS.map((opt) => (
                      <option key={opt.url} value={opt.url}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="dc-author" className="mb-1 block text-xs font-bold">
                    Tu nombre
                  </label>
                  <input
                    id="dc-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ej. Camila Torrez"
                    className="w-full rounded-xl border border-[#191919]/20 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="glass-mirror-red flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Enviar aporte a validación colaborativa
              </button>
            </form>
          </section>

          {/* Feed editorial tipo Masonry / Bento de descubrimientos */}
          <section className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {contributions.map((c) => (
                <article
                  key={c.id}
                  className="glass-mirror-paper overflow-hidden rounded-3xl p-2.5"
                >
                  <div className="relative h-44 overflow-hidden rounded-2xl">
                    <img
                      src={c.imageUrl}
                      alt={c.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                      <ContributionStatusBadge status={c.status} />
                      <span className="glass-mirror-smoked rounded-full px-2.5 py-0.5 font-display text-[11px] font-bold text-[#FFFFFF]">
                        +{c.pointsReward} pts
                      </span>
                    </div>
                  </div>
                  <div className="glass-data-plate mt-2.5 rounded-2xl p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8102E]">
                      {c.type} · {c.community}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold text-[#191919]">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#191919]/80">{c.description}</p>
                    <p className="mt-2 rounded-xl bg-[#F7F5F0] px-2.5 py-2 text-[11px] text-[#191919]/80">
                      {c.aiModerationNote}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#191919]/65">
                      <span>Por {c.author}</span>
                      <span>{formatRelativeTime(c.createdAt)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
