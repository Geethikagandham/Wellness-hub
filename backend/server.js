// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(
  "mongodb+srv://sbspcm182_db_user:anushadbuser1@mentalhealthcluster.eqz3tra.mongodb.net/?retryWrites=true&w=majority",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// ===== Student Schema =====
const studentSchema = new mongoose.Schema({
  userName: { type: String, unique: true, required: true },
  password: { type: String, required: true }
});
const Student = mongoose.model("Student", studentSchema);

// ===== Booking Schema =====
const bookingSchema = new mongoose.Schema({
  doctor: { type: String, required: true },
  userName: { type: String, required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  time: { type: String, required: true }, // HH:MM
  createdAt: { type: Date, default: Date.now }
});
const Booking = mongoose.model("Booking", bookingSchema);

// ===== Signup =====
app.post("/signup", async (req, res) => {
  const { userName, password } = req.body;
  try {
    const existing = await Student.findOne({ userName });
    if (existing) return res.status(400).json({ message: "Username already taken!" });

    const newStudent = new Student({ userName, password });
    await newStudent.save();
    res.status(200).json({ message: "Signup successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== Signin =====
app.post("/signin", async (req, res) => {
  const { userName, password } = req.body;
  try {
    const user = await Student.findOne({ userName, password });
    if (!user) return res.status(400).json({ message: "Invalid username or password!" });

    res.status(200).json({ message: "Login successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== Book a slot =====
app.post("/book", async (req, res) => {
  const { doctor, userName, date, time } = req.body;

  if (!doctor || !userName || !date || !time) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  try {
    const existing = await Booking.findOne({ doctor, date, time });
    if (existing) return res.status(400).json({ message: "This slot is already booked!" });

    const newBooking = new Booking({ doctor, userName, date, time });
    await newBooking.save();
    res.status(200).json({ message: "Booking confirmed!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== Get all bookings (optional) =====
app.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ===== Start server =====
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
