const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./booking.db", (err) => {
  if (err) console.error("DB connection error:", err);
  else console.log("SQLite database connected");
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS slots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL,
      status TEXT DEFAULT 'available'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slot_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      FOREIGN KEY(slot_id) REFERENCES slots(id)
    )
  `);
});

module.exports = db;
