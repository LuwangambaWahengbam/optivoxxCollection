// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
mongoose
  .connect(
    "mongodb+srv://optivoxx:optivoxx123@cluster0.wmq2f7x.mongodb.net/optivoxxDB",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Mongoose Schema
const BookingSchema = new mongoose.Schema({
  name: String,
  phoneNo: String,
});

const Booking = mongoose.model("Booking", BookingSchema);

// API Route
app.post("/api/submit", async (req, res) => {
  const { name, phoneNo } = req.body;

  if (!name || !phoneNo) {
    return res
      .status(400)
      .json({ message: "Name and Phone Number are required" });
  }

  try {
    const booking = new Booking({ name, phoneNo });
    await booking.save();
    res.json({ message: "Booking submitted successfully" });
  } catch (error) {
    console.error("Error saving booking:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
