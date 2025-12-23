import { useEffect, useState } from 'react';
import { getFilmByQuery } from '../../js/api.js';
import { useSearchParams } from 'react-router-dom';
import MovieList from '../../components/MovieList/MovieList.jsx';
import css from './MoviesPage.module.css';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('query') || '';

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const searchQuery = form.elements.query.value.trim();
    if (searchQuery) {
      setSearchParams({ query: searchQuery });
    }
    form.reset();
  }

  useEffect(() => {
    if (!query) return;

    async function fetchMovies() {
      setLoading(true);
      setError(null);
      try {
        const response = await getFilmByQuery(query);
        setMovies(response);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [query]);

  return (
    <div>
      <form onSubmit={handleSubmit} className={css.form}>
        <input
          type="text"
          name="query"
          placeholder="Search for movies..."
          className={css.input}
        />
        <button type="submit" className={css.button}>
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
}
