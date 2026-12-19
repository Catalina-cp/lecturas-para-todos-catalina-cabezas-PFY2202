# Lecturas para Todos

Sistema web de consulta para la biblioteca **"Lecturas para Todos"**: permite ver qué usuarios tienen libros en préstamo y explorar los libros por género con su disponibilidad de copias.

Evaluación Final Transversal — Desarrollo Frontend II (PFY2202), Semana 9.

## Tecnologías

| Capa | Tecnologías |
| --- | --- |
| Frontend | HTML, JavaScript, CSS, React 18, **React Router 6**, **Redux Toolkit + React Redux**, Tailwind CSS, Vite |
| Backend (mock) | Node.js, Express, datos en memoria |
| Comunicación | **REST** (usuarios y géneros) y **GraphQL** (libros por género) |
| Pruebas unitarias | Jest + React Testing Library |
| Pruebas end-to-end | Cypress (con cobertura vía `@cypress/code-coverage`) |

## Requisitos del caso y dónde se cumplen

| Requisito | Implementación |
| --- | --- |
| Ver usuarios con los libros que tienen en préstamo (nombre, título, autor, ISBN, fechas de préstamo y devolución) | `GET /api/users` → Redux `fetchUsers` → `UsersPage`, `UserCard`, `LoanItem` |
| Filtrar libros por género, máximo 10 por género | `GET /api/genres` + GraphQL `booksByGenre(genre, limit)` → `BooksPage`, `GenreFilter`, `BookList`. El límite se aplica en el backend (`MAX_BOOKS_PER_GENRE`) |
| Por libro: copias prestadas y disponibles, detalle (título, autor, ISBN) y usuarios con copias prestadas | `BookCard` (campos `borrowedCopies`, `availableCopies`, `borrowers`) |
| React Router y React Redux | Rutas `/usuarios`, `/libros` y `/libros/:genre` en `App.jsx` (`BrowserRouter` en `main.jsx`); estado global en `src/store` (`usersSlice`, `booksSlice`, `Provider` en `main.jsx`) |
| Framework CSS responsivo | Tailwind CSS (`tailwind.config.cjs`); las tarjetas pasan de 1 a 2 columnas con `md:grid-cols-2` |
| Backend mock consumido por REST y GraphQL | `backend/` (`/api/users`, `/api/genres`, `/graphql`) |
| Sin login, entra directo a la página principal | `App.jsx` (la primera vista es "Usuarios y préstamos") |
| Solo lectura (sin crear, modificar ni eliminar) | El backend solo expone `GET` y queries GraphQL; no hay mutaciones |
| Diseño definido por el alumno | Paleta verde "brand", logo SVG y nombre propios (`Header.jsx`, `tailwind.config.cjs`) |
| Cobertura unitaria > 70 % | Jest con umbral global de 75 % (`jest.config.cjs`) |
| Cobertura e2e > 50 % | Cypress + `vite-plugin-istanbul`; verificación con `npm run test:e2e` (mínimo 50 %) |

> Los datos son de ejemplo: los títulos y autores son reales, pero los **ISBN son ficticios** y los usuarios son inventados. El género *Novela* tiene 12 libros a propósito, para demostrar el límite de 10.

## Estructura

```
lecturas-para-todos/
├── backend/                 # Backend mock
│   ├── server.js            # Arranque (puerto 4000)
│   ├── src/data.js          # Libros, usuarios y préstamos de ejemplo
│   ├── src/services.js      # Lógica: copias disponibles, límite de 10, etc.
│   ├── src/schema.js        # Esquema GraphQL
│   ├── src/app.js           # Rutas REST + /graphql
│   └── test/                # Pruebas de la lógica del backend (node:test)
├── frontend/
│   ├── src/
│   │   ├── components/      # Header, Tabs, UserCard, LoanItem, BookCard, GenreFilter…
│   │   ├── pages/           # UsersPage, BooksPage
│   │   ├── store/           # Redux: usersSlice, booksSlice, index (configureStore)
│   │   ├── services/        # api.js (REST + GraphQL) y queries.js
│   │   ├── utils/formatDate.js
│   │   └── __tests__/       # Pruebas unitarias (Jest + RTL)
│   ├── cypress/e2e/         # Pruebas end-to-end
│   ├── jest.config.cjs · cypress.config.cjs · vite.config.mjs · tailwind.config.cjs
├── docs/
│   ├── GUION_VIDEO.md       # Guion para la presentación en Kaltura
│   └── CHECKLIST_ENTREGA.md
└── package.json             # Scripts para ejecutar todo desde la raíz
```

## Cómo ejecutarlo

Requisitos: **Node.js 18 o superior**.

```bash
# 1. Instalar dependencias (raíz, backend y frontend)
npm run install:all

# 2. Levantar backend mock (4000) y frontend (5173) a la vez
npm run dev
```

Abrir <http://localhost:5173>.

Para ver la comunicación con el backend directamente:

- REST: <http://localhost:4000/api/users> y <http://localhost:4000/api/genres>
- GraphQL (POST a `http://localhost:4000/graphql`):

```graphql
{ booksByGenre(genre: "Novela", limit: 10) { title availableCopies borrowers { name } } }
```

## Pruebas

```bash
npm run test:unit   # Jest + RTL con reporte de cobertura (coverage/unit/index.html)
npm run test:e2e    # Levanta backend y frontend, corre Cypress y verifica cobertura e2e >= 50 %
npm run test:api    # Pruebas de la lógica del backend
npm run cy:open     # Cypress en modo interactivo (backend y frontend deben estar corriendo: npm run dev)
```

El reporte de cobertura e2e queda en `frontend/coverage/e2e/index.html`.

## Estado de verificación

Antes de grabar el video, ejecuta `npm run test:unit` y `npm run test:e2e` y anota los porcentajes que te entreguen: son los que debes mostrar en la presentación.
