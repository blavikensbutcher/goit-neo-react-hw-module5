import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import { getFilmById } from '../../js/api.js';
import { useEffect, useRef, useState } from 'react';
import css from './MovieDetailsPage.module.css';

export default function MovieDetailsPage() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { movieId } = useParams();
  const location = useLocation();
  const backLink = useRef(location.state?.from ?? '/movies');
  const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w500/';

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      setError(null);
      try {
        const response = await getFilmById(movieId);
        setMovie(response);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [movieId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!movie) return <p>Movie not found.</p>;

  const percentage = movie.vote_average ? Math.round(movie.vote_average * 10) : 0;
  let percentageColor = percentage > 70 ? css.good : percentage < 70 && percentage > 46 ? css.neutral : css.bad;

  return (
    <div className={css.container}>
      <Link to={backLink.current} className={css.backlink}>
        Go back
      </Link>
      <div className={css.movieInfo}>
        {movie.poster_path && (
          <img
            src={BASE_IMG_URL + movie.poster_path}
            alt={movie.title}
            className={css.image}
          />
        )}
        <div className={css.details}>
          <h1 className={css.title}>
            {movie.title} ({movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'})
          </h1>
          <p className={css.score}>
            User Score: <span className={percentageColor}>{percentage}%</span>
          </p>
          <h2>Overview</h2>
          <p className={css.overview}>{movie.overview}</p>
          <h2>Genres</h2>
          <p className={css.genres}>
            {movie.genres && movie.genres.length > 0
              ? movie.genres.map(genre => genre.name).join(', ')
              : 'N/A'}
          </p>
        </div>
      </div>
      <div className={css.additional}>
        <h2>Additional information</h2>
        <ul>
          <li>
            <Link to="cast">Cast</Link>
          </li>
          <li>
            <Link to="reviews">Reviews</Link>
          </li>
        </ul>
      </div>
      <Outlet />
    </div>
  );
};
