import { searchMovies } from '../services/movies.js'
import { useState, useRef, useMemo } from 'react'
export function useMovies({search, sort}) {   
  const [movies, setMovies]=useState([])
  const [loading, setLoading]=useState()
  const [error, setError]=useState(null)
  
  const previousSearch=useRef(search)
    
    
  const getMovies=useMemo(()=>
    async ({search})=>{
    if (search === previousSearch.current) return
    
    try{
      setLoading(true)
      setError(null)
      previousSearch.current=search
    
    const newMovies=await searchMovies({search})
    setMovies(newMovies ?? [])
    }catch(e){
      setError(e.message)
    }finally{
      setLoading(false)
    }
  }
, [search])


  const sortedMovies=useMemo(()=>{
    console.log('Sorting movies...')
    return sort ? [...movies].sort((a,b)=>a.title.localeCompare(b.title)) : movies
  }, [movies, sort])
  
  return {movies, getMovies, loading, sortedMovies}
}