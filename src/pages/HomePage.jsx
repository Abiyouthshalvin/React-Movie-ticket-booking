import { useState } from "react";
import Header from "../components/Header";
import MovieList from "../components/MovieList";
import Events from "../components/Events";
import Footer from "../components/Footer";
import "../styles/HomePage.css";

export default function HomePage() {
  const [userId, setUserId] = useState(localStorage.getItem("user_id"));

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    setUserId(null);
    window.location.reload();
  };

  return (
    <div className="container-fluid">
      <Header userId={userId} onLogout={handleLogout} />

      <section className="bg-light">
        <div className="mt-2 poster">
          <img
            src="/images/banner2.jpg"
            className="img-fluid w-100 rounded"
            alt="Banner"
          />
        </div>

        <main>
          <h3 className="fw-bold my-3">Recommended Movies</h3>
          <MovieList />
        </main>

        <div className="d-flex justify-content-center my-4">
          <img
            src="/images/small-banner.png"
            className="img-fluid rounded"
            style={{ maxWidth: "90%" }}
            alt="Small Banner"
          />
        </div>

        <Events />
      </section>

      <Footer />
    </div>
  );
}
