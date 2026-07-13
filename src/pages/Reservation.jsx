import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import { useAuth } from "../context/AuthContext";

const initialForm = { name: "", email: "", phone: "", guests: 2, date: "", time: "", specialRequest: "" };

const Reservation = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    ...initialForm,
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Valid email required";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.date) errs.date = "Date is required";
    if (!form.time) errs.time = "Time is required";
    if (form.guests < 1) errs.guests = "At least 1 guest required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.post("/reservations", form);
      toast.success("Reservation request sent! Check your email for confirmation.");
      setForm({ ...initialForm, name: user?.name || "", email: user?.email || "", phone: user?.phone || "" });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-4xl mx-auto px-6 text-center mb-16">
        <Reveal>
          <p className="section-eyebrow mb-3">Reservation</p>
          <h1 className="font-display text-5xl md:text-6xl text-ivory font-semibold">
            Reserve Your <span className="text-gold italic">Table</span>
          </h1>
          <p className="text-ivory/60 mt-4">We look forward to hosting you for an unforgettable evening.</p>
        </Reveal>
      </section>

      <Reveal className="max-w-2xl mx-auto px-6">
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 md:p-10 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <input
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <input
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-field"
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>
            <div>
              <input
                type="number"
                min="1"
                placeholder="Number of Guests"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                className="input-field"
              />
              {errors.guests && <p className="text-red-400 text-xs mt-1">{errors.guests}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <input
                type="date"
                value={form.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="input-field"
              />
              {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
            </div>
            <div>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="input-field"
              />
              {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
            </div>
          </div>

          <textarea
            placeholder="Special Requests (optional)"
            rows={4}
            value={form.specialRequest}
            onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
            className="input-field resize-none"
          />

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={submitting}
            className="btn-gold w-full disabled:opacity-50"
          >
            {submitting ? "Sending Request..." : "Confirm Reservation"}
          </motion.button>
        </form>
      </Reveal>
    </div>
  );
};

export default Reservation;
