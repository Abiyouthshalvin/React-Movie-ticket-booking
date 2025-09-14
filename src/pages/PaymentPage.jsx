import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/PaymentPage.css";

export default function PaymentPage() {
  const [tickets, setTickets] = useState([]);
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("+91 ");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(true);

  const user_id = localStorage.getItem("user_id");
  const selectedDate = localStorage.getItem("selectedDate"); // ✅ saved in theatre listing
  const selectedMovieName = localStorage.getItem("selectedMovieName"); // ✅ saved in theatre listing

  // ✅ Load ticket info on mount
  useEffect(() => {
    if (!user_id) {
      setTickets([]);
      setLoading(false);
      return;
    }

    fetch(`http://127.0.0.1:4040/getTicketInfoByUser?user_id=${user_id}`)
      .then((res) => res.json())
      .then((response) => {
        if (response.tickets) {
          setTickets(response.tickets);
        } else {
          setTickets([]);
        }
      })
      .catch(() => setTickets([]))
      .finally(() => setLoading(false));
  }, [user_id]);

  const handleContinue = async () => {
    if (!email || !phoneNo || !paymentMethod) {
      alert("Please fill all required fields and select payment method.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:4040/saveBookingDetails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone_no: phoneNo, payment_method: paymentMethod }),
      });

      if (res.ok) {
        const data = await res.json();
        alert("Booking successful! Booking ID: " + data.booking_id);
        window.location.href = "/confirmation"; // React route
      } else {
        const error = await res.json();
        alert(error.message || "Failed to save booking. Try again.");
      }
    } catch (err) {
      console.error("Booking failed:", err);
      alert("Server error. Try again later.");
    }
  };

  return (
    <>
      <Header />
      <section className="container-fluid mt-1 bg-light">
        <div className="row">
          {/* Left Column */}
          <div className="col-lg-8 col-md-12">
            <div className="accordion" id="faqs">
              {/* Contact Details */}
              <div className="accordion-item">
                <div className="accordion-header">
                  <button
                    data-bs-target="#q1"
                    data-bs-toggle="collapse"
                    className="btn btn-primary w-100"
                  >
                    Share Your Contact Details
                  </button>
                </div>
                <div className="accordion-collapse collapse show" id="q1">
                  <div className="accordion-body">
                    <input
                      type="text"
                      className="form-control mb-2"
                      placeholder="Enter Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                      type="text"
                      className="form-control mb-2"
                      placeholder="Phone Number"
                      value={phoneNo}
                      onChange={(e) => setPhoneNo(e.target.value)}
                    />
                    <button
                      className="btn continue_btn btn-primary mt-3"
                      onClick={handleContinue}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </div>

              {/* Payment Option */}
              <div className="accordion-item">
                <div className="accordion-header">
                  <button
                    data-bs-target="#q2"
                    data-bs-toggle="collapse"
                    className="btn btn-primary w-100"
                  >
                    Payment Option
                  </button>
                </div>
                <div className="accordion-collapse collapse" id="q2">
                  <div className="accordion-body">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="payCash"
                        checked={paymentMethod === "Pay By Cash"}
                        onChange={() =>
                          setPaymentMethod(
                            paymentMethod === "Pay By Cash" ? "" : "Pay By Cash"
                          )
                        }
                      />
                      <label className="form-check-label" htmlFor="payCash">
                        Pay By Cash
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Order Summary) */}
          <div className="col-lg-4 col-md-12 order_summary">
            {loading ? (
              <p>Loading order summary...</p>
            ) : !user_id ? (
              <p>Please login to view your tickets.</p>
            ) : tickets.length === 0 ? (
              <p>No tickets found.</p>
            ) : (
              tickets.map((ticket, idx) => {
                const sub_total = ticket.total_price || 0;
                const convenience_fee = ticket.convenience_fee || 66.08;
                const total_price = sub_total + convenience_fee;

                return (
                  <div key={idx}>
                    <div className="ticket d-flex justify-content-between">
                      <h4>Order Summary</h4>
                      <span className="text-center fs-4">
                        {ticket.selected_seats?.length || 0}
                        <span className="d-block fs-6">Tickets</span>
                      </span>
                    </div>

                    <div className="mt-2 d-flex justify-content-start">
                      <span>{selectedMovieName || "Unknown Movie"}</span>
                      <span className="d-block ms-2">{ticket.format || "2D"}</span>
                    </div>

                    <div className="mt-4 d-flex justify-content-start">
                      <span>{ticket.theatre_name || "Unknown Theatre"}</span>
                    </div>

                    <div className="mt-4 text-start">
                        <div>
                             {ticket.selected_seats?.join(", ") || "N/A"}
                        </div>
                        <div>
                             {selectedDate || ""}
                        </div>
                        <div>
                             {ticket.showtime || ""}
                        </div>
                    </div>
                    <hr />

                    <div className="d-flex justify-content-between">
                      <div className="fs-6">Sub Total</div>
                      <div>Rs {sub_total}</div>
                    </div>

                    <div className="d-flex justify-content-between mt-2">
                      <div className="gst">+Convenience Fee</div>
                      <div className="gst_price">Rs {convenience_fee}</div>
                    </div>

                    <div className="d-flex justify-content-between mt-4">
                      <div>Give to Unprivileged</div>
                      <div>Rs {ticket.charity || 0}</div>
                    </div>

                    <div className="d-flex justify-content-between">
                      <div>Musician</div>
                      <div className="text-danger">
                        Add Rs {ticket.musician_fee || 0}
                      </div>
                    </div>

                    <div className="mt-3 fs-6">
                      <div>(&#8377;1 per Ticket will be added)</div>
                      <div>View T&C</div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-4 total">
                      <div className="amount">Amount Payable</div>
                      <div className="fw-bold fs-5">Rs {total_price}</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}