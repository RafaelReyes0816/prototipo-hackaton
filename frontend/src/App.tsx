import { useState } from 'react'
import { BookingsView } from './components/BookingsView'
import { DiscoverView } from './components/DiscoverView'
import { EcosystemView } from './components/EcosystemView'
import {
  ExploreMapView,
  type ExploreInitialQuery,
} from './components/ExploreMapView'
import { Header } from './components/Header'
import { HostView } from './components/HostView'
import { LandingView } from './components/LandingView'
import { PlaceProfileView } from './components/PlaceProfileView'
import { Top10View } from './components/Top10View'
import { VelayAIOverlay } from './components/VelayAIOverlay'
import { VelayPassView } from './components/VelayPassView'
import { getTodayISO } from './data/demoPlaces'
import { AvailabilityProvider, useAvailability } from './state/availabilityStore'
import type { RouteId } from './types/velay'

function VelayRustAppShell() {
  const { places, resetDemo } = useAvailability()

  const [route, setRoute] = useState<RouteId>('home')
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    places[0]?.id ?? 'quinta-la-escondida',
  )
  const [profileContext, setProfileContext] = useState({
    date: getTodayISO(),
    partySize: 2,
  })
  const [exploreQuery, setExploreQuery] = useState<ExploreInitialQuery | undefined>(
    undefined,
  )
  const [hostPlaceId, setHostPlaceId] = useState<string>(
    places[0]?.id ?? 'quinta-la-escondida',
  )
  const [aiOpen, setAiOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const navigate = (next: RouteId) => {
    setRoute(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openPlace = (
    placeId: string,
    ctx?: { date: string; partySize: number },
  ) => {
    setSelectedPlaceId(placeId)
    if (ctx) setProfileContext(ctx)
    navigate('profile')
  }

  const goToHost = (placeId: string) => {
    setHostPlaceId(placeId)
    navigate('host')
  }

  const handleReset = () => {
    resetDemo()
    setToast('Datos demostrativos de San Lorenzo y Tomatitas restablecidos.')
    setTimeout(() => setToast(null), 3200)
  }

  const isDarkHeroRoute = route === 'home' || route === 'top10' || route === 'profile'

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#191919]">
      <Header
        activeRoute={route}
        onNavigate={navigate}
        onResetDemo={handleReset}
        overHero={isDarkHeroRoute}
      />

      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-20 z-50 -translate-x-1/2 px-4"
        >
          <div className="glass-mirror-smoked rounded-full px-5 py-2 text-xs font-bold text-[#FFFFFF]">
            {toast}
          </div>
        </div>
      )}

      <main className="flex-1">
        {route === 'home' && (
          <LandingView
            onNavigate={navigate}
            onOpenPlace={(id) => openPlace(id)}
            onQuickSearch={(params) => {
              setExploreQuery(params)
              setProfileContext({ date: params.date, partySize: params.partySize })
              navigate('explore')
            }}
            onOpenAI={() => setAiOpen(true)}
          />
        )}

        {route === 'explore' && (
          <ExploreMapView
            initialQuery={exploreQuery}
            onOpenPlace={(id, ctx) => openPlace(id, ctx)}
          />
        )}

        {route === 'profile' && (
          <PlaceProfileView
            placeId={selectedPlaceId}
            defaultDate={profileContext.date}
            defaultPartySize={profileContext.partySize}
            onBack={() => navigate('explore')}
            onSelectPlace={(id) => setSelectedPlaceId(id)}
            onGoToHost={goToHost}
          />
        )}

        {route === 'bookings' && (
          <BookingsView
            onOpenPlace={(id) => openPlace(id)}
            onGoToHost={goToHost}
            onGoToDiscover={() => navigate('discover')}
          />
        )}

        {route === 'host' && (
          <HostView
            selectedPlaceId={hostPlaceId}
            onSelectPlaceId={setHostPlaceId}
            onPreviewAsTourist={() => navigate('explore')}
          />
        )}

        {route === 'top10' && (
          <Top10View onOpenPlace={(id) => openPlace(id)} />
        )}

        {route === 'discover' && (
          <DiscoverView onGoToModeration={() => navigate('ecosystem')} />
        )}

        {route === 'pass' && <VelayPassView />}

        {route === 'ecosystem' && (
          <EcosystemView
            onNavigateExplore={() => navigate('explore')}
            onOpenAI={() => setAiOpen(true)}
          />
        )}
      </main>

      <VelayAIOverlay
        open={aiOpen}
        onToggle={setAiOpen}
        onOpenPlace={(id) => openPlace(id)}
      />

      <footer className="border-t border-[#191919]/15 bg-[#191919] px-4 py-8 text-[#F7F5F0] pb-24 lg:pb-8">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-lg font-bold text-[#FFFFFF]">
              VELAYRUST <span className="text-[#C8102E]">·</span> LIQUID GLASS MIRROR EDITION
            </p>
            <p className="mt-1 text-xs text-[#F7F5F0]/80">
              Más allá de lo conocido · Beyond the known.
            </p>
            <p className="mt-1 max-w-xl text-xs italic text-[#EAE5DC]">
              «No buscamos llevar más turistas a los mismos lugares, sino llevar las
              oportunidades del turismo a más lugares.»
            </p>
          </div>
          <p className="text-[11px] text-[#F7F5F0]/70">
            Prototipo P4 (San Lorenzo y Tomatitas, Tarija) · Datos demostrativos ficticios ·
            VelayVoice y VelayAI operan con simulación local transparente.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <AvailabilityProvider>
      <VelayRustAppShell />
    </AvailabilityProvider>
  )
}
