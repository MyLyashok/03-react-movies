import css from './App.module.css'
import { useState, useEffect } from 'react'
import { type Movie } from './types/movie';
import fetchMovies from './services/movieService'
import toast, { Toaster } from 'react-hot-toast';
import SearchBar from './components/SearchBar/SearchBar';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loader from './components/Loader/Loader';
import MovieGrid from './components/MovieGrid/MovieGrid';
import MovieModal from './components/MovieModal/MovieModal';


function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearchSubmit = (newQuery: string) => {
    setQuery(newQuery);
    setMovies([]);

  }

  const closeModal = () => {
    setSelectedMovie(null);
  };

  useEffect(() => {
    if (query === '') return;

    const searchMovies = async () => {

      try {
        setIsError(false);
        setIsLoading(true);

        const data = await fetchMovies(query);

        if (data.length === 0) {
          toast.error('No movies found for your request.');
          return;
        }
        setMovies(data)
      } catch { setIsError(true) }
      finally {
        setIsLoading(false)
      }
    }
    searchMovies();
  }, [query]);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearchSubmit} />
      <Toaster position="top-right" />
      {isError && <ErrorMessage />}
      {isLoading && <Loader />}
      {!isLoading && movies.length > 0 && (<MovieGrid movies={movies} onSelect={(movie) => setSelectedMovie(movie)} />)}
      {selectedMovie && (<MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
}

export default App
