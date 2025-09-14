import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";
import DetailsPage from "./DetailsPage";
import TheatreListingPage from "./TheatreListingPage";
import SeatSelectionPage from "./SeatSelectionPage";
import PaymentPage from "./PaymentPage";
import PaymentConfirmation from "./PaymentConfirmationPage";
import MyBookingPage from "./MyBooking";
import { AuthProvider } from "../components/Auth"; // 👈 new

import "../styles/Index.css";

export default function MovieTicketBooking() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/details/:movieId" element={<DetailsPage />} />
          <Route path="/theatres/:movieId" element={<TheatreListingPage />} />
          <Route path="/seats" element={ <SeatSelectionPage /> }/>
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/confirmation" element={<PaymentConfirmation />} />
          <Route path="/booking" element={<MyBookingPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
