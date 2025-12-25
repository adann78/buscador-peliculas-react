const API_KEY = 'c42b6dd3'
export const searchMovies = async ({ search }) => {

  if (!search) return []
  try {
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
      search
    )}`
    const response = await fetch(url)
    const json = await response.json()

    if (json.Response === 'False') return []

    const movies = json.Search

    return (
      movies?.map((movie) => ({
        id: movie.imdbID,
        title: movie.Title,
        year: movie.Year,
        poster: movie.Poster,
      })) || []
    )
  } catch (e) {
    throw new Error('Error searching movies')
  }
}