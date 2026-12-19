// Datos de ejemplo (mock) de la biblioteca "Lecturas para Todos".
// Los títulos y autores son reales; los ISBN son FICTICIOS (prefijo 978-956 con dígito
// verificador válido) y los usuarios son personas inventadas.

function isbn13(n) {
  const base = `978956${String(n).padStart(6, '0')}`; // 12 dígitos
  const sum = [...base].reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0);
  const check = (10 - (sum % 10)) % 10;
  return `${base.slice(0, 3)}-${base.slice(3, 6)}-${base.slice(6, 11)}-${base.slice(11)}-${check}`;
}

// [título, autor, género, copias totales]
const rawBooks = [
  // Novela (12 libros: sirve para demostrar el máximo de 10 por género)
  ['Cien años de soledad', 'Gabriel García Márquez', 'Novela', 3],
  ['La casa de los espíritus', 'Isabel Allende', 'Novela', 2],
  ['Pedro Páramo', 'Juan Rulfo', 'Novela', 1],
  ['Rayuela', 'Julio Cortázar', 'Novela', 2],
  ['La ciudad y los perros', 'Mario Vargas Llosa', 'Novela', 2],
  ['El túnel', 'Ernesto Sabato', 'Novela', 1],
  ['Los detectives salvajes', 'Roberto Bolaño', 'Novela', 2],
  ['Eva Luna', 'Isabel Allende', 'Novela', 2],
  ['La tregua', 'Mario Benedetti', 'Novela', 1],
  ['Ensayo sobre la ceguera', 'José Saramago', 'Novela', 2],
  ['El amor en los tiempos del cólera', 'Gabriel García Márquez', 'Novela', 3],
  ['Nada', 'Carmen Laforet', 'Novela', 1],
  // Ciencia ficción
  ['Dune', 'Frank Herbert', 'Ciencia ficción', 3],
  ['Fundación', 'Isaac Asimov', 'Ciencia ficción', 2],
  ['Neuromante', 'William Gibson', 'Ciencia ficción', 1],
  ['Fahrenheit 451', 'Ray Bradbury', 'Ciencia ficción', 3],
  ['1984', 'George Orwell', 'Ciencia ficción', 4],
  ['Solaris', 'Stanisław Lem', 'Ciencia ficción', 1],
  ['La mano izquierda de la oscuridad', 'Ursula K. Le Guin', 'Ciencia ficción', 2],
  ['Ubik', 'Philip K. Dick', 'Ciencia ficción', 1],
  // Fantasía
  ['El hobbit', 'J. R. R. Tolkien', 'Fantasía', 4],
  ['El nombre del viento', 'Patrick Rothfuss', 'Fantasía', 2],
  ['Un mago de Terramar', 'Ursula K. Le Guin', 'Fantasía', 1],
  ['El león, la bruja y el armario', 'C. S. Lewis', 'Fantasía', 2],
  ['American Gods', 'Neil Gaiman', 'Fantasía', 2],
  ['El imperio final', 'Brandon Sanderson', 'Fantasía', 3],
  ['Juego de tronos', 'George R. R. Martin', 'Fantasía', 3],
  // Misterio
  ['Asesinato en el Orient Express', 'Agatha Christie', 'Misterio', 2],
  ['Y no quedó ninguno', 'Agatha Christie', 'Misterio', 3],
  ['El sabueso de los Baskerville', 'Arthur Conan Doyle', 'Misterio', 2],
  ['El nombre de la rosa', 'Umberto Eco', 'Misterio', 1],
  ['Los hombres que no amaban a las mujeres', 'Stieg Larsson', 'Misterio', 2],
  ['El halcón maltés', 'Dashiell Hammett', 'Misterio', 1],
  // Historia
  ['Sapiens: de animales a dioses', 'Yuval Noah Harari', 'Historia', 4],
  ['Armas, gérmenes y acero', 'Jared Diamond', 'Historia', 2],
  ['SPQR: una historia de la antigua Roma', 'Mary Beard', 'Historia', 1],
  ['Breve historia del mundo', 'Ernst H. Gombrich', 'Historia', 2],
  ['Las venas abiertas de América Latina', 'Eduardo Galeano', 'Historia', 2],
  ['Historia de la guerra del Peloponeso', 'Tucídides', 'Historia', 1],
];

export const books = rawBooks.map(([title, author, genre, totalCopies], i) => ({
  id: `b${i + 1}`,
  isbn: isbn13(i + 1),
  title,
  author,
  genre,
  totalCopies,
}));

export const users = [
  { id: 'u1', name: 'Camila Rojas', email: 'camila.rojas@example.com' },
  { id: 'u2', name: 'Matías González', email: 'matias.gonzalez@example.com' },
  { id: 'u3', name: 'Valentina Muñoz', email: 'valentina.munoz@example.com' },
  { id: 'u4', name: 'Sebastián Soto', email: 'sebastian.soto@example.com' },
  { id: 'u5', name: 'Francisca Contreras', email: 'francisca.contreras@example.com' },
  { id: 'u6', name: 'Diego Fuentes', email: 'diego.fuentes@example.com' },
  { id: 'u7', name: 'Javiera Morales', email: 'javiera.morales@example.com' }, // sin préstamos
  { id: 'u8', name: 'Nicolás Araya', email: 'nicolas.araya@example.com' },
];

// status ACTIVO: returnDate = fecha de devolución prevista.
// status DEVUELTO: returnDate = fecha en que se devolvió.
export const loans = [
  { id: 'l1', userId: 'u1', bookId: 'b1', loanDate: '2026-12-10', returnDate: '2026-12-24', status: 'ACTIVO' },
  { id: 'l2', userId: 'u1', bookId: 'b13', loanDate: '2026-12-12', returnDate: '2026-12-26', status: 'ACTIVO' },
  { id: 'l3', userId: 'u1', bookId: 'b34', loanDate: '2026-11-05', returnDate: '2026-11-19', status: 'DEVUELTO' },
  { id: 'l4', userId: 'u2', bookId: 'b1', loanDate: '2026-12-08', returnDate: '2026-12-22', status: 'ACTIVO' },
  { id: 'l5', userId: 'u2', bookId: 'b21', loanDate: '2026-12-14', returnDate: '2026-12-28', status: 'ACTIVO' },
  { id: 'l6', userId: 'u3', bookId: 'b3', loanDate: '2026-12-05', returnDate: '2026-12-19', status: 'ACTIVO' },
  { id: 'l7', userId: 'u3', bookId: 'b28', loanDate: '2026-11-20', returnDate: '2026-12-04', status: 'DEVUELTO' },
  { id: 'l8', userId: 'u4', bookId: 'b1', loanDate: '2026-12-15', returnDate: '2026-12-29', status: 'ACTIVO' },
  { id: 'l9', userId: 'u4', bookId: 'b17', loanDate: '2026-12-11', returnDate: '2026-12-25', status: 'ACTIVO' },
  { id: 'l10', userId: 'u5', bookId: 'b17', loanDate: '2026-12-02', returnDate: '2026-12-16', status: 'ACTIVO' },
  { id: 'l11', userId: 'u5', bookId: 'b6', loanDate: '2026-12-09', returnDate: '2026-12-23', status: 'ACTIVO' },
  { id: 'l12', userId: 'u5', bookId: 'b22', loanDate: '2026-11-10', returnDate: '2026-11-24', status: 'DEVUELTO' },
  { id: 'l13', userId: 'u6', bookId: 'b31', loanDate: '2026-12-13', returnDate: '2026-12-27', status: 'ACTIVO' },
  { id: 'l14', userId: 'u6', bookId: 'b14', loanDate: '2026-12-03', returnDate: '2026-12-17', status: 'ACTIVO' },
  { id: 'l15', userId: 'u8', bookId: 'b2', loanDate: '2026-12-06', returnDate: '2026-12-20', status: 'ACTIVO' },
  { id: 'l16', userId: 'u8', bookId: 'b38', loanDate: '2026-11-25', returnDate: '2026-12-09', status: 'DEVUELTO' },
  { id: 'l17', userId: 'u2', bookId: 'b11', loanDate: '2026-12-01', returnDate: '2026-12-15', status: 'DEVUELTO' },
  { id: 'l18', userId: 'u8', bookId: 'b17', loanDate: '2026-12-07', returnDate: '2026-12-21', status: 'ACTIVO' },
];
