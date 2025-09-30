import React from "react";
import "./hero.css";

export default function Hero({ movies }) {
  return (
    movies[0] && (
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
    )
  );
}