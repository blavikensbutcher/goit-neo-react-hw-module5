import './App.css';
import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navigation from './Navigation/Navigation.jsx';
import MovieCast from './MovieCast/MovieCast.jsx';
import MovieReviews from './MovieReviews/MovieReviews.jsx';

const HomePage = React.lazy(() => import('../pages/HomePage/HomePage.jsx'));
const MoviesPage = React.lazy(() => import('../pages/MoviesPage/MoviesPage.jsx'));
const MovieDetailsPage = React.lazy(() => import('../pages/MovieDetailsPage/MovieDetailsPage.jsx'));
const NotFoundPage = React.lazy(() => import('../pages/NotFoundPage/NotFoundPage.jsx'));

export const App = () => {
  return (
    <>
      <Navigation />
      <Suspense fallback={<b>Loading...</b>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movies/:movieId" element={<MovieDetailsPage />}>
            <Route path="cast" element={<MovieCast />} />
            <Route path="reviews" element={<MovieReviews />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
};
