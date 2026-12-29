# 📚 Media Library

![Anteprima del progetto](./public/preview.png)

[🇮🇹 Italiano](#-italiano) | [🇬🇧 English](#-english)

**🔗 Live Demo:** https://media-library-three.vercel.app/

---

## 🎯 Obiettivo del Progetto / Project Objective

### 🇮🇹 Italiano
**L'obiettivo di "Media Library"** è consolidare le basi di **React** costruendo una piccola libreria di contenuti (film) che usa i tre hook fondamentali in contesti reali, non artificiosi:

1. **`useState`** — stato controllato (`query`, `filter`), stato di selezione (`selectedMedia`) e stato derivato (`visibleItems`, `categories` calcolati a ogni render, non salvati).
2. **`useRef`** — accesso al DOM per il focus automatico sull'input di ricerca e, nella modale, per distinguere il click interno dal click sul backdrop.
3. **`useEffect`** — focus al mount, fetch con cleanup (`cancelled`), listener su `document` con `removeEventListener` per Esc e click fuori.

Il progetto include anche un esercizio di **caricamento dati remoti con fallback**: i dati vengono letti da un file JSON ospitato nel repository [`SCantore95/card-ui-showcase`](https://github.com/SCantore95/card-ui-showcase), servito via `raw.githubusercontent.com`, e, se la richiesta fallisce, si torna automaticamente ai dati locali.

---

### 🇬🇧 English
**The objective of "Media Library"** is to consolidate **React** fundamentals by building a small content library (movies) that uses the three core hooks in real, non-artificial scenarios:

1. **`useState`** — controlled state (`query`, `filter`), selection state (`selectedMedia`), and derived state (`visibleItems`, `categories` computed on every render, not stored).
2. **`useRef`** — DOM access for autofocus on the search input and, in the modal, to tell an inside click from a backdrop click.
3. **`useEffect`** — focus on mount, fetch with cleanup (`cancelled`), listeners on `document` with `removeEventListener` for Esc and click-outside.

The project also includes a **remote data loading with fallback** exercise: data is read from a JSON file hosted in the [`SCantore95/card-ui-showcase`](https://github.com/SCantore95/card-ui-showcase) repository, served via `raw.githubusercontent.com`, and, if the request fails, it automatically falls back to local data.

---

## 🇮🇹 Italiano

Una Single Page Application sviluppata con **React** e **Tailwind CSS** che mostra una griglia responsive di contenuti, con ricerca live, filtro per categoria e modale di dettaglio.

### ✨ Caratteristiche del Progetto
- **Ricerca live controllata**: input controllato da `App`, filtro case-insensitive sul titolo, focus automatico al mount tramite `useRef` + `useEffect`.
- **Filtro per categoria derivato dai dati**: le categorie sono calcolate con `new Set` da `items`, quindi non possono mostrare filtri per categorie inesistenti. Sentinella `'Tutti'` per "nessun filtro".
- **Stato derivato, non salvato**: `visibleItems` combina ricerca e filtro a ogni render. Nessuno stato duplicato, nessun `useState` per la lista filtrata.
- **Modale di dettaglio**: chiusura con bottone, tasto Esc e click fuori (`modalRef.contains`), focus sul bottone di chiusura all'apertura, cleanup dei listener allo smontaggio.
- **Caricamento remoto con fallback**: `getMediaItems()` legge un JSON ospitato nel repository [`SCantore95/card-ui-showcase`](https://github.com/SCantore95/card-ui-showcase) via `raw.githubusercontent.com`; in caso di errore (rete assente, file mancante, JSON malformato, forma dati inattesa) `App` cattura l'errore e mostra i dati locali con un badge "Dati locali". Il file remoto può essere aggiornato senza deploy dell'app.
- **Mapping dei dati remoti**: il JSON remoto usa campi diversi da quelli dell'app (`genres`, `extract`, `thumbnail`, `href`) e viene normalizzato in `getMediaItems()` nella forma `{ id, title, category, year, description, image }` attesa da `MediaCard`.
- **Stato vuoto**: messaggio dedicato quando ricerca + filtro non producono risultati.
- **Griglia responsive**: 1 colonna su mobile, 2 su tablet, 4 su desktop.
- **Accessibilità da tastiera**: card raggiungibili con `tabIndex`, attivabili con Invio/Spazio, `role="button"`, focus ring visibile; filtri con `aria-pressed`; input con `aria-label`.
---
### 🇬🇧 English
A Single Page Application built with React and Tailwind CSS that displays a responsive grid of content, with live search, category filter, and a detail modal.

✨ Features
- **Controlled live search**: input controlled by `App`, case-insensitive title filter, autofocus on mount via `useRef` + `useEffect`.
- **Category filter derived from data**: categories are computed with `new Set` from `items`, so no filter can ever point to a missing category. `'Tutti'` sentinel for "no filter".
- **Derived state, not stored**: `visibleItems` combines search and filter on every render. No duplicated state, no `useState` for the filtered list.
- **Detail modal**: closes with button, Esc key, and click-outside(`modalRef.contains`), focus on the close button on open, listener cleanup on unmount.
- **Remote loading with fallback**: `getMediaItems()` reads a JSON hosted in the [`SCantore95/card-ui-showcase`](https://github.com/SCantore95/card-ui-showcase) repository via  `raw.githubusercontent.com`; on error (offline, missing file, malformed JSON, unexpected shape)  `App`  catches it and shows local data with a "Dati locali" badge. The remote file can be updated without redeploying the app.
- **Remote data mapping**: the remote JSON uses different field names than the app (`genres`, `extract`, `thumbnail`, `href`) and is normalized in `getMediaItems()` into the `{ id, title, category, year, description, image }` shape expected by `MediaCard`.
- **Empty state**: dedicated message when search + filter return no results.
- **Responsive grid**: 1 column on mobile, 2 on tablet, 4 on desktop.
- **Keyboard accessibility**: cards reachable with `tabIndex`, activated with Enter/Space, `role="button"`, visible focus ring; filter buttons with `aria-pressed`; input with `aria-label`.
---
### 🧠 Hook usati e dove
| Hook | Dove | Cosa fa |
|---|---|---|
| `useState` | `App` | `items`, `isLocal`, `selectedMedia`, `query`, `filter` |
| `useState` | `MediaCard` | `imgError` per il placeholder su immagine rotta |
| `useRef` | `App` | `searchInputRef` → focus sull'input al mount |
| `useRef` | `MediaModal` | `closeButtonRef` (focus), `modalRef` (click fuori) |
| `useEffect` | `App` | focus al mount; fetch con cleanup `cancelled` |
| `useEffect` | `MediaModal` | focus al mount; listener `keydown` (Esc); listener `mousedown` (click fuori), entrambi con cleanup |

### 🚀 Come avviare in locale
```bash
npm install
npm run dev
