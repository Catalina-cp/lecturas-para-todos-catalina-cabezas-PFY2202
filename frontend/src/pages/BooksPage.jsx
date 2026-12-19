import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchGenres } from '../store/booksSlice';
import GenreFilter from '../components/GenreFilter';
import BookList from '../components/BookList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function BooksPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { genre } = useParams(); // /libros/:genre
  const { items: genres, status, error } = useSelector((state) => state.books.genres);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchGenres());
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') return <Loading label="Cargando géneros…" />;
  if (status === 'failed') return <ErrorMessage message={error} onRetry={() => dispatch(fetchGenres())} />;
  if (genres.length === 0) {
    return <p className="py-8 text-center text-stone-500">No hay géneros disponibles.</p>;
  }

  // Sin género en la URL se muestra el primero.
  const activeGenre = genre ?? genres[0];

  return (
    <div className="space-y-4">
      <GenreFilter
        genres={genres}
        selected={activeGenre}
        onSelect={(selected) => navigate(`/libros/${encodeURIComponent(selected)}`)}
      />
      <BookList genre={activeGenre} />
    </div>
  );
}
