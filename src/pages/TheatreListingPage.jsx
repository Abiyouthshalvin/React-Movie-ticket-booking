import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/TheatreListingPage.css";

export default function TheatreListingPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch movie info
  useEffect(() => {
    if (!movieId) return;

    fetch(`http://127.0.0.1:4040/getMoviesWithId?movie_id=${movieId}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch((err) => console.error("Error fetching movie:", err));
  }, [movieId]);

  // Fetch theatre details (all dates)
  useEffect(() => {
    if (!movieId) return;

    fetch(`http://127.0.0.1:4040/getTheatreDetails?movie_id=${movieId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.theatres && data.theatres.length > 0) {
          const allDates = [];
          data.theatres.forEach((t) => {
            t.dates.forEach((d) => {
              if (
                !allDates.some(
                  (ad) =>
                    ad.date === d.date &&
                    ad.month === d.month &&
                    ad.year === d.year
                )
              ) {
                allDates.push(d);
              }
            });
          });

          setDates(allDates);
          setSelectedDate(allDates[0]); // select first date by default

          // ✅ Save first date into localStorage
          localStorage.setItem(
            "selectedDate",
            `${allDates[0].date} ${allDates[0].month} ${allDates[0].year}`
          );
        }
      })
      .catch((err) => console.error("Error fetching theatre details:", err))
      .finally(() => setLoading(false));
  }, [movieId]);

  // ✅ Sync localStorage whenever selectedDate changes
  useEffect(() => {
    if (selectedDate) {
      localStorage.setItem(
        "selectedDate",
        `${selectedDate.date} ${selectedDate.month} ${selectedDate.year}`
      );
      console.log("📌 Updated selectedDate in localStorage:", selectedDate);
    }
  }, [selectedDate]);

  // ✅ Fetch theatres for selected date
  useEffect(() => {
    if (!movieId || !selectedDate) return;

    fetch(
      `http://127.0.0.1:4040/getTheatreByMovieAndDate?movie_id=${movieId}&date=${selectedDate.date}&month=${selectedDate.month}&year=${selectedDate.year}`
    )
      .then((res) => res.json())
      .then((data) => {
        setTheatres(data.theatres || []);
      })
      .catch((err) =>
        console.error("Error fetching theatres by date:", err)
      );
  }, [movieId, selectedDate]);

  // Handle showtime click
  const handleShowtimeClick = (theatre, showtime) => {
    localStorage.setItem("selectedMovieId", movieId);
    localStorage.setItem("selectedMovieName", movie?.movie_name || "");
    localStorage.setItem("selectedTheatreId", theatre.theatre_id);
    localStorage.setItem("selectedTheatre", theatre.theatre_name);
    localStorage.setItem("selectedShowtime", showtime.time);

    // Date is already saved in localStorage by useEffect
    navigate("/seats");
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Header />
      <div className="container text-start">
        {/* Movie Info */}
        {movie && (
          <>
            <h2 className="fw-bold">{movie.movie_name}</h2>
            <p className="text-muted">
              Movie runtime: {movie.duration?.hours}h {movie.duration?.minutes}m
              {" • "}
              {movie.genre || "Genre"} {" • "}
              {movie.description || "No description"}
            </p>
          </>
        )}

        {/* Dates */}
        <div className="d-flex gap-2 my-3">
          {dates.map((d, i) => (
            <div
              key={i}
              className={`date-box ${
                selectedDate?.date === d.date &&
                selectedDate?.month === d.month &&
                selectedDate?.year === d.year
                  ? "active"
                  : ""
              }`}
              onClick={() => setSelectedDate(d)} // ✅ will trigger useEffect → save in localStorage
            >
              <div className="fw-bold">{d.day.toUpperCase()}</div>
              <div>
                {d.date} {d.month.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        {/* Theatres */}
        <div id="theatre-list">
          {theatres.length === 0 ? (
            <p>No theatres available for this date.</p>
          ) : (
            theatres.map((theatre) => (
              <div key={theatre.theatre_id} className="theatre-card my-3">
                <div className="d-flex justify-content-between">
                  <div className="theatre-name">
                    {theatre.theatre_name}: {theatre.location}
                  </div>
                  <small className="text-muted">Non-cancellable</small>
                </div>
                <div className="mt-2">
                  {(theatre.showtimes || []).map((st, idx) => (
                    <span
                      key={idx}
                      className="showtime"
                      onClick={() => handleShowtimeClick(theatre, st)}
                    >
                      {st.time}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
