import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/MyBookingPage.css";

export default function MyBookingPage() {
  const [bookings, setBookings] = useState([]);
  const [movies, setMovies] = useState({});
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    // 1️⃣ Fetch bookings for user
    fetch(`http://127.0.0.1:4040/Bookings?user_id=${userId}`)
      .then((res) => res.json())
      .then(async (data) => {
        const tickets = data.bookings || [];

        // 2️⃣ Fetch movie info for each ticket
        const movieData = {};
        await Promise.all(
          tickets.map(async (ticket) => {
            const movieRes = await fetch(
              `http://127.0.0.1:4040/getMoviesWithId?movie_id=${ticket.tickets[0].movie_id}`
            );
            const movieJson = await movieRes.json();
            movieData[ticket.tickets[0].movie_id] = movieJson;
          })
        );

        setMovies(movieData);
        setBookings(tickets);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <p className="loading text-center mt-5">Loading your bookings...</p>;
  if (!bookings.length) return <p className="no-bookings text-center mt-5">No bookings found.</p>;

  return (
    <div className="container-fluid">
      <Header userId={userId} />

      <section className="bg-light my-booking-page">
        <h3 className="fw-bold text-center my-4">My Bookings</h3>

        <div className="row justify-content-center">
          {bookings.map((booking, index) => {
            const ticket = booking.tickets[0];
            const movieInfo = movies[ticket.movie_id];
            const selectedDate = localStorage.getItem("selectedDate") || "N/A";

            return (
                <div
                className="row justify-content-center mb-4"
                key={booking._id || booking.booking_id || index} // ✅ unique key
                >
                <div className="col-md-8">
                    <div className="booking-card d-flex shadow-sm p-3 bg-white rounded">
                    {movieInfo && (
                        <img
                        src={movieInfo.image}
                        alt={ticket.movie_name}
                        className="booking-image me-3"
                        />
                    )}
                    <div className="booking-details d-flex flex-column justify-content-start">
                        <h5 className="booking-movie-name fs-3">{ticket.movie_name}</h5>
                        <p className="booking-info mt-4 fs-6">
                        <strong>Theatre:</strong> {ticket.theatre_name} <br />
                        <strong>Date:</strong> {selectedDate} <br />
                        <strong>Showtime:</strong> {ticket.showtime} <br />
                        <strong>Seats:</strong> {ticket.selected_seats.join(", ")} <br />
                        <strong>Total:</strong> ₹{booking.total_amount}
                        </p>
                    </div>
                    </div>
                </div>
                </div>
            );
            })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
