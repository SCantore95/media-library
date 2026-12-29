
export const contentItems = [
  {
    id: 'item-001',
    title: 'Il Nome della Rosa',
    category: 'Libri',
    year: 1980,
    description:
      'Un romanzo storico-medievale di Umberto Eco: intrighi, misteri e filosofia in un\'abbazia del XIV secolo.',
    image: 'https://picsum.photos/seed/name-of-rose/600/400',
  },
  {
    id: 'item-002',
    title: 'Inception',
    category: 'Film',
    year: 2010,
    description:
      'Un ladro che ruba segreti attraverso i sogni riceve un incarico impossibile: impiantare un\'idea nella mente di un uomo.',
    image: 'https://picsum.photos/seed/inception/600/400',
  },
  {
    id: 'item-003',
    title: 'Breaking Bad',
    category: 'Serie',
    year: 2008,
    description:
      'Un insegnante di chimica in difficoltà si trasforma in un produttore di metanfetamine, con conseguenze devastanti.',
    image: 'https://picsum.photos/seed/breaking-bad/600/400',
  },
  {
    id: 'item-004',
    title: '1984',
    category: 'Libri',
    year: 1949,
    description:
      'Il classico distopico di George Orwell su una società sorvegliata, dominata da un Grande Fratello onnisciente.',
    image: 'https://picsum.photos/seed/1984-orwell/600/400',
  },
  {
    id: 'item-005',
    title: 'Il Padrino',
    category: 'Film',
    year: 1972,
    description:
      'La saga della famiglia Corleone: potere, tradizione e violenza nel cuore del crimine organizzato americano.',
    image: 'https://picsum.photos/seed/godfather/600/400',
  },
  {
    id: 'item-006',
    title: 'Stranger Things',
    category: 'Serie',
    year: 2016,
    description:
      'Un gruppo di ragazzi affronta forze sovrannaturali e un\'oscura dimensione parallela nella Hawkins degli anni \'80.',
    image: 'https://picsum.photos/seed/stranger-things/600/400',
  },
  {
    id: 'item-007',
    title: 'Blade Runner 2049',
    category: 'Film',
    year: 2017,
    description:
      'Un nuovo blade runner scopre un segreto sepolto che potrebbe destabilizzare la società umana e quella dei replicanti.',
    image: 'https://picsum.photos/seed/blade-runner/600/400',
  },
  {
    id: 'item-008',
    title: 'Il Signore degli Anelli',
    category: 'Libri',
    year: 1954,
    description:
      'L\'epico viaggio di Frodo nella Terra di Mezzo per distruggere l\'Anello e sconfiggere il Signore Oscuro Sauron.',
    image: 'https://picsum.photos/seed/lotr/600/400',
  },
];


export async function getMediaItems(limit = 50) {
 
 const result = await fetch(
    'https://raw.githubusercontent.com/SCantore95/card-ui-showcase/refs/heads/main/public/movies-2020s.json'
  ).then((r) => {
    if (!r.ok) throw new Error('Errore HTTP');
    return r.json();
  });

  const apiMovies = result.slice(23, 23 + limit).map((movie, index) => ({
    id: movie.href || `${movie.title}-${index}`,
    title: movie.title,
    category: movie.genres?.[0] || 'Film',
    year: movie.year || 'N/D',
    description: movie.extract,
    image: movie.thumbnail,
  }));

  return apiMovies;
}


