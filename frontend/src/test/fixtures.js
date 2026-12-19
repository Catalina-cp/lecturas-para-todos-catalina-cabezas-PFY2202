export const genresFixture = ['Ciencia ficción', 'Novela'];

export const usersFixture = [
  {
    id: 'u1',
    name: 'Camila Rojas',
    email: 'camila.rojas@example.com',
    loans: [
      {
        id: 'l1',
        loanDate: '2026-12-10',
        returnDate: '2026-12-24',
        status: 'ACTIVO',
        book: { id: 'b1', title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-956-00000-1-9' },
      },
      {
        id: 'l3',
        loanDate: '2026-11-05',
        returnDate: '2026-11-19',
        status: 'DEVUELTO',
        book: { id: 'b34', title: 'Sapiens: de animales a dioses', author: 'Yuval Noah Harari', isbn: '978-956-00003-4-2' },
      },
    ],
  },
  { id: 'u7', name: 'Javiera Morales', email: 'javiera.morales@example.com', loans: [] },
];

export const booksFixture = [
  {
    id: 'b1',
    isbn: '978-956-00000-1-9',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    genre: 'Novela',
    totalCopies: 3,
    borrowedCopies: 2,
    availableCopies: 1,
    borrowers: [
      { userId: 'u1', name: 'Camila Rojas', loanDate: '2026-12-10', returnDate: '2026-12-24' },
      { userId: 'u2', name: 'Matías González', loanDate: '2026-12-08', returnDate: '2026-12-22' },
    ],
  },
  {
    id: 'b2',
    isbn: '978-956-00000-2-6',
    title: 'La casa de los espíritus',
    author: 'Isabel Allende',
    genre: 'Novela',
    totalCopies: 2,
    borrowedCopies: 0,
    availableCopies: 2,
    borrowers: [],
  },
  {
    id: 'b3',
    isbn: '978-956-00000-3-3',
    title: 'Pedro Páramo',
    author: 'Juan Rulfo',
    genre: 'Novela',
    totalCopies: 1,
    borrowedCopies: 1,
    availableCopies: 0,
    borrowers: [{ userId: 'u3', name: 'Valentina Muñoz', loanDate: '2026-12-05', returnDate: '2026-12-19' }],
  },
];
