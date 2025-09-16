const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 5000;
const connectDB = require("./config/dbconfig");

// Middleware
app.use(express.json());
 const dotenv = require("dotenv");
dotenv.config();

// MongoDB Connection
connectDB()

// Routes

const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);
const reject = require("./routes/rejectroutes");
app.use("/api/reject", reject);

// Start server

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
