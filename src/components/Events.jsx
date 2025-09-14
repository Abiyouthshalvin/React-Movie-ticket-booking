import "../styles/HomePage.css";
// src/components/Events.jsx
export default function Events() {
  const events = [
    "/images/event-1.png",
    "/images/event-2.png",
    "/images/event-3.png",
    "/images/event-4.png",
    "/images/event-5.png",
  ];

  return (
    <div className="row g-4 events d-flex justify-content-center text-center">
      {events.map((src, index) => (
        <div key={index} className="col-6 col-md-4 col-lg-2 event-item">
          <img src={src} className="img-fluid rounded" alt={`Event ${index + 1}`} />
        </div>
      ))}
    </div>
  );
}
