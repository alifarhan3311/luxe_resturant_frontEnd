import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiShoppingBag, FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import MagneticButton from "./MagneticButton";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reservation", to: "/reservation" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-charcoal/90 backdrop-blur-md shadow-glass py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl md:text-3xl text-gold tracking-widest">
          <motion.span
            whileHover={{ letterSpacing: "0.2em" }}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            LUXE
          </motion.span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm uppercase tracking-wider transition-colors relative group ${
                  isActive ? "text-gold" : "text-ivory/80 hover:text-gold"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {/* Underline slide animation */}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-px bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? "100%" : 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.25 }}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <MagneticButton strength={0.5}>
            <Link to="/cart" className="relative text-ivory hover:text-gold transition-colors">
              <FiShoppingBag size={22} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{   scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="absolute -top-2 -right-2 bg-gold text-charcoal text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </MagneticButton>

          {user ? (
            <div className="relative group hidden md:block">
              <MagneticButton strength={0.4}>
                <button className="flex items-center gap-2 text-ivory hover:text-gold transition-colors">
                  <FiUser size={20} />
                  <span className="text-sm">{user.name.split(" ")[0]}</span>
                </button>
              </MagneticButton>
              <div className="absolute right-0 mt-2 w-44 glass rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  to={user.role === "admin" ? "/admin" : "/dashboard"}
                  className="block px-4 py-3 text-sm hover:bg-white/5"
                >
                  {user.role === "admin" ? "Admin Panel" : "My Dashboard"}
                </Link>
                <button
                  onClick={() => { logout(); navigate("/"); }}
                  className="block w-full text-left px-4 py-3 text-sm hover:bg-white/5 text-red-400"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <MagneticButton strength={0.4}>
              <Link to="/login" className="hidden md:inline-block btn-outline !py-2 !px-6 text-xs">
                Login
              </Link>
            </MagneticButton>
          )}

          <button className="lg:hidden text-ivory" onClick={() => setOpen(!open)}>
            {open ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-charcoal/95 backdrop-blur-md overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="text-ivory/90 hover:text-gold text-sm uppercase tracking-wider py-2 border-b border-white/5"
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link to={user.role === "admin" ? "/admin" : "/dashboard"} onClick={() => setOpen(false)} className="text-gold text-sm py-2">
                    {user.role === "admin" ? "Admin Panel" : "My Dashboard"}
                  </Link>
                  <button onClick={() => { logout(); setOpen(false); navigate("/"); }} className="text-red-400 text-sm text-left py-2">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="text-gold text-sm py-2">
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
