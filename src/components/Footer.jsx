import React from "react";

export default function Footer() {
  return (
    <footer className="w-100 bg-dark text-light mt-5">
      <div className="container-fluid px-4">
        <p>
          <b>List Your Show</b> Got a Show, Event, Activity or a great Experience? 
          Partner with us and get listed on My Ticket
          <span><button className="btn btn-primary contact_button">Contact Today!</button></span>
        </p>
      </div>

      <div className="service">
        <div className="row">
          <div className="col">
            <span className="bi bi-person icons"></span>
            <div className="service_title">24/7 CUSTOMER CARE</div>
          </div>
          <div className="col">
            <span className="bi bi-ticket-detailed icons"></span>
            <div className="service_title">RESEND BOOKING CONFIRMATION</div>
          </div>
          <div className="col">
            <span className="bi bi-mailbox icons"></span>
            <div className="service_title">SUBSCRIBE TO THE NEWSLETTER</div>
          </div>
        </div>
      </div>
      <hr />
      <aside>
        <span className="bi bi-facebook"></span>
        <span className="bi bi-twitter-x"></span>
        <span className="bi bi-instagram"></span>
        <span className="bi bi-youtube"></span>
        <span className="bi bi-pinterest"></span>
        <span className="bi bi-linkedin"></span>
      </aside>
      <p className="copyright">
        Copyrights 2025 Bigtree Entertainment All Rights Reserved
        <br />
        The content and images are protected. Unauthorized use is prohibited.
      </p>
    </footer>
  );
}