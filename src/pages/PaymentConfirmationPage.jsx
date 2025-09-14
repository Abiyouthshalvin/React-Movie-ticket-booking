import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PaymentConfirmationPage.css";

export default function PaymentConfirmation() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/"); // redirect to Home page (React route)
    }, 3000);

    return () => clearTimeout(timer); // cleanup if unmounted
  }, [navigate]);

  return (
    <div className="payment text-center mt-5">
      <h3>Payment Successful</h3>
      <img
        src="/images/payment.gif" // ✅ place gif in public/images/payment.gif
        width="300"
        height="200"
        alt="Payment Successful"
      />
      <p>Redirecting to Home Page . . .</p>
    </div>
  );
}
