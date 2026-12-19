import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../store/usersSlice';
import UserList from '../components/UserList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function UsersPage() {
  const dispatch = useDispatch();
  const { items: users, status, error } = useSelector((state) => state.users);
  const [query, setQuery] = useState('');

  // Solo se pide al backend la primera vez: al volver a esta página se reutiliza el estado de Redux.
  useEffect(() => {
    if (status === 'idle') dispatch(fetchUsers());
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') return <Loading label="Cargando usuarios…" />;
  if (status === 'failed') return <ErrorMessage message={error} onRetry={() => dispatch(fetchUsers())} />;

  const term = query.trim().toLowerCase();
  const filtered = users.filter((user) => user.name.toLowerCase().includes(term));

  return (
    <div>
      <div className="mb-4">
        <label htmlFor="user-search" className="mb-1 block text-sm font-medium text-stone-700">
          Buscar usuario
        </label>
        <input
          id="user-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Nombre del usuario"
          className="w-full rounded border border-stone-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 md:w-80"
        />
      </div>
      <UserList users={filtered} />
    </div>
  );
}
