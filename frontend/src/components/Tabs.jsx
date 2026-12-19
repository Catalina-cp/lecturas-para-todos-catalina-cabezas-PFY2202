import { NavLink } from 'react-router-dom';

export const VIEWS = [
  { id: 'usuarios', label: 'Usuarios y préstamos', to: '/usuarios' },
  { id: 'libros', label: 'Libros por género', to: '/libros' },
];

// NavLink marca con aria-current="page" el enlace de la ruta activa
// (también cuando la ruta es /libros/Novela).
export default function Tabs() {
  return (
    <nav aria-label="Secciones" className="flex gap-2 border-b border-stone-300">
      {VIEWS.map((view) => (
        <NavLink
          key={view.id}
          to={view.to}
          data-testid={`tab-${view.id}`}
          className={({ isActive }) =>
            `-mb-px border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`
          }
        >
          {view.label}
        </NavLink>
      ))}
    </nav>
  );
}
