import { getTrendingFilms } from '../../js/api.js';
import { useEffect, useState } from 'react';
import MovieList from '../../components/MovieList/MovieList.jsx';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTrendingFilms() {
      setLoading(true);
      setError(null);
      try {
        const response = await getTrendingFilms();
        setMovies(response);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTrendingFilms();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Trending Today</h2>
      <MovieList movies={movies} />
    </div>
  );
}
