// routes/bookingRoutes.js

const express = require("express");
const router = express.Router();

const {createBooking} = require("../controllers/rejectcontrollers");
// Routes

router.post("/", createBooking );       

module.exports = router;
