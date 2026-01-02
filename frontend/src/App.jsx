import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";
import "./App.css";

const API = "http://localhost:4000";

export default function App() {
  const [modal, setModal] = useState(null);
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({
    date: "",
    start_time: "",
    end_time: "",
  });

  useEffect(() => {
    axios.get(`${API}/slots`).then((res) => setSlots(res.data));
  }, []);

  const createSlot = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/slots`, form);

      const res = await axios.get(`${API}/slots`);
      setSlots(res.data);

      setModal({
        title: "✔️ Slot Created",
        message: "Your slot has been added!",
      });
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  const bookSlotPrompt = async (slot_id) => {
    const name = prompt("Enter your name:");
    const email = prompt("Enter your email:");
    if (!name || !email) return;

    try {
      await axios.post(`${API}/bookings`, { slot_id, name, email });

      setModal({
        title: "🎉 Booking Confirmed",
        message: "Your booking was successful!",
      });

      const updated = await axios.get(`${API}/slots`);
      setSlots(updated.data);
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="app-wrapper">

      {/* HERO */}
      <motion.div
        className="hero-section"
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>
          Book <span className="highlight">Consulting Time</span> 
        </h1>
    
      </motion.div>

      {/* CREATE SLOT */}
      <InView triggerOnce threshold={0.25}>
        {({ inView, ref }) => (
          <motion.div
            ref={ref}
            className="card"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h2>Create Slot</h2>
            <form onSubmit={createSlot}>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
              <input
                type="time"
                value={form.start_time}
                onChange={(e) =>
                  setForm({ ...form, start_time: e.target.value })
                }
                required
              />
              <input
                type="time"
                value={form.end_time}
                onChange={(e) =>
                  setForm({ ...form, end_time: e.target.value })
                }
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Create
              </motion.button>
            </form>
          </motion.div>
        )}
      </InView>

      {/* SLOTS LIST */}
      <InView triggerOnce threshold={0.25}>
        {({ inView, ref }) => (
          <motion.div
            ref={ref}
            className="card"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2>Available Slots</h2>

            {slots.length === 0 && <p>No slots yet.</p>}

            {slots.map((s) => (
              <motion.div
                key={s.id}
                className="slot-item"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div>
                  {s.date} — {s.start_time} to {s.end_time}
                </div>
                <div className={`badge ${s.status}`}>
                  {s.status}
                </div>

                {s.status === "available" && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => bookSlotPrompt(s.id)}
                  >
                    Book
                  </motion.button>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </InView>

      {/* MODAL */}
      {modal && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="modal"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <button
              className="modal-close"
              onClick={() => setModal(null)}
            >
              ×
            </button>
            <h3>{modal.title}</h3>
            <p>{modal.message}</p>
            <button
              className="primary"
              onClick={() => setModal(null)}
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

    </div>
  );
}
