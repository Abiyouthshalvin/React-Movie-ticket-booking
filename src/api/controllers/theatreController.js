const connectDB = require("../config/db");

//Get Theatre

exports.getTheatreDetails = async (req, res) => {
  const { movie_id } = req.query;

  if (!movie_id) {
    return res.status(400).json({ message: "movie_id is required" });
  }

  try {
    const db = await connectDB();
    const theatreCollection = db.collection("theatres");

    const theatres = await theatreCollection.find({ movie_id: parseInt(movie_id) }).toArray();
    if (!theatres.length) {
      return res.status(404).json({ message: `No theatres found for movie_id ${movie_id}` });
    }

    const response = theatres.map((theatre) => ({
      theatre_id: theatre.theatre_id,
      theatre_name: theatre.theatre_name,
      location: theatre.location,
      price: theatre.price,
      screen: theatre.screen,
      showtimes: (theatre.showtimes || []).map((s) => s.time),
      dates: theatre.dates || []   // ✅ include stored dates
    }));

    res.status(200).json({
      movie_id: parseInt(movie_id),
      theatres: response,
    });
  } catch (error) {
    console.error("Error fetching theatre details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// controllers/theatreController.js
exports.addTheatre = async (req, res) => {
  const { theatre_id, theatre_name, location, movie_id, screen, price, showtimes, dates } = req.body;

  // Validation
  if (!theatre_id || !theatre_name || !location || !movie_id || !screen || !price || !showtimes || !dates) {
    return res.status(400).json({
      message: "theatre_id, theatre_name, location, movie_id, screen, price, showtimes[], dates[] are required",
    });
  }

  try {
    const db = await connectDB();
    const theatreCollection = db.collection("theatres");

    // Check duplicate theatre_id + movie_id
    const existing = await theatreCollection.findOne({ theatre_id: parseInt(theatre_id), movie_id: parseInt(movie_id) });
    if (existing) {
      return res.status(400).json({ message: `Theatre ${theatre_id} already exists for movie ${movie_id}` });
    }

    // Insert theatre document
    const theatreDoc = {
      theatre_id: parseInt(theatre_id),
      theatre_name,
      location,
      movie_id: parseInt(movie_id),
      screen,
      price: parseFloat(price),
      showtimes: showtimes.map(s => ({
        time: s.time,
        available_seats: parseInt(s.available_seats),
      })),
      dates: dates.map(d => ({
        date: d.date,   // 12
        month: d.month, // Aug
        year: d.year,   // 2025
        day: d.day,     // Wed
      })),
    };

    const result = await theatreCollection.insertOne(theatreDoc);

    res.status(201).json({
      message: "Theatre added successfully",
      theatre_id: result.insertedId,
      ...theatreDoc,
    });
  } catch (error) {
    console.error("Error adding theatre:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get theatres by movie_id and date
exports.getTheatreByMovieAndDate = async (req, res) => {
  const { movie_id, date, month, year } = req.query;

  if (!movie_id || !date || !month || !year) {
    return res.status(400).json({ message: "movie_id, date, month and year are required" });
  }

  try {
    const db = await connectDB();
    const theatreCollection = db.collection("theatres");

    // Find theatres matching movie_id and exact date object
    const theatres = await theatreCollection.find({
      movie_id: parseInt(movie_id),
      dates: {
        $elemMatch: {
          date: parseInt(date),
          month: month,
          year: parseInt(year)
        }
      }
    }).toArray();

    if (!theatres.length) {
      return res.status(404).json({
        message: `No theatres found for movie_id ${movie_id} on ${date}-${month}-${year}`,
      });
    }

    // Shape response
    const response = theatres.map((theatre) => {
      const matchedDate = (theatre.dates || []).find(
        (d) =>
          d.date === parseInt(date) &&
          d.month === month &&
          d.year === parseInt(year)
      );

      return {
        theatre_id: theatre.theatre_id,
        theatre_name: theatre.theatre_name,
        location: theatre.location,
        screen: theatre.screen,
        price: theatre.price,
        date: matchedDate?.date || null,
        day: matchedDate?.day || null,
        month: matchedDate?.month || null,
        year: matchedDate?.year || null,
        // ✅ showtimes are at top-level, not per-date
        showtimes: theatre.showtimes || [],
      };
    });

    res.status(200).json({
      movie_id: parseInt(movie_id),
      date: parseInt(date),
      month,
      year: parseInt(year),
      theatres: response,
    });
  } catch (error) {
    console.error("Error fetching theatre by movie and date:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



