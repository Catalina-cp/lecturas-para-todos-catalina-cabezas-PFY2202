import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooksByGenre } from '../store/booksSlice';
import BookCard from './BookCard';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';

export default function BookList({ genre }) {
  const dispatch = useDispatch();
  const entry = useSelector((state) => state.books.byGenre[genre]);

  // Cada vez que cambia el género se consulta GraphQL.
  useEffect(() => {
    dispatch(fetchBooksByGenre(genre));
  }, [dispatch, genre]);

  if (!entry || entry.status === 'loading') return <Loading label={`Cargando libros de ${genre}…`} />;
  if (entry.status === 'failed') {
    return <ErrorMessage message={entry.error} onRetry={() => dispatch(fetchBooksByGenre(genre))} />;
  }

  const books = entry.items;
  if (books.length === 0) {
    return <p className="py-8 text-center text-stone-500">No hay libros en el género {genre}.</p>;
  }

  return (
    <div>
      <p className="mb-3 text-sm text-stone-500">
        Mostrando {books.length} {books.length === 1 ? 'libro' : 'libros'} de {genre} (máximo 10 por género).
      </p>
      <ul className="grid gap-4 md:grid-cols-2">
        {books.map((book) => (
          <li key={book.id}>
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    </div>
  );
}
