# Plantilla de Proyecto — FastAPI + React

Plantilla reutilizable para proyectos full-stack: Python/FastAPI (Clean Architecture) + React 19/Vite 8 (SPA).

> **Qué es este archivo.** La guía base de un proyecto nuevo con este stack. Se copia al proyecto como `AGENTS.md` para que cualquier sesión de OpenCode arranque con las mismas reglas.
>
> **Qué no es.** No define entidades, endpoints, estados ni reglas de negocio: eso lo decide cada proyecto. Cuando esta guía y los requisitos del proyecto choquen, mandan los requisitos (ver "Jerarquía de Decisiones").
>
> **Cómo usarla.** 1) Confirmar el stack con el usuario. 2) Respetar "Reglas de Implementación". 3) Crear la estructura con `CONTEXT.md` y `AGENTS.md` en la raíz. 4) Cerrar cada tarea con el "Orden de Verificación".

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Backend | Python, FastAPI, SQLAlchemy, PostgreSQL, JWT |
| Frontend | React 19, Vite 8, React Router v7, Axios, pnpm |
| Deploy | Railway (backend) + Vercel (frontend) |

---

## Reglas de Implementación

1. Respetar los requisitos específicos del proyecto.
2. No inventar entidades, propiedades, endpoints, estados o reglas de negocio.
3. Usar **pnpm** para el frontend. No usar `npm` ni `yarn`. **No TypeScript** — archivos `.js`/`.jsx`.
4. Respetar la dirección de dependencias: `Presentation → Application → Domain ← Infraestructura`. Domain no importa de ninguna otra capa.
5. Las entidades del dominio son `dataclasses` puras: sin SQLAlchemy y sin Pydantic.
6. Las relaciones van tipadas `Optional[object]` y se cargan con `joinedload`. Nunca acceso lazy diferido.
7. Login con OAuth2 `application/x-www-form-urlencoded`, no JSON.
8. La validación del backend es obligatoria aunque el frontend también valide.
9. No guardar secretos en el repositorio ni en variables `VITE_*`.
10. No agregar capas ni abstracciones que no aporten valor al tamaño real del proyecto.
11. Antes de modificar un archivo existente, inspeccionar su contenido y respetar la arquitectura establecida.

### Jerarquía de Decisiones

1. Requisitos específicos del proyecto
2. Modelo de datos y reglas de negocio
3. Reglas de esta plantilla
4. Arquitectura definida para el proyecto
5. Convenciones de código
6. Optimizaciones
7. Ejemplos

---

## Estructura del Proyecto

```
proyecto/
├── app/                                # Backend — Clean Architecture
│   ├── Domain/
│   │   ├── Entities/                   # dataclasses puras
│   │   └── Repositories/               # interfaces ABC
│   ├── Infraestructura/
│   │   ├── database/                   # engine, SessionLocal, Base, get_db
│   │   │   └── models/                 # modelos SQLAlchemy
│   │   ├── security/                   # JWT, bcrypt
│   │   └── repositories/               # implementaciones concretas
│   ├── Application/
│   │   └── usecase/                    # 1 clase por operación CRUD
│   ├── Presentation/
│   │   ├── api/                        # FastAPI app, middlewares
│   │   ├── routes/                     # endpoints
│   │   ├── schemas/                    # Pydantic schemas
│   │   └── dependencies/               # auth, DI
│   └── main.py                         # entry point
│
├── frontend/                           # Frontend — React SPA
│   └── src/
│       ├── api/
│       │   └── client.js               # cliente axios
│       ├── context/
│       │   └── AuthContext.jsx         # auth context
│       ├── pages/
│       │   ├── Login.jsx
│       │   └── {Pagina}.jsx
│       ├── App.jsx                     # rutas (React Router)
│       └── main.jsx                    # entry point
│
├── .env.example
├── CONTEXT.md                           # Estado del proyecto — se lee al empezar
├── AGENTS.md                            # Copia de las reglas de esta guía
└── README.md
```

`CONTEXT.md` y `AGENTS.md` están en la raíz porque son del repositorio completo, no de una capa. Ver la sección "Estado del Proyecto" al final de esta guía.

---

## Backend — Clean Architecture

### Capas

| Capa | Responsabilidad |
|------|----------------|
| **Domain** | Entidades (dataclasses puras) + Interfaces de Repositorio (ABC) |
| **Infraestructura** | Database (SQLAlchemy), Security (JWT/bcrypt), Repositorios concretos |
| **Application** | Casos de Uso (1 clase por operación CRUD) |
| **Presentation** | API (FastAPI), Routes, Schemas (Pydantic), Dependencies, Middlewares |

### Reglas de Dependencia

```
Presentation  →  Application  →  Domain  ←  Infraestructura
```

- Domain **nunca** importa de Infraestructura ni Presentation
- Application **solo** depende de Domain (interfaces ABC)
- Infraestructura **implementa** lo que Domain define
- Presentation **usa** Application (use cases)

El diagrama expresa dirección de dependencia, no orden de escritura. Infraestructura
aparece a la derecha porque sus flechas apuntan hacia Domain, igual que las de
Application: ambas dependen de Domain, y Domain no depende de nadie.

**Excepción conocida:** `Presentation/routes/*` importa de `Infraestructura/repositories/*`
para el `get_service(db)`. Rompe la cadena estricta a propósito —es el composition root,
el único lugar que debe conocer las implementaciones concretas para inyectarlas—. La
alternativa estricta (un contenedor de DI) no está en la stack estándar. Si el proyecto
crece y el acoplamiento molesta, la salida es mover el ensamblaje a `main.py` o a un
módulo `dependencies/`, no a Domain.

### Decisiones de Diseño

1. **Entities** → `dataclasses` puras (no SQLAlchemy, no Pydantic)
2. **Use Cases** → 1 clase por operación CRUD (e.g., `ListarProductosUseCase`)
3. **Routers** → Patrón `get_service(db)` para inyección de dependencias
4. **Conversión Entity ↔ ORM** → Inline en cada repositorio concreto
5. **Database setup** → En `Infraestructura/database/__init__.py`

### Código de Ejemplo

#### Entity (dataclass pura)

```python
# app/Domain/Entities/<entidad>.py
from dataclasses import dataclass
from typing import Optional

@dataclass
class Producto:
    id: int
    nombre: str
    precio: float
    stock: int
    categoria_id: int
    almacen_id: Optional[int] = None
    categoria: Optional[object] = None
    almacen: Optional[object] = None
```

> **IMPORTANTE:** Incluir relaciones como `Optional[object]`. Sin ellos, Pydantic lanza `Field required` al serializar.

#### Repository Interface (ABC)

```python
# app/Domain/Repositories/<entidad>_repository.py
from abc import ABC, abstractmethod
from typing import List, Optional
from app.Domain.Entities.<entidad> import <Entidad>

class <Entidad>RepositoryABC(ABC):
    @abstractmethod
    def get_all(self) -> List[<Entidad>]: ...
    @abstractmethod
    def get_by_id(self, id: int) -> Optional[<Entidad>]: ...
    @abstractmethod
    def create(self, data: dict) -> <Entidad>: ...
    @abstractmethod
    def delete(self, entity: <Entidad>) -> None: ...
```

#### Database Setup

```python
# app/Infraestructura/database/__init__.py
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv
import os

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

**Nota:** El `.env` debe usar el dialecto psycopg3:
```
DATABASE_URL=postgresql+psycopg://usuario:password@localhost:5432/dbname
```

#### Repository Concreto

```python
# app/Infraestructura/repositories/<entidad>_repository.py
from sqlalchemy.orm import joinedload
from app.Domain.Repositories.<entidad>_repository import <Entidad>RepositoryABC
from app.Domain.Entities.<entidad> import <Entidad>
from app.Infraestructura.database.models.<entidad> import <Entidad> as <Entidad>ORM

class <Entidad>Repository(<Entidad>RepositoryABC):
    def __init__(self, db):
        self.db = db

    def _to_entity(self, orm) -> <Entidad>:
        return <Entidad>(
            id=orm.id,
            # ... mapear campos ...
        )

    def get_all(self):
        query = self.db.query(<Entidad>ORM).options(
            joinedload(<Entidad>ORM.relacion),
        )
        return [self._to_entity(e) for e in query.all()]

    def get_by_id(self, entity_id):
        query = self.db.query(<Entidad>ORM).options(
            joinedload(<Entidad>ORM.relacion),
        ).filter(<Entidad>ORM.id == entity_id)
        orm = query.first()
        return self._to_entity(orm) if orm else None

    def create(self, data):
        orm = <Entidad>ORM(**data)
        self.db.add(orm)
        self.db.commit()
        self.db.refresh(orm)
        return self._to_entity(orm)

    def delete(self, entity):
        orm = self.db.query(<Entidad>ORM).filter(<Entidad>ORM.id == entity.id).first()
        self.db.delete(orm)
        self.db.commit()
```

> **IMPORTANTE:** Usar `joinedload` en `get_all` y `get_by_id`. Sin esto, los objetos vienen `None` y Pydantic lanza `Field required`.

#### Use Case

```python
# app/Application/usecase/<entidad>/listar_<entidades>.py
from app.Domain.Repositories.<entidad>_repository import <Entidad>RepositoryABC

class Listar<Entidades>UseCase:
    def __init__(self, repository: <Entidad>RepositoryABC):
        self.repository = repository

    def execute(self):
        return self.repository.get_all()
```

#### Route (patrón DI)

```python
# app/Presentation/routes/<entidad>.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.Infraestructura.database import get_db
from app.Infraestructura.repositories.<entidad>_repository import <Entidad>Repository
from app.Application.usecase.<entidad>.listar_<entidades> import Listar<Entidades>UseCase

router = APIRouter(prefix="/<entidades>", tags=["<entidades>"])

def get_service(db: Session) -> dict:
    repo = <Entidad>Repository(db)
    return {
        "listar": Listar<Entidades>UseCase(repo),
        "obtener": Obtener<Entidad>UseCase(repo),
        "crear": Crear<Entidad>UseCase(repo),
        "eliminar": Eliminar<Entidad>UseCase(repo),
    }

@router.get("/")
def listar(service=Depends(get_service), db: Session = Depends(get_db)):
    return service["listar"].execute()
```

#### Schema (Pydantic)

```python
# app/Presentation/schemas/<entidad>.py
from pydantic import BaseModel

class <Entidad>Response(BaseModel):
    id: int
    nombre: str
    # ... campos ...

    class Config:
        from_attributes = True
```

### Mapeo de Imports

| Desde | Hacia | Qué se importa |
|-------|-------|----------------|
| Presentation/routes/* | Application/usecase/* | Use case classes |
| Presentation/routes/* | Infraestructura/repositories/* | Repository concreto (para DI) |
| Presentation/routes/* | Presentation/schemas/* | Pydantic schemas |
| Application/usecase/* | Domain/Repositories/* | Interfaces ABC |
| Application/usecase/* | Domain/Entities/* | Dataclasses |
| Infraestructura/repositories/* | Domain/Repositories/* | ABCs (herencia) |
| Infraestructura/repositories/* | Infraestructura/database/* | ORM models, engine, session |

### Errores Comunes del Backend

| Error | Causa | Solución |
|-------|-------|----------|
| Pydantic `Field required` | Relaciones `None` en entity | `Optional[object]` en dataclass + `joinedload` |
| Import circular | Domain importa Infraestructura | Domain solo importa sus propios módulos |
| `DetachedInstanceError` al acceder a un campo | La sesión se cerró antes de leer la relación | Serializar dentro de la sesión, o usar `joinedload` y mapear a entity antes de cerrar |
| `MissingGreenlet` | Acceso lazy a una relación fuera del contexto de la sesión | `joinedload` en la query, nunca acceso lazy diferido |

---

## Frontend — React + Vite

### Commands

```bash
pnpm dev       # Vite dev server con HMR (port 5173)
pnpm build     # Build de produccion a dist/
pnpm lint      # ESLint flat config
pnpm preview   # Servir build localmente
```

**Package manager:** pnpm (pnpm-lock.yaml). No usar npm ni yarn.
**TypeScript:** No. Archivos `.js` / `.jsx`.

### API Routing

El cliente API (`src/api/client.js`) usa **URLs relativas**. El dev server de Vite las proxea al backend via `vite.config.js`:

```js
server: {
  proxy: {
    "/auth": "http://127.0.0.1:8000",
    "/productos": "http://127.0.0.1:8000",
  },
}
```

Agregar nuevas rutas aquí si se agregan endpoints nuevos. `.env.example` lista `VITE_API_URL` pero **nada en el fuente lo lee** — el proxy es el mecanismo real. No agregar `baseURL` al cliente axios sin actualizar el proxy.

**Cliente API:**
- `src/api/client.js` exporta `api.get()`, `api.post()`, `api.put()`, `api.patch()`, `api.delete()`
- Todas las requests envían `Content-Type: application/json`
- Para auth, pasar `token` en las opciones de la request

**FastAPI conventions:**
- Login usa OAuth2 con `application/x-www-form-urlencoded` (no JSON) — matching `OAuth2PasswordRequestForm`
- Endpoints protegidos: `Authorization: Bearer {token}`
- Errores del backend en `response.data.detail`

### Auth Pattern

- `src/context/AuthContext.jsx` envuelve la app con `AuthProvider` (en `src/main.jsx`)
- `useAuth()` expone: `token`, `username`, `error`, `cargando`, `login()`, `logout()`, `registrar()`
- Token en `localStorage`. Helper `token()` en `client.js`
- Páginas protegidas verifican `token` y redirigen a `/` si no existe

### Linting

ESLint flat config (`eslint.config.js`):
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
- Ignora `dist/`

### Convenciones del Frontend

- UI en español (variables, textos, mensajes de error)
- Componentes funcionales con hooks. No class components
- State local con `useState`, side effects con `useEffect`
- Navegación con `useNavigate()` de react-router-dom
- Estilos en `src/index.css` (CSS global, no CSS modules ni Tailwind salvo que se agregue)

---

## Desarrollo

### Setup

1. `cp .env.example .env` y configurar variables (DATABASE_URL, SECRET_KEY, etc.)
2. Backend:
   ```bash
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000
   ```
3. Frontend:
   ```bash
   cd frontend
   pnpm install
   pnpm dev
   ```

### Orden de Verificación

```text
CONTEXT.md → lint → tests → migraciones → variables → CORS → auth → schemas → estados de interfaz
```

```bash
# Backend
uvicorn app.main:app --reload --port 8000

# Frontend (en otra terminal)
cd frontend && pnpm dev

# Lint
cd frontend && pnpm lint
```

Antes de todo lo anterior: leer `CONTEXT.md`. Es la sección "Estado del Proyecto" de esta guía la que explica su formato y mantenimiento.

---

## Deployment

- **Backend:** Railway con Docker (ver `railway.toml` + `Dockerfile`)
- **Frontend:** Vercel con rewrites para proxy `/api/*` a Railway
- Nunca asumir auto-deploy — verificar configuración de la plataforma
- Variables sensibles en el dashboard de la plataforma, nunca en el repo

---

## Testing

- **Backend:** pytest + httpx (async) o FastAPI TestClient
- **Frontend:** Vitest + React Testing Library (recomendado, no configurado por defecto)
- **Naming:** `test_<metodo>_<escenario>_<resultado>`

---

## Estado del Proyecto — `CONTEXT.md`

Para no reconstruir el contexto en cada sesión. Leerlo **antes** de explorar el código: dice qué se está construyendo, qué falta y qué quedó a medias, y toma menos tiempo que un barrido de `git log` más la estructura de carpetas.

Se actualiza **al terminar cada tarea**. Actualizado solo al inicio, describe la intención en lugar de la realidad.

```markdown
# CONTEXT — <Nombre del proyecto>

Última actualización: <AAAA-MM-DD>

## Qué es
<Una o dos frases. Qué problema resuelve y para quién.>

## Stack
- Backend: FastAPI, SQLAlchemy, PostgreSQL (Clean Architecture)
  - Fijar la versión de SQLAlchemy en `requirements.txt` y anotarla aquí. Los ejemplos
    de la guía usan `declarative_base` y `db.query()`, que es estilo 1.4 y sigue
    funcionando en 2.0; no mezclar estilos dentro del proyecto.
- Frontend: React 19 + Vite 8 (JavaScript, no TypeScript)
- Deploy: Railway (API) + Vercel (frontend)

## Modelo de datos
| Entidad | Campo público | Estados | Relaciones | Notas |
|---------|---------------|---------|-------------|-------|
| Producto | Codigo       | —       | 1-N Detalle  |       |

Las relaciones van tipadas `Optional[object]` y se cargan con `joinedload`, o Pydantic lanza `Field required`.

## Endpoints
| Método | Ruta | Auth | Notas |
|--------|------|------|-------|
| POST   | /api/auth/login | No | OAuth2 form-urlencoded, no JSON |
| GET    | /api/productos  | JWT | |

## Decisiones
- <Decisión> — <por qué>. Alternativa descartada: <qué>.

## Estado de funcionalidades
| Funcionalidad | Estado | Notas |
|---------------|--------|-------|
| Auth JWT      | Completo | Probado en `pytest` |
| CRUD productos | En curso | Falta `joinedload` en Detalle |
| Deploy          | Pendiente | Railway sin healthcheck |

## Pendiente inmediato
1. <Lo siguiente a hacer, en orden. Sin esto la sesión anterior se perdió.>

## Última tarea
- **Qué:** <qué se hizo>
- **Archivos:** <rutas tocadas>
- **Verificado:** <comando ejecutado + resultado>
- **Sin verificar:** <lo que quedó solo compilando>

## Decisiones pendientes
- <Pregunta abierta que requiere respuesta del usuario>
```

Reglas de mantenimiento:

- **"Verificado" significa ejecutado.** Anotar `pytest` sin correrlo es peor que dejarlo vacío: la sesión siguiente lo toma como verificado.
- **"Pendiente inmediato" no puede estar vacío.** Es el campo que evita perder el hilo entre sesiones.
- **Sin secretos.** Ni siquiera en ejemplos copiados de un `.env` real.
- **No duplicar lo que el código ya dice.** Una tabla de endpoints desincronizada miente; actualizar la fila cuando cambie el código.
- **Truncado por tamaño.** Pasadas ~150 líneas, `CONTEXT.md` está haciendo de changelog. El historial va al `git log`.

Se crea junto con la estructura inicial del proyecto. No se genera solo.

---

## Checklist Rápido

- [ ] Capas de Clean Architecture respetadas (Domain sin imports de otras capas)
- [ ] Entidades como `dataclasses` puras
- [ ] Relaciones `Optional[object]` + `joinedload`
- [ ] Repositorios: ABC en Domain, implementación en Infraestructura
- [ ] Use cases: 1 clase por operación CRUD
- [ ] Schemas Pydantic separados de las entidades
- [ ] Login OAuth2 `form-urlencoded`
- [ ] `DATABASE_URL` con dialecto `postgresql+psycopg://`
- [ ] Proxy de Vite actualizado para cada ruta nueva
- [ ] Secrets fuera del repo
- [ ] Tests backend (pytest) + frontend (Vitest) configurados
- [ ] `CONTEXT.md` creado en la raíz y actualizado tras la última tarea
- [ ] Deploy configurado (Railway + Vercel)
