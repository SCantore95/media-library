export function SearchBar({ value, onChange, inputRef }) {
  return (
<div className="relative mx-auto w-full max-w-md">
        <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3 text-gray-400">
        <svg className="h-4 w-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
        </svg>
      </span>
      {/*it: input di ricerca con icona a sinistra / en: search input with icon on the left */}
      <input ref={inputRef} type="search" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Cerca nella libreria..." aria-label="Cerca nella libreria"
        className="block w-full rounded-lg border border-gray-300 bg-white p-3 ps-9 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
      />
    </div>
  );
}