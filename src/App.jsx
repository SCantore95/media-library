import { useEffect, useRef, useState } from 'react';
import { MediaCard } from './components/MediaCard';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { MediaModal } from './components/MediaModal';
import { contentItems, getMediaItems } from './data/contentItems';

function App() {
  const [items, setItems] = useState(contentItems);
  const [isLocal, setIsLocal] = useState(false);

  const [selectedMedia, setSelectedMedia] = useState(null);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef(null);
  const [filter, setFilter] = useState('Tutti');

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await getMediaItems();
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setItems(data);
          setIsLocal(false);
        }
      } catch (error) {
        console.warn('API non disponibile, uso i dati locali:', error);
        if (!cancelled) {
          setItems(contentItems);
          setIsLocal(true);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const categories = ['Tutti', ...new Set(items.map((i) => i.category))];

  const visibleItems = items.filter((item) => {
    const matchCategory = filter === 'Tutti' || item.category === filter;
    const matchQuery = item.title.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <div className="relative isolate min-h-screen bg-[#09090b] p-6 sm:p-8">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="mx-auto max-w-7xl">
        <div className="relative mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            La mia
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              {' '}Libreria
            </span>
          </h1>
          {isLocal && (
            <span className="mt-2 inline-block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-sm font-medium text-transparent">
              Dati locali
            </span>
          )}
        </div>

        <div className="mb-8 flex flex-col items-center gap-4">
          <SearchBar value={query} onChange={setQuery} inputRef={searchInputRef} />
          {isLocal && (
            <FilterBar activeFilter={filter} onFilterChange={setFilter} categories={categories} />
          )}
        </div>

        {visibleItems.length === 0 ? (
          <p className="text-center text-gray-400">Nessun risultato per "{query}".</p>
        ) : visibleItems.length === 1 ? (
          <div className="flex justify-center">
            <div className="w-full max-w-xs sm:max-w-sm">
              <MediaCard
                {...visibleItems[0]}
                onClick={() => setSelectedMedia(visibleItems[0])}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => (
              <MediaCard
                key={item.id}
                {...item}
                onClick={() => setSelectedMedia(item)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedMedia && (
        <MediaModal
          media={selectedMedia}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </div>
  );
}

export default App;
