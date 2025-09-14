const express = require("express");
const router = express.Router();
const { getMovies, getMovieById } = require("../controllers/movieController");

router.get("/getMovies", getMovies);
router.get("/getMoviesWithId", getMovieById);

module.exports = router;
