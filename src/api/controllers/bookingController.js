const connectDB = require("../config/db");

// 🎟️ Save booking details
exports.saveBookingDetails = async (req, res) => {
  const { email, phone_no, payment_method } = req.body;

  if (!email || !phone_no || !payment_method) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const validPaymentMethods = ["Online", "Pay By Cash"];
  if (!validPaymentMethods.includes(payment_method)) {
    return res.status(400).json({
      message: 'Invalid payment method. Use "Online" or "Pay By Cash"',
    });
  }

  try {
    const db = await connectDB();
    const userCollection = db.collection("users");
    const ticketCollection = db.collection("ticket_info");
    const theatreCollection = db.collection("theatres");
    const movieCollection = db.collection("movies");
    const bookingCollection = db.collection("bookings");

    // Find user
    const user = await userCollection.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found with given email" });

    // Fetch ticket info
    const ticket = await ticketCollection.findOne({ user_id: user.user_id });
    if (!ticket) return res.status(404).json({ message: "Ticket info not found for this user" });

    // Theatre details
    const theatre = await theatreCollection.findOne({ theatre_id: parseInt(ticket.theatre_id) });
    if (!theatre) return res.status(404).json({ message: `Theatre not found with ID ${ticket.theatre_id}` });

    // Movie details
    const movie = await movieCollection.findOne({ movie_id: parseInt(ticket.movie_id) });
    if (!movie) return res.status(404).json({ message: `Movie not found with ID ${ticket.movie_id}` });

    // Price calculation
    const seatCount = ticket.selected_seats.length;
    const subtotal = theatre.price * seatCount;

    const ticket_info = {
      movie_id: movie.movie_id,
      movie_name: movie.movie_name,
      theatre_id: theatre.theatre_id,
      theatre_name: theatre.theatre_name,
      screen: theatre.screen,
      showtime: ticket.showtime,
      selected_seats: ticket.selected_seats,
      price: theatre.price,
      subtotal,
    };

    // ✅ Include user_id in booking
    const bookingData = {
      user_id: user.user_id,      // <-- added here
      user_name: user.name,
      email,
      phone_no,
      payment_method,
      tickets: [ticket_info],
      total_amount: subtotal.toFixed(2),
      order_date: new Date().toLocaleString(),
      status: "booked",
    };

    const result = await bookingCollection.insertOne(bookingData);

    // Clear temp ticket_info after booking
    await ticketCollection.deleteOne({ _id: ticket._id });

    res.status(200).json({
      booking_id: result.insertedId,
      ...bookingData,
    });
  } catch (error) {
    console.error("Error saving booking:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.saveTicketInfo = async (req, res) => {
  const { movie_id, theatre_id, user_id, showtime, selected_seats } = req.body;

  if (
    !movie_id ||
    !theatre_id ||
    !user_id ||
    !showtime ||
    !selected_seats ||
    !Array.isArray(selected_seats)
  ) {
    return res.status(400).json({
      message:
        "movie_id, theatre_id, user_id, showtime and selected_seats[] are required",
    });
  }

  try {
    const db = await connectDB();
    const theatreCollection = db.collection("theatres");
    const ticketCollection = db.collection("ticket_info");

    // 🔍 Find theatre by movie_id + theatre_id
    const theatreDoc = await theatreCollection.findOne({
      movie_id: parseInt(movie_id),
      theatre_id: parseInt(theatre_id),
    });

    if (!theatreDoc) {
      return res.status(404).json({
        message: `Movie ID ${movie_id} is not playing in theatre ID ${theatre_id}`,
      });
    }

    // ✅ Extract seat price, theatre name & location
    const seatPrice = theatreDoc.price;
    const theatreLocation = theatreDoc.location || "Location not available";
    const theatreName = theatreDoc.theatre_name || "Unknown Theatre";

    // ✅ Calculate total price
    const totalPrice = seatPrice * selected_seats.length;

    // ✅ Delete any existing tickets for this user
    await ticketCollection.deleteMany({ user_id: parseInt(user_id) });

    // ✅ Prepare new ticket data
    const ticketData = {
      movie_id: parseInt(movie_id),
      theatre_id: parseInt(theatre_id),
      theatre_name: theatreName,
      theatre_location: theatreLocation,
      user_id: parseInt(user_id),
      showtime,
      selected_seats,
      seat_price: seatPrice,
      total_price: totalPrice,
      booked_at: new Date().toLocaleString(),
    };

    // ✅ Insert new ticket
    const result = await ticketCollection.insertOne(ticketData);

    res.status(201).json({
      message: "Ticket info saved successfully",
      ticket_id: result.insertedId,
      ...ticketData,
    });
  } catch (error) {
    console.error("Error saving ticket info:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getTicketInfoByUser = async (req, res) => {
  const { user_id } = req.query;  // 🎯 user_id from query

  if (!user_id) {
    return res.status(400).json({ message: "user_id is required" });
  }

  try {
    const db = await connectDB();
    const ticketCollection = db.collection("ticket_info");

    // 🔍 Find all tickets for this user
    const tickets = await ticketCollection
      .find({ user_id: parseInt(user_id) })
      .toArray();

    if (!tickets.length) {
      return res.status(404).json({
        message: `No ticket info found for user_id ${user_id}`,
      });
    }

    res.status(200).json({
      user_id: parseInt(user_id),
      tickets,
    });
  } catch (error) {
    console.error("Error fetching ticket info:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/bookings?user_id=123
exports.getBookingsByUser = async (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({ message: "user_id is required" });
  }

  try {
    const db = await connectDB();
    const bookingsCollection = db.collection("bookings");

    // Find all bookings for this user
    const bookings = await bookingsCollection
      .find({ user_id: parseInt(user_id) })
      .toArray();

    if (!bookings.length) {
      return res.status(404).json({
        message: `No bookings found for user_id ${user_id}`,
      });
    }

    res.status(200).json({
      user_id: parseInt(user_id),
      bookings,
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
