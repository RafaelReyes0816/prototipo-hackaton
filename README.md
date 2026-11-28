# VelayRust — Liquid Glass Mirror Edition (Hackathon Regional Tarija 2026 · P4)

**Más allá de lo conocido · Beyond the known.**

Solución web para la problemática **P4: Gestión de disponibilidad del anfitrión rural** (viñedos familiares, bodegas artesanales, quintas y comedores rurales de **San Lorenzo y Tomatitas, Tarija, Bolivia**).

---

## Estructura del repositorio

- `frontend/` — Aplicación web **React 19 + TypeScript + Vite + Tailwind CSS v4** implementando el flujo completo de **VelayRust** (ver [frontend/README.md](./frontend/README.md) para detalles técnicos y despliegue).
  - **Vista Turista:** Inicio cinematográfico, Exploración con Mapa interactivo de San Lorenzo y Tomatitas, Perfil del establecimiento, **VelayMatch** (alternativas ante `0` cupos o cierre), Solicitud de reserva con retención temporal en estado `Pendiente` + WhatsApp directo y Mis Reservas.
  - **Vista Anfitrión:** **VelayHost** (control táctil 1 toque `ABIERTO`/`CERRADO`, `+`/`−` cupos, menú del día), **VelayVoice** (flujo guiado de 5 pasos con revisión humana obligatoria), **VelayPulse** (sello de última actualización y estados de red) y **Agenda multicanal + Bandeja de solicitudes**.
  - **Ecosistema conectado:** **Top 10**, **VelayDiscover** (aportes colaborativos), **VelayPass / VelayPoints**, **VelayAI** (asistente flotante sobre datos reales), **Panel Administrativo**, **VelayImpact**, **VelayBoost** y **VelayGlobal**.

---

## Cómo ejecutar el frontend localmente

```bash
cd frontend
npm install
npm run dev
```

Verificación y build de producción:

```bash
cd frontend
npm run typecheck
npm run lint
npm run build
```

Despliegue listo para **Vercel** (`frontend/vercel.json`, Root Directory: `frontend`) y **Firebase Hosting** (`frontend/firebase.json`).

---

## Declaraciones (Hackathon Regional Tarija 2026)

### Uso de Inteligencia Artificial
- **Durante el desarrollo:** Se utilizaron herramientas de asistencia de código con IA para acelerar la maquetación del sistema visual Mirror Glass Signature, componentes React/TypeScript y la generación de las 6 fotografías demostrativas de referencia en `frontend/public/images/`.
- **Dentro del prototipo actual:** Los módulos **VelayVoice** y **VelayAI** operan actualmente como **simulaciones locales determinísticas y transparentes** conectadas al estado reactivo de la aplicación (`src/state/availabilityStore.ts`). Se diferencian explícitamente la entrada original, los datos extraídos, los datos ambiguos, la revisión humana obligatoria y la publicación final, sin afirmar ni simular conexiones a modelos LLM en producción todavía.
- **Datos demostrativos:** Todos los establecimientos, horarios, menús, teléfonos, reseñas y métricas de `frontend/src/data/demoPlaces.ts` están marcados explícitamente como ficticios (`isDemo: true`) con fines demostrativos.

### Trabajo previo
- Se partió de archivos de referencia y guías de arquitectura aportadas por el equipo (`Plantilla-FastAPI.md`, `SKILLS_PROYECTO.md`) y la especificación de identidad **VelayRust — Liquid Glass Mirror Edition**. Todo el código fuente del frontend en `frontend/` fue creado para esta competencia.
