export function FilterBar({ activeFilter, onFilterChange, categories }) {
  return (
     <div className="flex flex-wrap gap-2" role="group" aria-label="Filtra per categoria">
      {/*it: cambia il filtro attivo quando viene cliccato./ en: change the active filter when clicked. */}
      {categories.map((category) => {
        const isActive = category === activeFilter;
        return (
          <button key={category} type="button" onClick={() => onFilterChange(category)}
            aria-pressed={isActive}
            className={isActive ? 'rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500'
                : 'rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}