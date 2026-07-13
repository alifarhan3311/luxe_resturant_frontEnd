import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiFacebook, FiInstagram, FiTwitter, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

const quickLinks = ["About", "Menu", "Gallery", "Reservation", "Contact"];
const socials    = [
  { Icon: FiFacebook,  href: "#" },
  { Icon: FiInstagram, href: "#" },
  { Icon: FiTwitter,   href: "#" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await api.post("/newsletter/subscribe", { email });
      toast.success("Subscribed! Welcome to Luxe.");
      setEmail("");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <footer className="bg-charcoal-light border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <Reveal>
          <motion.h3
            whileHover={{ letterSpacing: "0.2em" }}
            transition={{ duration: 0.3 }}
            className="font-display text-3xl text-gold mb-4 inline-block"
          >
            LUXE
          </motion.h3>
          <p className="text-ivory/60 text-sm leading-relaxed">
            An unforgettable fine-dining experience crafted with passion, precision, and the finest ingredients.
          </p>
          <div className="flex gap-3 mt-5">
            {socials.map(({ Icon, href }, i) => (
              <MagneticButton key={i} strength={0.5}>
                <motion.a
                  href={href}
                  whileHover={{ scale: 1.15, borderColor: "#D4AF37", color: "#D4AF37" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-ivory/70 transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              </MagneticButton>
            ))}
          </div>
        </Reveal>

        {/* Quick Links */}
        <Reveal delay={0.1}>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l, i) => (
              <motion.li
                key={l}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.07 }}
              >
                <Link
                  to={`/${l.toLowerCase()}`}
                  className="text-ivory/60 hover:text-gold transition-colors flex items-center gap-1 group"
                >
                  <motion.span
                    className="inline-block w-0 h-px bg-gold group-hover:w-3 transition-all duration-300"
                  />
                  {l}
                </Link>
              </motion.li>
            ))}
          </ul>
        </Reveal>

        {/* Contact */}
        <Reveal delay={0.15}>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Contact</h4>
          <ul className="space-y-3 text-sm text-ivory/60">
            {[
              { Icon: FiMapPin, text: "123 Gold Street, Karachi" },
              { Icon: FiPhone,  text: "+92 300 1234567" },
              { Icon: FiMail,   text: "info@luxerestaurant.com" },
            ].map(({ Icon, text }, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="flex items-center gap-2"
              >
                <Icon className="text-gold shrink-0" size={14} />
                {text}
              </motion.li>
            ))}
          </ul>
        </Reveal>

        {/* Newsletter */}
        <Reveal delay={0.2}>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Newsletter</h4>
          <p className="text-ivory/60 text-sm mb-4">Subscribe for exclusive offers and updates.</p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="input-field !py-2 text-sm"
            />
            <MagneticButton strength={0.3}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold !py-2 !px-4 text-xs whitespace-nowrap"
              >
                Join
              </motion.button>
            </MagneticButton>
          </form>
        </Reveal>
      </div>

      {/* Bottom bar */}
      <Reveal delay={0.25}>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 text-center text-ivory/30 text-xs">
          © {new Date().getFullYear()} Luxe Restaurant. All rights reserved.
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
