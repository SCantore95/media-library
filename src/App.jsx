import { useEffect, useRef, useState } from 'react';
import { MediaCard } from './components/MediaCard';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { MediaModal } from './components/MediaModal';
import { contentItems,getContentItems, getMediaItems } from './data/contentItems';

function App() {
  //it: stato dell'applicazione per gestire gli item multimediali visualizzati
  //en: application state to manage the displayed multimedia items
  const [items, setItems] = useState(getContentItems());
  //it: indica se i dati visualizzati sono locali o recuperati dalla API
  //en: indicates whether the displayed data is local or retrieved from the API
  const [isLocal, setIsLocal] = useState(false);
  //it: indica l'item multimediale selezionato per la visualizzazione nella modale
  //en: indicates the selected multimedia item for display in the modal
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [query, setQuery] = useState('');
  //it: riferimento all'input di ricerca per impostare il focus iniziale
  //en: reference to the search input to set the initial focus
  const searchInputRef = useRef(null);
  //it: filtro attivo per la categoria degli item multimediali
  //en: active filter for the category of multimedia items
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
          setItems(getContentItems());
          setIsLocal(true);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  //it: genera un array di categorie uniche dagli item multimediali
  //en: generates an array of unique categories from the multimedia items
  const categories = ['Tutti', ...new Set(items.map((i) => i.category))];
  //it: filtra gli item multimediali in base alla query di ricerca e al filtro di categoria
 //en: filters the multimedia items based on the search query and category filter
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
          {/*it: mostra la barra di ricerca per filtrare gli item multimediali
            en: show the search bar to filter multimedia items*/}
          <SearchBar value={query} onChange={setQuery} inputRef={searchInputRef} />
          {/*it: mostra la barra dei filtri solo se i dati visualizzati sono locali
             en: show the filter bar only if the displayed data is local*/}
          {isLocal && (
            <FilterBar activeFilter={filter} onFilterChange={setFilter} categories={categories} />
          )}
        </div>

        {visibleItems.length === 0 ? (
          <p className="text-center text-gray-400">Nessun risultato per "{query}".</p>
        ) : visibleItems.length === 1 ? (
          <div className="flex justify-center">
            <div className="w-full max-w-xs sm:max-w-sm">
              {/*it: mostra la card dell'item multimediale se c'è un solo risultato
                //en: show the multimedia item card if there is only one result */}
              <MediaCard media={visibleItems[0]} 
              onClick={() => setSelectedMedia(visibleItems[0])}/>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
             {/*it: mostra le card degli item multimediali filtrati
              en: show the cards of the filtered multimedia items*/}
             {visibleItems.map((item) => (
              <MediaCard
                key={item.id}
                media={item}
                onClick={() => setSelectedMedia(item)}
              />
            ))}
          </div>
        )}
      </div>
      {/*it: mostra la modale con i dettagli dell'item multimediale selezionato
        en: show the modal with the details of the selected multimedia item*/}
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
