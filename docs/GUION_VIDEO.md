# Guion para el video de presentación (Kaltura)

Duración sugerida: **8 a 10 minutos**. Antes de grabar: `npm run dev` funcionando, el editor abierto en el proyecto, el navegador en <http://localhost:5173> y la pestaña Network de las herramientas de desarrollador (F12) lista.

## 1. Introducción (30 s)
- Tu nombre, la asignatura (Desarrollo Frontend II, PFY2202) y el caso: la biblioteca "Lecturas para Todos" necesita visualizar préstamos y disponibilidad.
- Qué hace el sistema: solo consulta (sin login, sin crear/editar/eliminar).

## 2. Arquitectura (1 min)
- Mostrar la estructura de carpetas: `backend/` (mock) y `frontend/` (React + Tailwind).
- Explicar: el frontend consume **REST** para usuarios y géneros, y **GraphQL** para los libros por género. Vite redirige `/api` y `/graphql` al puerto 4000 (`vite.config.mjs`).

## 3. Demostración en vivo — requisito a) Usuarios y préstamos (2 min)
- Pestaña **Usuarios y préstamos**: mostrar una tarjeta con título, autor, ISBN, fecha de préstamo y de devolución, y el estado (Prestado / Devuelto).
- Mostrar un usuario sin préstamos (Javiera Morales) y usar el buscador.
- En **Network** (F12): señalar la llamada `GET /api/users` y su respuesta JSON.
- Código: `services/api.js` (`getUsersWithLoans`), `store/usersSlice.js` (thunk `fetchUsers`), `pages/UsersPage.jsx`, `components/UserCard.jsx` y `LoanItem.jsx`.

## 4. Demostración en vivo — requisito b) Libros por género (2 min 30 s)
- Pestaña **Libros por género**: cambiar de género. En *Novela* mostrar que hay **10 tarjetas** aunque existen 12 libros.
- Mostrar en una tarjeta: copias totales, prestadas y disponibles, y los usuarios con copias prestadas (*Cien años de soledad*: 0 disponibles).
- En **Network**: señalar la petición `POST /graphql`, su `query` y `variables` (`genre`, `limit: 10`) y la respuesta.
- Código: `services/queries.js`, `getBooksByGenre` en `api.js`, `store/booksSlice.js`, `BooksPage`, `GenreFilter`, `BookList`, `BookCard`.

## 4b. React Router y Redux (1 min 30 s)
- `main.jsx`: `Provider` (Redux) y `BrowserRouter`. `App.jsx`: rutas `/usuarios`, `/libros`, `/libros/:genre` y redirecciones.
- En el navegador: cambiar de pestaña y de género mostrando cómo cambia la URL; entrar directo a `/libros/Historia`.
- `store/`: estado (`idle/loading/succeeded/failed`) de usuarios y de libros por género; abrir las Redux DevTools no es necesario.

## 5. Backend mock (1 min)
- `backend/src/data.js` (datos), `services.js` (cálculo de copias disponibles y límite de 10), `schema.js` (esquema GraphQL), `app.js` (rutas REST).
- Abrir <http://localhost:4000/api/users> en el navegador.

## 6. Pruebas (2 min)
- Terminal: `npm run test:unit` → mostrar pruebas aprobadas y el **porcentaje de cobertura (> 70 %)**; abrir `frontend/coverage/unit/index.html` si hay tiempo.
- Explicar brevemente una prueba (por ejemplo `BookCard` o `UsersPage` con el servicio simulado con `jest.mock`).
- Terminal: `npm run test:e2e` (o `npm run cy:open`) → mostrar la ejecución de Cypress y el **porcentaje de cobertura e2e (> 50 %)**.

## 7. Cierre (30 s)
- Resumen de requisitos cumplidos y mención de la entrega: ZIP con el código y repositorio público en GitHub.

> Consejo: ensaya una vez completo; si alguna prueba tarda, deja la cobertura ya generada abierta en el navegador para no perder tiempo en la grabación.
