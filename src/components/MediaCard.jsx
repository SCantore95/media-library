import { useState } from 'react';

export function MediaCard({ title, description, image, category, year, onClick }) {
  const [imgError, setImgError] = useState(false);
  const showImage = image && !imgError;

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
            src={image}
            alt={title || 'Immagine di copertina'}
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
        {category && (
          <span className="mb-2 inline-block text-xs font-medium text-blue-600 dark:text-blue-400">
            {category}
          </span>
        )}
        <h3 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
          {title || 'Senza titolo'}
        </h3>
        {description && (
          <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
            {description}
          </p>
        )}
        {year ? (
          <span className="mt-auto pt-2 text-xs text-gray-500 dark:text-gray-500">
            {year}
          </span>
        ) : null}
      </div>
    </div>
  );
}