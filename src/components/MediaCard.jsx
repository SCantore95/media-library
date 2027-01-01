import { useState } from 'react';
import { Media }from '../model/Media'
/**
 * @param {{ media:Media, onClick?: () => void }} props
 */
export function MediaCard({ media, onClick }) {
  const [imgError, setImgError] = useState(false);
  const showImage = media?.image && !imgError;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="relative aspect-[789/1184] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        {showImage ? (
          <img
            src={media.image}
            alt={media.title || 'Immagine di copertina'}
            onError={() => setImgError(true)}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
            Nessuna immagine
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/*it: mostra la categoria dell'item multimediale se presente
        en: show the category of the multimedia item if present*/}
        {media.category && (
          <span className="mb-2 inline-block text-xs font-medium text-blue-600 dark:text-blue-400">
            {media.category}
          </span>
        )}
        <h3 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
          {media.title || 'Senza titolo'}
        </h3>
        {/*it: mostra la descrizione dell'item multimediale se presente
        en: show the description of the multimedia item if present*/}
        {media.description && (
          <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
            {media.description}
          </p>
        )}
        {/*it: mostra l'anno dell'item multimediale se presente
        en: show the year of the multimedia item if present*/}
        {media.year ? (
          <span className="mt-auto pt-2 text-xs text-gray-500 dark:text-gray-500">
            {media.year}
          </span>
        ) : null}
      </div>
    </div>
  );
}
