import React from "react";
import { useNavigate } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie, isLoggedIn }) {

  const navigate = useNavigate();

  const handleBooking = () => {

    if (!isLoggedIn) {
      navigate("/signup");
      return;
    }

    navigate(`/theaters/${movie.id}`);
  };

  return (
    <div className="movie-card">

      <img
        src={movie.poster}
        alt={movie.title}
        className="movie-image"
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="language">{movie.language}</p>

        <div className="rating">
          ⭐ {movie.rating || 7.0}
        </div>

        <button
          className="book-btn"
          onClick={handleBooking}
        >
          Book Now
        </button>
      </div>

    </div>
  );
}

export default MovieCard;
