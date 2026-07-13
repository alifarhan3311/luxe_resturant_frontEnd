import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import TextReveal from "../components/TextReveal";
import MagneticButton from "../components/MagneticButton";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [settings, setSettings] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get("/settings").then((res) => setSettings(res.data.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-4xl mx-auto px-6 text-center mb-16">
        <Reveal><p className="section-eyebrow mb-3">Contact</p></Reveal>
        <TextReveal
          text="Get in Touch"
          className="font-display text-5xl md:text-6xl text-ivory font-semibold justify-center"
        />
      </section>

      <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
        <Reveal>
          <div className="glass rounded-2xl overflow-hidden h-80 lg:h-full">
            <iframe
              title="map"
              src={settings?.mapEmbedUrl || "https://www.google.com/maps?q=Karachi&output=embed"}
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <input
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
              />
            </div>
            <input
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="input-field"
            />
            <textarea
              required
              rows={5}
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-field resize-none"
            />
            <MagneticButton className="w-full">
              <button type="submit" disabled={submitting} className="btn-gold w-full disabled:opacity-50">
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </MagneticButton>
          </form>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-16 grid md:grid-cols-4 gap-6">
        {[
          { icon: FiMapPin, label: "Address", value: settings?.address || "123 Gold Street, Karachi" },
          { icon: FiPhone, label: "Phone",   value: settings?.phone   || "+92 300 1234567" },
          { icon: FiMail,  label: "Email",   value: settings?.email   || "info@luxerestaurant.com" },
          { icon: FiClock, label: "Hours",   value: "12:00 PM - 11:00 PM" },
        ].map((item, i) => (
          <Reveal key={item.label} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(212,175,55,0.12)" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <item.icon className="text-gold mx-auto mb-3" size={26} />
              <p className="text-gold text-xs uppercase tracking-widest mb-2">{item.label}</p>
              <p className="text-ivory/60 text-sm">{item.value}</p>
            </motion.div>
          </Reveal>
        ))}
      </section>
    </div>
  );
};

export default Contact;
