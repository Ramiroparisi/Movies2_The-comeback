{/*export interface Movie {
  id: number;
  titulo: string;
  anioEstreno: number;
  descripcion: string;
  directores: string[];
  protagonistas: string[];
  rating: number;
}*/}

export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  release_date: string
  vote_average: number
}

export interface MoviesResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

export interface MovieDetails extends Movie {
  runtime: number | null
  genres: { id: number; name: string }[]
  tagline: string | null
}