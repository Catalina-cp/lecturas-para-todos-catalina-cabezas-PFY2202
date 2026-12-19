export default function Header() {
  return (
    <header className="bg-brand-700 text-white shadow">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-9 w-9 shrink-0 text-amber-300"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5z" />
          <path d="M4 20a2 2 0 0 0 2 2h13v-4" />
          <path d="M9 8h6" />
        </svg>
        <div>
          <h1 className="font-serif text-2xl font-bold leading-tight">Lecturas para Todos</h1>
          <p className="text-sm text-brand-100">Préstamos y disponibilidad de la biblioteca</p>
        </div>
      </div>
    </header>
  );
}
