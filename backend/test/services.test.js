import { test } from 'node:test';
import assert from 'node:assert/strict';
import { books, loans } from '../src/data.js';
import {
  getGenres,
  getUsersWithLoans,
  getBooksByGenre,
  MAX_BOOKS_PER_GENRE,
} from '../src/services.js';

test('getGenres devuelve los géneros únicos y ordenados', () => {
  assert.deepEqual(getGenres(), ['Ciencia ficción', 'Fantasía', 'Historia', 'Misterio', 'Novela']);
});

test('getUsersWithLoans incluye usuario, libro (título, autor, ISBN) y fechas', () => {
  const users = getUsersWithLoans();
  const camila = users.find((u) => u.name === 'Camila Rojas');
  assert.ok(camila);
  assert.equal(camila.loans.length, 3);
  const [first] = camila.loans;
  assert.deepEqual(Object.keys(first.book).sort(), ['author', 'id', 'isbn', 'title']);
  assert.match(first.loanDate, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(first.returnDate, /^\d{4}-\d{2}-\d{2}$/);
});

test('hay al menos un usuario sin préstamos', () => {
  assert.ok(getUsersWithLoans().some((u) => u.loans.length === 0));
});

test('nunca se devuelven más de 10 libros por género', () => {
  const totalNovela = books.filter((b) => b.genre === 'Novela').length;
  assert.ok(totalNovela > MAX_BOOKS_PER_GENRE, 'los datos deben tener más de 10 libros de Novela');
  assert.equal(getBooksByGenre('Novela').length, 10);
  assert.equal(getBooksByGenre('Novela', 50).length, 10);
  assert.equal(getBooksByGenre('Novela', 3).length, 3);
});

test('el género se busca sin distinguir mayúsculas ni tildes', () => {
  assert.equal(getBooksByGenre('fantasia').length, getBooksByGenre('Fantasía').length);
  assert.ok(getBooksByGenre('FANTASÍA').length > 0);
});

test('un género inexistente devuelve lista vacía', () => {
  assert.deepEqual(getBooksByGenre('Cocina'), []);
});

test('copias prestadas + disponibles = total, y nunca hay disponibles negativas', () => {
  for (const genre of getGenres()) {
    for (const book of getBooksByGenre(genre)) {
      assert.equal(book.borrowedCopies + book.availableCopies, book.totalCopies, book.title);
      assert.ok(book.availableCopies >= 0, `${book.title} tiene copias disponibles negativas`);
      assert.equal(book.borrowers.length, book.borrowedCopies);
    }
  }
});

test('los usuarios de un libro son solo quienes tienen préstamos ACTIVOS', () => {
  const [cien] = getBooksByGenre('Novela');
  assert.equal(cien.title, 'Cien años de soledad');
  assert.equal(cien.borrowedCopies, 3);
  assert.equal(cien.availableCopies, 0);
  assert.deepEqual(
    cien.borrowers.map((b) => b.name).sort(),
    ['Camila Rojas', 'Matías González', 'Sebastián Soto'].sort(),
  );
});

test('los préstamos devueltos no cuentan como copias prestadas', () => {
  const sapiens = getBooksByGenre('Historia').find((b) => b.title.startsWith('Sapiens'));
  assert.equal(sapiens.borrowedCopies, 0);
  assert.equal(sapiens.availableCopies, sapiens.totalCopies);
  assert.ok(loans.some((l) => l.bookId === sapiens.id && l.status === 'DEVUELTO'));
});

test('los ISBN son únicos', () => {
  assert.equal(new Set(books.map((b) => b.isbn)).size, books.length);
});
