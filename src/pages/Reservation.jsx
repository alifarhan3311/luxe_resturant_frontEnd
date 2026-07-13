import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCalendar, FiClock, FiUsers, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import TextReveal from "../components/TextReveal";
import MagneticButton from "../components/MagneticButton";
import ParallaxImage from "../components/ParallaxImage";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  name: "", email: "", phone: "", guests: 2,
  date: "", time: "", specialRequest: "",
};

const timeSlots = [
  "12:00","12:30","13:00","13:30","14:00","14:30",
  "18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30",
];

const Reservation = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    ...initialForm,
    name:  user?.name  || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted,  setSubmitted]  = useState(false);
  const [errors, setErrors]         = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim())                   errs.name   = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email  = "Valid email required";
    if (!form.phone.trim())                  errs.phone  = "Phone is required";
    if (!form.date)                          errs.date   = "Date is required";
    if (!form.time)                          errs.time   = "Time is required";
    if (form.guests < 1)                     errs.guests = "At least 1 guest";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.post("/reservations", form);
      setSubmitted(true);
      toast.success("Reservation request sent!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const field = (key, props) => (
    <div>
      <input
        {...props}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className={`input-field transition-all duration-200 focus:shadow-[0_0_0_2px_rgba(212,175,55,0.3)] ${
          errors[key] ? "border-red-500/50" : ""
        }`}
      />
      <AnimatePresence>
        {errors[key] && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0  }}
            exit={{   opacity: 0, y: -4  }}
            className="text-red-400 text-xs mt-1"
          >
            {errors[key]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 text-center mb-16">
        <Reveal><p className="section-eyebrow mb-3">Reservation</p></Reveal>
        <TextReveal
          text="Reserve Your Table"
          className="font-display text-5xl md:text-6xl text-ivory font-semibold justify-center mb-4"
        />
        <Reveal delay={0.3}>
          <p className="text-ivory/60 mt-4">We look forward to hosting you for an unforgettable evening.</p>
        </Reveal>
      </section>

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">

        {/* Left — parallax image + info */}
        <Reveal>
          <ParallaxImage
            src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80"
            alt="Restaurant ambiance"
            speed={0.15}
            className="rounded-2xl w-full h-72 lg:h-[420px] mb-8"
          />
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: FiCalendar, label: "Mon – Sun",   sub: "Open Daily"     },
              { icon: FiClock,    label: "12pm – 11pm", sub: "Dining Hours"   },
              { icon: FiUsers,    label: "Up to 20",    sub: "Guests/Booking" },
            ].map(({ icon: Icon, label, sub }, i) => (
              <Reveal key={sub} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <Icon className="text-gold mx-auto mb-2" size={20} />
                  <p className="text-ivory text-sm font-semibold">{label}</p>
                  <p className="text-ivory/40 text-xs mt-0.5">{sub}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.15}>
          <AnimatePresence mode="wait">
            {submitted ? (
              /* Success state */
              <motion.div
                key="success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1,   opacity: 1 }}
                className="glass rounded-2xl p-10 text-center flex flex-col items-center gap-5"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                  className="w-20 h-20 rounded-full bg-gold/15 border-2 border-gold flex items-center justify-center"
                >
                  <FiCheck className="text-gold" size={36} />
                </motion.div>
                <h3 className="font-display text-3xl text-ivory">Request Sent!</h3>
                <p className="text-ivory/60 text-sm max-w-xs">
                  We've received your reservation request. Check your email for confirmation.
                </p>
                <MagneticButton>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSubmitted(false)}
                    className="btn-outline mt-2"
                  >
                    Book Another Table
                  </motion.button>
                </MagneticButton>
              </motion.div>
            ) : (
              /* Form */
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0  }}
                exit={{   opacity: 0, y: 20  }}
                className="glass rounded-2xl p-8 md:p-10 space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-5">
                  {field("name",  { placeholder: "Full Name" })}
                  {field("email", { type: "email", placeholder: "Email Address" })}
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  {field("phone",  { placeholder: "Phone Number" })}
                  <div>
                    <input
                      type="number" min="1" max="20"
                      placeholder="Number of Guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                      className={`input-field focus:shadow-[0_0_0_2px_rgba(212,175,55,0.3)] ${errors.guests ? "border-red-500/50" : ""}`}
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
                      className={`input-field focus:shadow-[0_0_0_2px_rgba(212,175,55,0.3)] ${errors.date ? "border-red-500/50" : ""}`}
                    />
                    {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <select
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className={`input-field focus:shadow-[0_0_0_2px_rgba(212,175,55,0.3)] ${errors.time ? "border-red-500/50" : ""}`}
                    >
                      <option value="">Select Time Slot</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                  </div>
                </div>
                <textarea
                  placeholder="Special Requests (dietary needs, occasion, etc.)"
                  rows={3}
                  value={form.specialRequest}
                  onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                  className="input-field resize-none focus:shadow-[0_0_0_2px_rgba(212,175,55,0.3)]"
                />
                <MagneticButton className="w-full" strength={0.2}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full disabled:opacity-50"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="inline-block w-4 h-4 border-2 border-charcoal/40 border-t-charcoal rounded-full"
                        />
                        Sending Request...
                      </span>
                    ) : "Confirm Reservation"}
                  </motion.button>
                </MagneticButton>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </div>
  );
};

export default Reservation;
