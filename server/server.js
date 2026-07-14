const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const templeRoutes = require("./routes/templeRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const slotRoutes = require("./routes/slotRoutes");
const donationRoutes = require("./routes/donationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

console.log("EMAIL_USER:", JSON.stringify(process.env.EMAIL_USER));
console.log("EMAIL_PASS:", JSON.stringify(process.env.EMAIL_PASS));
console.log("PASSWORD LENGTH:", process.env.EMAIL_PASS?.length);

// Connect to MongoDB and seed admin
const seedAdminUser = require("./config/seed");
connectDB().then(() => {
  seedAdminUser();
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
console.log("authRoutes:", authRoutes);
console.log("templeRoutes:", templeRoutes);
console.log("bookingRoutes:", bookingRoutes);
console.log("slotRoutes:", slotRoutes);
console.log("donationRoutes:", donationRoutes);
console.log("dashboardRoutes:", dashboardRoutes);

// Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/temples", templeRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DarshanEase API Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});