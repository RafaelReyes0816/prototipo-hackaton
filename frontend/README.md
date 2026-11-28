# VelayRust — Liquid Glass Mirror Edition (Frontend · Problemática P4)

**Más allá de lo conocido · Beyond the known.**

Plataforma web responsive de turismo rural inteligente para **San Lorenzo y Tomatitas, Tarija (Bolivia)**, construida con sistema visual **Mirror Glass Signature** (vidrio óptico pulido reflectante, contornos dobles biselados, reflejos especulares blancos localizados, variantes cristal claro, ahumado negro carbón y rojo expedición, sin degradados decorativos) y fotografía editorial cinematográfica de Tarija.

## Paleta oficial y tipografías
- `#191919` Negro carbón · `#C8102E` Rojo expedición · `#EAE5DC` Arena mineral · `#F7F5F0` Blanco cálido · `#FFFFFF` Blanco puro
- Tipografías: `Space Grotesk` (titulares, rankings, contadores de cupos) y `Plus Jakarta Sans` (textos funcionales, formularios, navegación)

## Módulos conectados de punta a punta
1. **Inicio cinematográfico (`src/components/LandingView.tsx`):** Hero 85vh con fotografía panorámica de Tarija, navegación suspendida Mirror Glass, buscador esculpido en cristal, categorías visuales, Bento Grid editorial, Top 10 preview, destacado **Patrocinado** y **Ciclo de crecimiento colaborativo**.
2. **Exploración y Mapa Interactivo (`src/components/ExploreMapView.tsx`):** Alternador Mapa/Listado, filtros flotantes en cristal, solicitud explícita de permiso de ubicación, mapa topográfico de San Lorenzo y Tomatitas con marcadores diferenciados y tarjeta contextual flotante.
3. **Perfil del Establecimiento, Sin Cupos y VelayMatch (`src/components/PlaceProfileView.tsx`):** Galería panorámica, historia del anfitrión y comunidad, *El impacto de tu visita*, panel flotante de reserva con retención temporal de cupos en estado `Pendiente` + WhatsApp directo, y transición automática **VelayMatch** (*«Tu destino está completo, pero tu aventura no termina aquí»*) cuando hay `0` cupos o cierre.
4. **Mis Reservas (`src/components/BookingsView.tsx`):** Estados `Pendiente`, `Confirmada`, `Rechazada`, `Cancelada`, `Completada` y `Vencida`, cancelación con liberación automática de cupos y simulación de visita completada para acreditar VelayPoints.
5. **VelayHost, VelayVoice, VelayPulse y Agenda Multicanal (`src/components/HostView.tsx`, `src/components/VelayVoiceModule.tsx`, `src/components/HostBookingInbox.tsx`):** Panel móvil con controles táctiles grandes, esfera óptica con micrófono y ondas sonoras, flujo guiado en 5 pasos visibles (**1. Entrada original → 2. Datos extraídos / ambiguos → 3. Revisión humana → 4. Confirmación → 5. Publicado en VelayPulse**), estados de red (En línea / Lenta / Sin señal), agenda multicanal (WhatsApp, llamada, redes, presencial) y bandeja de confirmación.
6. **Top 10 (`src/components/Top10View.tsx`):** Números editoriales gigantes, podio 01–03, clasificaciones dinámicas, separación explícita entre ranking orgánico, **Patrocinado** y *«No necesitas ser famoso para ser descubierto»*.
7. **VelayDiscover (`src/components/DiscoverView.tsx`) y VelayPass / VelayPoints (`src/components/VelayPassView.tsx`):** Base de datos colaborativa con moderación, pasaporte digital 3D en cristal ahumado, niveles, sellos monocromáticos y expediciones.
8. **VelayAI (`src/components/VelayAIOverlay.tsx`):** Esfera óptica flotante accesible desde todas las pantallas que consulta estrictamente el catálogo y disponibilidad vigentes (ES/EN) sin inventar datos.
9. **Ecosistema (`src/components/EcosystemView.tsx`):** Panel Administrativo con moderación conectada al store, **VelayImpact**, **VelayBoost** (Plan Esencial Gratuito / Impulso / Global sin precios inventados) y **VelayGlobal** + piezas publicitarias 16:9 y 9:16 con espacio reservado para QR funcional.

## Transparencia de prototipo
- Todos los establecimientos, horarios, menús, teléfonos y métricas en `src/data/demoPlaces.ts` están marcados como **datos demostrativos ficticios** (`isDemo: true`).
- **VelayVoice** y **VelayAI** ejecutan simulaciones locales transparentes con revisión humana obligatoria y sin prometer integraciones LLM en producción.

## Comandos y despliegue
```bash
npm install
npm run dev      # Desarrollo local (http://localhost:5173)
npm run typecheck
npm run lint
npm run build    # Producción en dist/ (listo para Vercel o Firebase Hosting)
```
