import { Award, Compass, Gift, Lock, ShieldCheck, Stamp } from 'lucide-react'
import {
  getTravelerLevel,
  useAvailability,
} from '../state/availabilityStore'

const POINTS_RULES = [
  { action: 'Visita completada y verificada', pts: '+20 pts' },
  { action: 'Fotografía original validada', pts: '+10 pts' },
  { action: 'Reseña útil validada (positiva o crítica)', pts: '+15 pts' },
  { action: 'Ubicación faltante validada', pts: '+30 pts' },
  { action: 'Información desactualizada corregida', pts: '+10 pts' },
  { action: 'Nuevo emprendimiento validado', pts: '+50 pts' },
  { action: 'Visita a comunidad emergente', pts: '+30 pts' },
]

const EXPEDITIONS = [
  { name: 'Descubre una comunidad emergente', status: 'Activa', reward: '+30 pts' },
  { name: 'Visita una joya oculta en Tomatitas', status: 'Activa', reward: '+20 pts' },
  { name: 'Comparte fotografías originales', status: 'Completada (Demo)', reward: '+10 pts' },
  { name: 'Descubre una bodega artesanal en San Lorenzo', status: 'Activa', reward: '+20 pts' },
  { name: 'Registra un nuevo emprendimiento', status: 'En revisión', reward: '+50 pts' },
]

const CONCEPTUAL_REWARDS = [
  {
    title: 'Degustación guiada en bodega familiar',
    points: 200,
    note: 'Recompensa demostrativa sujeta a acuerdos reales con anfitriones.',
  },
  {
    title: 'Beneficio de bienvenida en comedor rural',
    points: 150,
    note: 'Recompensa demostrativa sujeta a acuerdos reales con anfitriones.',
  },
  {
    title: 'Reconocimiento digital Embajador Rural',
    points: 500,
    note: 'Insignia oficial en el perfil VelayPass.',
  },
]

export function VelayPassView() {
  const { velayPoints, pendingPoints, stamps, bookings, contributions } =
    useAvailability()
  const level = getTravelerLevel(velayPoints)
  const completedVisits = bookings.filter((b) => b.status === 'Completada').length
  const validatedContribs = contributions.filter((c) => c.status === 'Validado').length

  return (
    <div className="topo-surface min-h-screen pb-24 pt-24 lg:pb-14">
      <div className="mx-auto max-w-[1440px] space-y-8 px-4 sm:px-6">
        {/* Pasaporte Digital Tridimensional en Cristal Ahumado */}
        <section className="glass-mirror-smoked relative overflow-hidden rounded-[28px] p-6 text-[#FFFFFF] sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#C8102E] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em]">
                  VelayPass · Pasaporte Digital
                </span>
                <span className="rounded-md bg-[#FFFFFF]/12 px-2.5 py-1 text-[11px] font-semibold">
                  Nivel: {level.name}
                </span>
              </div>
              <h1 className="font-display mt-4 text-3xl font-bold sm:text-5xl">
                Cada viaje deja una huella. Haz que la tuya transforme comunidades.
              </h1>
              <p className="mt-3 max-w-xl text-sm text-[#F7F5F0]/80">
                Viajero: <strong>Camila Torrez (Perfil Demo)</strong> · Los puntos solo se
                acreditan después de validar aportes auténticos.
              </p>

              {/* Progreso de nivel */}
              <div className="mt-6 max-w-lg rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F7F5F0]/75">
                      VelayPoints acreditados
                    </span>
                    <p className="font-display tabular-nums text-4xl font-bold text-[#FFFFFF]">
                      {velayPoints}{' '}
                      <span className="text-sm font-semibold text-[#C8102E]">
                        (+{pendingPoints} pend.)
                      </span>
                    </p>
                  </div>
                  <div className="text-right text-xs text-[#F7F5F0]/80">
                    {level.nextThreshold
                      ? `Meta siguiente nivel: ${level.nextThreshold} pts`
                      : 'Nivel máximo alcanzado'}
                  </div>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#FFFFFF]/15">
                  <div
                    className="h-full bg-[#C8102E] transition-all duration-300"
                    style={{ width: `${level.progressPct}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap justify-between text-[10px] text-[#F7F5F0]/70">
                  <span>Viajero (0–99)</span>
                  <span>Descubridor (100–249)</span>
                  <span>Explorador (250–499)</span>
                  <span>Embajador rural (500–999)</span>
                  <span>Global (1000+)</span>
                </div>
              </div>
            </div>

            {/* Tarjeta de resumen de expedición */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 p-4">
                <span className="text-[10px] font-bold uppercase text-[#F7F5F0]/70">
                  Comunidades visitadas
                </span>
                <p className="font-display tabular-nums mt-1 text-3xl font-bold">
                  {completedVisits + 2}
                </p>
              </div>
              <div className="rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 p-4">
                <span className="text-[10px] font-bold uppercase text-[#F7F5F0]/70">
                  Aportes validados
                </span>
                <p className="font-display tabular-nums mt-1 text-3xl font-bold">
                  {validatedContribs}
                </p>
              </div>
              <div className="rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 p-4">
                <span className="text-[10px] font-bold uppercase text-[#F7F5F0]/70">
                  Sellos desbloqueados
                </span>
                <p className="font-display tabular-nums mt-1 text-3xl font-bold">
                  {stamps.filter((s) => s.unlocked).length}/{stamps.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/8 p-4">
                <span className="text-[10px] font-bold uppercase text-[#F7F5F0]/70">
                  Región activa
                </span>
                <p className="font-display mt-1 text-xl font-bold">Tarija, BO</p>
              </div>
            </div>
          </div>
        </section>

        {/* Colección de sellos monocromáticos con relieve óptico */}
        <section className="glass-mirror-paper rounded-3xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display flex items-center gap-2 text-2xl font-bold text-[#191919]">
              <Stamp className="h-5 w-5 text-[#C8102E]" aria-hidden="true" />
              Colección de sellos turísticos
            </h2>
            <span className="text-xs font-semibold text-[#191919]/70">
              Sellos monocromáticos de expedición
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stamps.map((st) => (
              <div
                key={st.id}
                className={`rounded-2xl border p-4 text-center ${
                  st.unlocked
                    ? 'border-[#191919] bg-[#FFFFFF]'
                    : 'border-dashed border-[#191919]/25 bg-[#EAE5DC]/70 opacity-75'
                }`}
              >
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 ${
                    st.unlocked
                      ? 'border-[#C8102E] bg-[#191919] text-[#FFFFFF]'
                      : 'border-[#191919]/30 bg-[#F7F5F0] text-[#191919]/50'
                  }`}
                >
                  {st.unlocked ? (
                    <Award className="h-6 w-6 text-[#C8102E]" aria-hidden="true" />
                  ) : (
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <h3 className="font-display mt-3 text-sm font-bold text-[#191919]">
                  {st.name}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#191919]/70">{st.subtitle}</p>
                <span className="mt-2 inline-block rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#191919]">
                  {st.unlocked ? `Obtenido · ${st.unlockedDate}` : 'Por desbloquear'}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Expediciones + Tabla de puntos + Recompensas conceptuales */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="glass-data-plate rounded-3xl p-5">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#191919]">
              <Compass className="h-5 w-5 text-[#C8102E]" aria-hidden="true" />
              Expediciones (Misiones)
            </h2>
            <ul className="mt-4 space-y-2.5">
              {EXPEDITIONS.map((ex) => (
                <li
                  key={ex.name}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#F7F5F0] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#191919]">{ex.name}</p>
                    <span className="text-[11px] text-[#191919]/70">{ex.status}</span>
                  </div>
                  <span className="font-display font-bold text-[#C8102E]">
                    {ex.reward}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-data-plate rounded-3xl p-5">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#191919]">
              <ShieldCheck className="h-5 w-5 text-[#C8102E]" aria-hidden="true" />
              Reglas VelayPoints (Demo)
            </h2>
            <ul className="mt-4 space-y-2">
              {POINTS_RULES.map((r) => (
                <li
                  key={r.action}
                  className="flex items-center justify-between gap-2 border-b border-[#191919]/10 pb-2 text-xs"
                >
                  <span className="text-[#191919]/85">{r.action}</span>
                  <strong className="font-display shrink-0 text-[#191919]">{r.pts}</strong>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-data-plate rounded-3xl p-5">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#191919]">
              <Gift className="h-5 w-5 text-[#C8102E]" aria-hidden="true" />
              Recompensas conceptuales
            </h2>
            <div className="mt-4 space-y-3">
              {CONCEPTUAL_REWARDS.map((rw) => (
                <div key={rw.title} className="rounded-xl bg-[#F7F5F0] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="font-display text-sm text-[#191919]">
                      {rw.title}
                    </strong>
                    <span className="rounded-md bg-[#191919] px-2 py-0.5 font-display text-[11px] font-bold text-[#FFFFFF]">
                      {rw.points} pts
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#191919]/75">{rw.note}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
