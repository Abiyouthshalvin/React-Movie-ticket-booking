const express = require("express");
const router = express.Router();
const {
  saveBookingDetails,
  saveTicketInfo,
  getTicketInfoByUser,
  getBookingsByUser,
} = require("../controllers/bookingController");

// Save booking after ticket is confirmed
router.post("/saveBookingDetails", saveBookingDetails);

// Save temporary ticket info (before booking)
router.post("/saveTicketInfo", saveTicketInfo);
router.get("/getTicketInfoByUser", getTicketInfoByUser);
router.get("/bookings", getBookingsByUser);

module.exports = router;
