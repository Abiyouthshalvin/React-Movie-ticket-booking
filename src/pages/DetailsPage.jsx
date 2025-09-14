import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/DetailsPage.css";

export default function DetailsPage() {
  const { movieId } = useParams(); // get movieId from route `/details/:movieId`
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Check login status
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    if (!movieId) {
      setMovie(null);
      setLoading(false);
      return;
    }

    fetch(`http://127.0.0.1:4040/getMoviesWithId?movie_id=${movieId}`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching movie:", err);
        setLoading(false);
      });
  }, [movieId]);

  const handleBookTickets = () => {
    if (!userId) {
      alert("Please login first to book tickets!");
      navigate("/login");
      return;
    }
    navigate(`/theatres/${movie.movie_id}`); // ✅ redirect to theatre listing page
  };

  if (loading) return <p className="text-center text-light mt-5">Loading...</p>;
  if (!movie) return <p className="text-center text-light mt-5">Movie not found</p>;

  // ✅ Convert release_date object into readable string
  let releaseDate = "";
  if (movie.release_date) {
    const { date, month, year } = movie.release_date;
    releaseDate = `${date} ${month} ${year}`;
  }

  return (
    <>
      <Header />
      <section>
        <div className="row details">
          {/* Poster */}
          <div className="col-3">
            <img
              className="banner_img"
              src={movie.image}
              alt={movie.movie_name}
              width="250"
              height="450"
            />
          </div>

          {/* Details */}
            <div className="col-9 text-start d-flex flex-column justify-content-start align-items-start">
            <div className="movie_title mb-3">
                <span>{movie.movie_name}</span>
            </div>

            {/* Rating */}
            <div className="rating d-flex align-items-center mb-3">
                <span className="bi bi-star-fill"></span>
                <span className="rate">7.6/10 (118.6k Votes)</span>
            </div>

            {/* Language */}
            <div className="language mb-3">
                <span className="dimension">2D</span>
                <span className="subtitle">Tamil, Kannada, Telugu, Hindi</span>
            </div>

            {/* Duration + Description + Release Date */}
            <div className="time">
                <p>
                {movie.duration?.hours}h {movie.duration?.minutes}m
                <span className="bi bi-dot"></span>
                {movie.description || "No description available"}
                <span className="bi bi-dot"></span>
                {releaseDate}
                </p>
            </div>

            {/* Book Button */}
            <div className="btn_book">
                <button className="btn btn-primary book_btn" onClick={handleBookTickets}>
                Book Tickets
                </button>
            </div>
            </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
