const express = require("express");
const router = express.Router();
const { getTheatreDetails } = require("../controllers/theatreController");
const { addTheatre } = require("../controllers/theatreController");
const theatreController = require("../controllers/theatreController");

// Get all theatres showing a particular movie
router.get("/getTheatreDetails", getTheatreDetails);
router.post("/addTheatre", addTheatre);
router.get("/getTheatreByMovieAndDate", theatreController.getTheatreByMovieAndDate);

module.exports = router;
