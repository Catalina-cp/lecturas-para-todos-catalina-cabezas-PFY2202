import { books, users, loans } from './data.js';

export const MAX_BOOKS_PER_GENRE = 10;

const normalize = (text) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

const bookById = new Map(books.map((book) => [book.id, book]));
const userById = new Map(users.map((user) => [user.id, user]));

const activeLoansOf = (bookId) =>
  loans.filter((loan) => loan.bookId === bookId && loan.status === 'ACTIVO');

/** Géneros disponibles, ordenados alfabéticamente (REST: GET /api/genres). */
export function getGenres() {
  return [...new Set(books.map((book) => book.genre))].sort((a, b) => a.localeCompare(b, 'es'));
}

/** Usuarios con sus préstamos y el detalle del libro (REST: GET /api/users). */
export function getUsersWithLoans() {
  return users.map((user) => ({
    ...user,
    loans: loans
      .filter((loan) => loan.userId === user.id)
      .map(({ id, loanDate, returnDate, status, bookId }) => {
        const { title, author, isbn } = bookById.get(bookId);
        return { id, loanDate, returnDate, status, book: { id: bookId, title, author, isbn } };
      }),
  }));
}

/**
 * Libros de un género (GraphQL: booksByGenre). Nunca devuelve más de
 * MAX_BOOKS_PER_GENRE libros, aunque se pida un límite mayor.
 */
export function getBooksByGenre(genre, limit = MAX_BOOKS_PER_GENRE) {
  const safeLimit =
    Number.isInteger(limit) && limit > 0 ? Math.min(limit, MAX_BOOKS_PER_GENRE) : MAX_BOOKS_PER_GENRE;

  return books
    .filter((book) => normalize(book.genre) === normalize(genre))
    .slice(0, safeLimit)
    .map((book) => {
      const active = activeLoansOf(book.id);
      return {
        ...book,
        borrowedCopies: active.length,
        availableCopies: book.totalCopies - active.length,
        borrowers: active.map((loan) => ({
          userId: loan.userId,
          name: userById.get(loan.userId).name,
          loanDate: loan.loanDate,
          returnDate: loan.returnDate,
        })),
      };
    });
}
