import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiTwitter, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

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
        <div>
          <h3 className="font-display text-3xl text-gold mb-4">LUXE</h3>
          <p className="text-ivory/60 text-sm leading-relaxed">
            An unforgettable fine-dining experience crafted with passion, precision, and the finest ingredients.
          </p>
          <div className="flex gap-4 mt-5">
            {[FiFacebook, FiInstagram, FiTwitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-ivory/70 hover:text-gold hover:border-gold transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2 text-sm text-ivory/60">
            {["About", "Menu", "Gallery", "Reservation", "Contact"].map((l) => (
              <li key={l}>
                <Link to={`/${l.toLowerCase()}`} className="hover:text-gold transition-colors">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-widest">Contact</h4>
          <ul className="space-y-3 text-sm text-ivory/60">
            <li className="flex items-center gap-2"><FiMapPin className="text-gold" /> 123 Gold Street, Karachi</li>
            <li className="flex items-center gap-2"><FiPhone className="text-gold" /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><FiMail className="text-gold" /> info@luxerestaurant.com</li>
          </ul>
        </div>

        <div>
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
            <button className="btn-gold !py-2 !px-4 text-xs whitespace-nowrap">Join</button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 text-center text-ivory/40 text-xs">
        © {new Date().getFullYear()} Luxe Restaurant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
