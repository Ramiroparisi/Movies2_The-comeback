import { Movie, MovieDetails, MoviesResponse } from '../types/movie'

const BASE_URL = 'https://api.themoviedb.org/3'

const headers = {
  accept: 'application/json',
  Authorization: `Bearer ${process.env.EXPO_PUBLIC_Api_Read_Access_Token}`,
}

export const fetchMovies = async (query = ''): Promise<Movie[]> => {
  const endpoint = query
    ? `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=es-ES`
    : `${BASE_URL}/discover/movie?sort_by=popularity.desc&language=es-ES`

  const response = await fetch(endpoint, { headers })

  if (!response.ok) {
    throw new Error(`No se pudieron cargar las películas (${response.status})`)
  }

  const data: MoviesResponse = await response.json()
  return data.results
}

export const fetchMovieDetails = async (id: number): Promise<MovieDetails> => {
  const response = await fetch(`${BASE_URL}/movie/${id}?language=es-ES`, { headers })

  if (!response.ok) {
    throw new Error(`No se pudo cargar la película (${response.status})`)
  }

  const data: MovieDetails = await response.json()
  return data
}