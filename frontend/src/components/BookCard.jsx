import { formatDate } from '../utils/formatDate';

export default function BookCard({ book }) {
  const noneAvailable = book.availableCopies === 0;

  return (
    <article
      data-testid="book-card"
      aria-label={`Libro ${book.title}`}
      className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm"
    >
      <h3 className="font-serif text-lg font-bold text-brand-700">{book.title}</h3>
      <p className="text-sm text-stone-600">{book.author}</p>
      <p className="text-xs text-stone-500">ISBN: {book.isbn}</p>

      <ul aria-label="Copias" className="mt-3 flex flex-wrap gap-2 text-sm">
        <li className="rounded bg-stone-100 px-2 py-1">Total: {book.totalCopies}</li>
        <li className="rounded bg-amber-100 px-2 py-1 text-amber-900">
          Prestadas: {book.borrowedCopies}
        </li>
        <li
          data-testid="available-copies"
          className={`rounded px-2 py-1 font-semibold ${
            noneAvailable ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          Disponibles: {book.availableCopies}
        </li>
      </ul>

      <h4 className="mt-4 text-sm font-semibold text-stone-700">Usuarios con copias prestadas</h4>
      {book.borrowers.length === 0 ? (
        <p className="mt-1 text-sm text-stone-500">Sin copias prestadas actualmente.</p>
      ) : (
        <ul className="mt-1 space-y-1 text-sm">
          {book.borrowers.map((borrower, index) => (
            <li key={`${borrower.userId}-${borrower.loanDate}-${index}`}>
              <span className="font-medium text-stone-900">{borrower.name}</span>{' '}
              <span className="text-stone-500">
                Desde {formatDate(borrower.loanDate)} hasta {formatDate(borrower.returnDate)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
