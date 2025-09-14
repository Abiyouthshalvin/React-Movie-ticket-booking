import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./Auth";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/login");
  };

  const handleMyBookings = () => {
    navigate("/booking"); // ✅ redirect to /bookings route
  };

  return (
    <header className="p-2 border-bottom bg-light align-items-center w-100">
      <div className="container-fluid px-4">
        <div className="d-flex align-items-center justify-content-between flex-nowrap">

          <Link to="/" className="me-2 flex-shrink-0">
            <img src="/images/Nav-Title.png" height="40" alt="Brand Logo" />
          </Link>

          <div className="flex-grow-1 mx-2">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search for Movies, Events, Play, Sports and Activities"
            />
          </div>

          <div className="d-flex align-items-center flex-shrink-0">
            {/* 🔹 Updated My Bookings Button */}
            <button onClick={handleMyBookings} className="btn btn-primary btn-sm mx-2">
              My Bookings
            </button>

            <div className="dropdown me-2 d-none d-md-block">
              <button
                data-bs-toggle="dropdown"
                className="btn btn-outline-dark btn-light dropdown-toggle btn-sm"
              >
                Select your City
              </button>
              <ul className="dropdown-menu">
                <li><button className="dropdown-item">Hyderabad</button></li>
                <li><button className="dropdown-item">Chennai</button></li>
                <li><button className="dropdown-item">Mumbai</button></li>
                <li><button className="dropdown-item">Delhi</button></li>
              </ul>
            </div>

            {user ? (
              <button onClick={handleSignOut} className="btn btn-primary btn-sm">
                Sign Out
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
