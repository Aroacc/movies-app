import './moviesList.css';

export default function Hero({ movies }) {
  return (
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
    </section>
  );
}