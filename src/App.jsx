import './App.css'
import { useRef,useState, useEffect,useCallback} from 'react'
import { Movies } from './components/Movies'
import  { useMovies } from './hooks/useMovies.js'
import debounce from 'just-debounce-it'


function useSearch() {
  const [search, updateSearch]=useState('')
  const [error, setError]=useState(null)
  

  //const isFirstInput=useRef(true)

   useEffect(()=>{
   
    if(search===''){
      setError('No se puede buscar una película vacía')
      return
    }
    if(search.match(/^\d+$/)){
      setError('No se puede buscar una película con un número')
      return
    }
    if(search.length<3){
      setError('La búsqueda debe tener al menos 3 caracteres')
      return
    }
    setError(null)
  },[search])
  
return {search, updateSearch, error}
   }


function App() {
  const [sort, setSort]=useState(false)

  const {search, updateSearch, error}=useSearch()
  const {movies, loading, getMovies}=useMovies({search, sort})
  
  //const {movies}=useMovies()  
  //const inputRef=useRef()
  
  
  
  const debouncedGetMovies=useCallback(
    debounce(search =>{    
    getMovies({ search })
  },2000)
  , [getMovies]
)

  const handleSubmit=(event)=>{
    //acceder al valor del input, current es nativo de useRef
    event.preventDefault()
    getMovies({search})
  }
  const handleSort=()=>{
    setSort(!sort)
  }

  const handleChange=(event)=>{
    const newSearch=event.target.value
    
    updateSearch(newSearch)
    debouncedGetMovies(newSearch)
  }
 

//http://www.omdbapi.com/?apikey=c42b6dd3&s=Avengers
  return (
    <>
     
      <div className='page'>
         <h1>Buscador de Películas</h1>
        <header>
          <form className='form' onSubmit={handleSubmit}>
            
            <input style={{border:'1px solid transparent', borderColor: error ? 'red' : 'transparent'}} onChange={handleChange} value={search} name='query' placeholder='The godfather, The Matrix.......'/>
            <input type='checkbox' onChange={handleSort} checked={sort}/> Ordenar por título
            <button type='submit'>Buscar</button>
          </form>
          {error && <p style={{color:'red'}}>{error}</p>}
        </header> 
        <main>
          {loading ? <p>Cargando...</p> : <Movies movies={movies}/>}
        </main>
      </div>
    </>
  )
}

export default App
