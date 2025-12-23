import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCastById } from '../../js/api.js';
import css from './MovieCast.module.css';

export default function MovieCast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w500/';

  useEffect(() => {
    async function fetchCast() {
      setLoading(true);
      setError(null);
      try {
        const response = await getCastById(movieId);
        setCast(response);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCast();
  }, [movieId]);

  if (loading) return <p>Loading cast...</p>;
  if (error) return <p>Error loading cast: {error}</p>;
  if (!cast || cast.length === 0) return <p>No cast information available.</p>;

  return (
    <div>
      <h2>Cast</h2>
      <ul className={css.list}>
        {cast.map(actor => (
          <li key={actor.id} className={css.item}>
            {actor.profile_path && (
              <img
                src={BASE_IMG_URL + actor.profile_path}
                alt={actor.name}
                className={css.image}
              />
            )}
            <div>
              <p className={css.name}>{actor.name}</p>
              <p className={css.character}>Character: {actor.character}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
