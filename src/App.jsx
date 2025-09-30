import { useEffect, useState } from "react";
import "./App.css";
// import result from '../result.json';
import Navbar from "./components/header/navbar";
import Hero from "./components/hero/Hero";
import MoviesList from "./components/movies/MoviesList";

const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${
  import.meta.env.VITE_API_KEY
}&language=es-ES`;

function App() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setMovies(data.results))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="container">
      {/* <nav className="navbar">
        <ul className="nav-links">
          <li>Inicio</li>
          <li>Populares</li>
          <li>Estrenos</li>
          <li>Terror</li>
          <li>Drama</li>
          <li>Comedia</li>
          <li>Ficción</li>
        </ul>
        <input type="text" placeholder="Buscar película" className="search" />
      </nav> */}
      <Navbar />
      <Hero movies={movies} />
      <MoviesList movies={movies} />

      {/* {movies[0] && (
        <div
          className="hero"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movies[0].backdrop_path})`,
          }}
        >
          <div className="hero-content">
            <h1>{movies[0].title}</h1>
            <p>{movies[0].overview.slice(0, 150)}...</p>
            <button>Ver más</button>
          </div>
        </div>
      )}

      <section className="movies-section">
        <h1>Peliculas populares</h1>
        <div className="movies-list">
          {movies.map((movie) => (
            <div className="movie" key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="movie-img"
              />
              <h3>{movie.title}</h3>
              <p>{movie.release_date}</p>
            </div>
          ))}
        </div>
      </section> */}
    </div>
  );
}

export default App;
