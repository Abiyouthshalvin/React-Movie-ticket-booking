import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/SeatSelectionPage.css";

export default function SeatSelectionPage() {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [movieInfo, setMovieInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Load movie details from localStorage
    const movieId = localStorage.getItem("selectedMovieId");
    const movieName = localStorage.getItem("selectedMovieName");
    const showtime = localStorage.getItem("selectedShowtime");
    const theatre = localStorage.getItem("selectedTheatre");

    if (movieId && movieName && showtime && theatre) {
      setMovieInfo({ movieId, movieName, showtime, theatre });
    }
  }, []);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  const handleNext = async () => {
    const movieId = Number(localStorage.getItem("selectedMovieId"));
    const theatreId = Number(localStorage.getItem("selectedTheatreId"));
    const userId = Number(localStorage.getItem("user_id"));
    const showtime = localStorage.getItem("selectedShowtime");

    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:4040/saveTicketInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          movie_id: movieId,
          theatre_id: theatreId,
          user_id: userId,
          showtime,
          selected_seats: selectedSeats,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("ticket_id", data.ticket_id);
        alert("✅ Seats saved successfully!");
        navigate("/payment");
      } else {
        const error = await res.json();
        alert("❌ Failed to save ticket info: " + error.message);
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server error. Please try again.");
    }
  };

  // Generate rows of seats (A–H, 15 per row)
  const rows = "ABCDEFGH".split("");
  const cols = Array.from({ length: 15 }, (_, i) => i + 1);

  return (
    <>
      <Header />
      <div className="container text-center my-4">
        {/* Movie Info */}
        {movieInfo ? (
          <div id="selectedInfo" className="mb-3">
            <h3>{movieInfo.movieName}</h3>
            <p><b>Theatre:</b> {movieInfo.theatre}</p>
            <p><b>Showtime:</b> {movieInfo.showtime}</p>
          </div>
        ) : (
          <p>No movie or showtime selected. Please go back and choose one.</p>
        )}

        <h2 className="mb-4">Select Your Seats</h2>

        <div className="screen-wrapper">
          <div className="screen">SCREEN</div>

          <div id="seat-container">
            {rows.map((row) => (
              <div className="d-flex seat-row" key={row}>
                {cols.map((col) => {
                  const seat = `${row}${col}`;
                  return (
                    <div
                      key={seat}
                      className={`seat ${
                        selectedSeats.includes(seat) ? "selected" : ""
                      }`}
                      onClick={() => toggleSeat(seat)}
                    >
                      {seat}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p>
            <strong>Selected Seats:</strong>{" "}
            {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
          </p>
        </div>

        <div className="mt-4">
          <button className="btn btn-primary" onClick={handleNext}>
            Next
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}
