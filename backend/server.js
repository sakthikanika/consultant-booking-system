const express = require("express");
const cors = require("cors");
const db = require("./db");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Create Slot
app.post("/slots", (req, res) => {
  const { date, start_time, end_time } = req.body;

  if (!date || !start_time || !end_time) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const query =
    "INSERT INTO slots (date, start_time, end_time) VALUES (?, ?, ?)";

  db.run(query, [date, start_time, end_time], function (err) {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ id: this.lastID, message: "Slot created" });
  });
});

// List Slots
app.get("/slots", (req, res) => {
  db.all("SELECT * FROM slots", [], (err, rows) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(rows);
  });
});

// Book Slot
app.post("/bookings", (req, res) => {
  const { slot_id, name, email } = req.body;

  if (!slot_id || !name || !email) {
    return res.status(400).json({ error: "All fields are required." });
  }

  db.get("SELECT status FROM slots WHERE id = ?", [slot_id], (err, slot) => {
    if (!slot) return res.status(404).json({ error: "Slot not found" });
    if (slot.status === "booked")
      return res.status(400).json({ error: "Slot already booked" });

    db.run(
      "INSERT INTO bookings (slot_id, name, email) VALUES (?, ?, ?)",
      [slot_id, name, email],
      function (err) {
        if (err) return res.status(500).json({ error: "Database error" });

        db.run("UPDATE slots SET status='booked' WHERE id=?", [slot_id]);

        res.json({
          id: this.lastID,
          message: "Booking successful",
        });
      }
    );
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
