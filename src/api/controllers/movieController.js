const connectDB = require("../config/db");

//Get Movies

exports.getMovies = async (req, res) => {
  try {
    const db = await connectDB();
    const movies = await db.collection("movies").find({}).toArray();

    if (!movies.length) {
      return res.status(404).json({ message: "Movies not found" });
    }
    res.status(200).json(movies);
  } catch (error) {
    console.error("Error fetching movies:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//Get Movies By Movie Id

exports.getMovieById = async (req, res) => {
  const movie_id = parseInt(req.query.movie_id);

  if (!movie_id) {
    return res.status(400).json({ message: "movie_id is required" });
  }

  try {
    const db = await connectDB();
    const result = await db.collection("movies").aggregate([
      { $match: { movie_id } },
      {
        $project: {
          _id: 0,
          movie_id: 1,
          movie_name: 1,
          image: 1,
          release_date: 1,
          duration: 1,
          description: 1,
        },
      },
    ]).toArray();

    if (!result.length) {
      return res.status(404).json({ message: "Movie not found" });
    }
    res.status(200).json(result[0]);
  } catch (error) {
    console.error("Error fetching movie:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
