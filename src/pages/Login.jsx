import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import MagneticButton from "../components/MagneticButton";
import TextReveal from "../components/TextReveal";

const Login = () => {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [focused,  setFocused]  = useState(null);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">

      {/* Ambient background orbs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gold/5 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none"
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0,  filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass rounded-2xl p-10 w-full max-w-md relative z-10"
      >
        {/* Gold top accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl origin-left"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
        />

        <div className="text-center mb-8">
          <TextReveal
            text="Welcome Back"
            className="font-display text-4xl text-ivory justify-center mb-2"
            stagger={0.08}
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-ivory/50 text-sm"
          >
            Sign in to continue your journey with us.
          </motion.p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0  }}
            transition={{ delay: 0.45 }}
            className="relative"
          >
            <FiMail
              size={16}
              className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                focused === "email" ? "text-gold" : "text-ivory/30"
              }`}
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              className={`input-field pl-11 transition-all duration-200 ${
                focused === "email" ? "border-gold/60 shadow-[0_0_0_3px_rgba(212,175,55,0.12)]" : ""
              }`}
              autoComplete="email"
            />
          </motion.div>

          {/* Password field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0  }}
            transition={{ delay: 0.5 }}
            className="relative"
          >
            <FiLock
              size={16}
              className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                focused === "password" ? "text-gold" : "text-ivory/30"
              }`}
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused(null)}
              className={`input-field pl-11 transition-all duration-200 ${
                focused === "password" ? "border-gold/60 shadow-[0_0_0_3px_rgba(212,175,55,0.12)]" : ""
              }`}
              autoComplete="current-password"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="text-right"
          >
            <Link to="/forgot-password" className="text-gold text-xs hover:underline">
              Forgot Password?
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: 0.6 }}
          >
            <MagneticButton className="w-full" strength={0.2}>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{  scale: 0.97 }}
                className="btn-gold w-full disabled:opacity-50 gap-2"
              >
                {loading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-4 h-4 border-2 border-charcoal/40 border-t-charcoal rounded-full"
                    />
                    Signing in...
                  </>
                ) : (
                  <> Sign In <FiArrowRight size={16} /> </>
                )}
              </motion.button>
            </MagneticButton>
          </motion.div>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-ivory/50 text-sm mt-8"
        >
          Don't have an account?{" "}
          <Link to="/signup" className="text-gold hover:underline">Sign Up</Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;
