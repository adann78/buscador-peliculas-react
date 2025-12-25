 export function ListOfMovies({movies}){
    return  (
            <ul className='movies'>
              {movies.map(movie=>(
                <li key={movie.id} className='movie'>
                  <h3>{movie.title} </h3>
                  <div>
                    <img src={movie.poster} alt={movie.Title}/>
                    <p>{movie.year}</p>
                  </div>
                </li>
              ))}
            </ul>
    )
  }
  export function NoMovies(){
    return(
      <p>No se encontraron películas</p>
    )
  }
  export function Movies ({movies}){
  
    const hasMovies=movies?.length>0
    return(
        hasMovies
        ? <ListOfMovies movies={movies} />  
        : <NoMovies />
    )
}