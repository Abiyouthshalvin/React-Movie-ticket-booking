import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:4040/getMovies")
      .then((res) => res.json())
      .then(setMovies)
      .catch((err) => console.error("Error fetching movies:", err));
  }, []);

  const handleMovieClick = (movieId) => {
    // navigate with state or query param
    navigate(`/Details/${movieId}`);
  };

  return (
    <div className="row text-center movies bg-light">
      {movies.map((item) => (
        <div key={item.movie_id} className="col movie-item mt-4">
          <img
            src={item.image}
            alt={item.movie_name}
            className="img-fluid rounded movie-click"
            onClick={() => handleMovieClick(item.movie_id)}
          />
          <div><b>{item.movie_name}</b></div>
          <div><i>{item.description}</i></div>
        </div>
      ))}
    </div>
  );
}