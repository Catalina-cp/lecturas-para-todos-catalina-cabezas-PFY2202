export default function GenreFilter({ genres, selected, onSelect }) {
  return (
    <div role="group" aria-label="Filtrar por género" className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const isSelected = genre === selected;
        return (
          <button
            key={genre}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(genre)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              isSelected
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-stone-300 bg-white text-stone-700 hover:border-brand-500'
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
