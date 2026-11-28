import {
  Award,
  CalendarCheck,
  Compass,
  Globe,
  MapPin,
  RotateCcw,
  Shield,
  Store,
  Trophy,
  User,
} from 'lucide-react'
import { useAvailability } from '../state/availabilityStore'
import type { RouteId } from '../types/velay'

interface HeaderProps {
  activeRoute: RouteId
  onNavigate: (route: RouteId) => void
  onResetDemo: () => void
  overHero?: boolean
}

export function Header({
  activeRoute,
  onNavigate,
  onResetDemo,
  overHero = false,
}: HeaderProps) {
  const { bookings, language, setLanguage } = useAvailability()
  const pendingCount = bookings.filter((b) => b.status === 'Pendiente').length
  const en = language === 'en'

  const navItems: Array<{ id: RouteId; label: string }> = [
    { id: 'explore', label: en ? 'Explore' : 'Explorar' },
    { id: 'top10', label: 'Top 10' },
    { id: 'discover', label: en ? 'Communities' : 'Comunidades' },
    { id: 'bookings', label: en ? 'My Bookings' : 'Mis reservas' },
    { id: 'pass', label: 'VelayPass' },
    { id: 'ecosystem', label: en ? 'Admin & Global' : 'Ecosistema' },
  ]

  return (
    <>
      {/* Navegación superior suspendida Mirror Glass (Escritorio 1440px + tablet) */}
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5 ${
            overHero ? 'glass-mirror-smoked text-[#FFFFFF]' : 'glass-mirror-paper text-[#191919]'
          }`}
        >
          {/* Marca VelayRust */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFFFFF]/40 bg-[#191919] font-display text-base font-bold text-[#FFFFFF]">
              V<span className="text-[#C8102E]">.</span>
            </span>
            <div>
              <span className="font-display block text-base font-bold leading-none sm:text-lg">
                VelayRust
              </span>
              <span
                className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  overHero ? 'text-[#F7F5F0]/80' : 'text-[#191919]/65'
                }`}
              >
                {en ? 'Beyond the known' : 'Más allá de lo conocido'}
              </span>
            </div>
          </button>

          {/* Enlaces principales escritorio */}
          <nav
            aria-label="Navegación principal VelayRust"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeRoute === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#C8102E] text-[#FFFFFF]'
                      : overHero
                        ? 'text-[#FFFFFF]/90 hover:bg-[#FFFFFF]/15'
                        : 'text-[#191919] hover:bg-[#EAE5DC]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Controles derechos: Idioma + Reset + CTA Soy anfitrión */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold ${
                overHero
                  ? 'border-[#FFFFFF]/35 bg-[#FFFFFF]/12 text-[#FFFFFF] hover:bg-[#FFFFFF]/22'
                  : 'border-[#191919]/20 bg-[#FFFFFF] text-[#191919] hover:bg-[#EAE5DC]'
              }`}
              title="Cambiar idioma ES / EN"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {language.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              aria-label="Reiniciar datos demo"
              title="Reiniciar datos demostrativos"
              className={`hidden h-9 w-9 items-center justify-center rounded-xl border sm:inline-flex ${
                overHero
                  ? 'border-[#FFFFFF]/30 bg-[#FFFFFF]/12 text-[#FFFFFF] hover:bg-[#FFFFFF]/20'
                  : 'border-[#191919]/20 bg-[#FFFFFF] text-[#191919] hover:bg-[#EAE5DC]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('host')}
              className={`glass-mirror-red inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs ${
                activeRoute === 'host' ? 'ring-2 ring-[#FFFFFF]' : ''
              }`}
            >
              <Store className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{en ? 'Host Panel' : 'Soy anfitrión'}</span>
              {pendingCount > 0 && (
                <span className="font-display tabular-nums inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FFFFFF] px-1 text-[10px] font-bold text-[#C8102E]">
                  {pendingCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Navegación inferior flotante Mirror Glass para móvil (390px) */}
      <nav
        aria-label="Navegación móvil VelayRust"
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 lg:hidden"
      >
        <div className="glass-mirror-smoked mx-auto grid max-w-md grid-cols-5 items-center rounded-2xl px-1.5 py-1.5 text-[#FFFFFF]">
          {(
            [
              { id: 'home', label: 'Explorar', icon: Compass },
              { id: 'explore', label: 'Mapa', icon: MapPin },
              { id: 'top10', label: 'Top 10', icon: Trophy },
              { id: 'bookings', label: 'Reservas', icon: CalendarCheck },
              { id: 'pass', label: 'Perfil', icon: User },
            ] as const
          ).map((item) => {
            const Icon = item.icon
            const active = activeRoute === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#C8102E] text-[#FFFFFF]'
                    : 'text-[#F7F5F0]/85 hover:bg-[#FFFFFF]/10'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Barra secundaria discreta en móvil para acceder a Comunidades / Admin / VelayPass */}
      <div className="sr-only">
        <button type="button" onClick={() => onNavigate('discover')}>
          <Award /> Comunidades
        </button>
        <button type="button" onClick={() => onNavigate('ecosystem')}>
          <Shield /> Administración e Impacto
        </button>
      </div>
    </>
  )
}
