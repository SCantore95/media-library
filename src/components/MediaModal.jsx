import { useEffect, useRef } from 'react';

export function MediaModal({ media, onClose }) {
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    function onMouseDown(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [onClose]);

  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Chiudi modale"
        >
          ✕
        </button>

        {/* Contenitore immagine intera adattabile a mobile e desktop */}
        <div className="flex w-full shrink-0 items-center justify-center bg-black">
          {media.videoUrl ? (
            <video
              src={media.videoUrl}
              controls
              autoPlay
              className="max-h-[60dvh] sm:max-h-[70dvh] w-full object-contain"
            />
          ) : (
            <img
              src={media.image}
              alt={media.title || 'Immagine di copertina'}
              className="relative aspect-[789/1184] w-full object-contain"
            />
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-2 flex items-center gap-3">
            {/* it: mostra la categoria e l'anno dell'item multimediale se presenti
                en: show the category and year of the multimedia item if present */}
            {media.category && (
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                {media.category}
              </span>
            )}
            {/* it: mostra l'anno dell'item multimediale se presente
                en: show the year of the multimedia item if present */}
            {media.year ? (
              <span className="text-xs text-gray-500">{media.year}</span>
            ) : null}
          </div>

          <h2 id="modal-title" className="mb-2 text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            {media.title || 'Senza titolo'}
          </h2>

          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {/*it: mostra la descrizione dell'item multimediale se presente, altrimenti un messaggio di default
              en: show the description of the multimedia item if present, otherwise a default message*/}
            {media.description || 'Nessuna descrizione disponibile.'}
          </p>
        </div>
      </div>
    </div>
  );
}
