import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiLock, FiArrowRight, FiCheck, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import MagneticButton from "../components/MagneticButton";
import TextReveal from "../components/TextReveal";

const passwordRules = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "One uppercase letter",  test: (p) => /[A-Z]/.test(p) },
  { label: "One number",            test: (p) => /[0-9]/.test(p) },
];

const Signup = () => {
  const [form,    setForm]    = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [showPwdHints, setShowPwdHints] = useState(false);
  const { signup } = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8)        return toast.error("Password must be at least 8 characters");
    if (!/[A-Z]/.test(form.password))    return toast.error("Password must contain one uppercase letter");
    if (!/[0-9]/.test(form.password))    return toast.error("Password must contain one number");
    setLoading(true);
    try {
      await signup(form);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: "name",     type: "text",     Icon: FiUser,  placeholder: "Full Name",     autocomplete: "name"      },
    { key: "email",    type: "email",    Icon: FiMail,  placeholder: "Email Address", autocomplete: "email"     },
    { key: "phone",    type: "tel",      Icon: FiPhone, placeholder: "Phone Number",  autocomplete: "tel"       },
    { key: "password", type: "password", Icon: FiLock,  placeholder: "Password (min. 8 chars, 1 uppercase, 1 number)", autocomplete: "new-password" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">

      {/* Background orbs */}
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-gold/5 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-60 h-60 rounded-full bg-gold/5 blur-3xl pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0,  filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass rounded-2xl p-10 w-full max-w-md relative z-10"
      >
        {/* Gold accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl origin-left"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
        />

        <div className="text-center mb-8">
          <TextReveal
            text="Join Luxe"
            className="font-display text-4xl text-ivory justify-center mb-2"
            stagger={0.1}
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-ivory/50 text-sm"
          >
            Create an account to reserve tables & order online.
          </motion.p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map(({ key, type, Icon, placeholder, autocomplete }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0  }}
              transition={{ delay: 0.35 + i * 0.07 }}
              className="relative"
            >
              <Icon
                size={15}
                className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                  focused === key ? "text-gold" : "text-ivory/30"
                }`}
              />
              <input
                type={type}
                required={key !== "phone"}
                placeholder={placeholder}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                onFocus={() => { setFocused(key); if (key === "password") setShowPwdHints(true); }}
                onBlur={() => setFocused(null)}
                autoComplete={autocomplete}
                className={`input-field pl-11 transition-all duration-200 ${
                  focused === key ? "border-gold/60 shadow-[0_0_0_3px_rgba(212,175,55,0.12)]" : ""
                }`}
              />
            </motion.div>
          ))}

          {/* Password strength hints */}
          {showPwdHints && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="glass rounded-xl p-3 space-y-1.5"
            >
              {passwordRules.map(({ label, test }) => {
                const ok = test(form.password);
                return (
                  <motion.div
                    key={label}
                    animate={{ color: ok ? "#4ade80" : "rgba(245,243,238,0.4)" }}
                    className="flex items-center gap-2 text-xs"
                  >
                    <motion.span animate={{ scale: ok ? [1, 1.3, 1] : 1 }}>
                      {ok ? <FiCheck size={12} /> : <FiX size={12} />}
                    </motion.span>
                    {label}
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: 0.65 }}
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
                    Creating account...
                  </>
                ) : (
                  <> Create Account <FiArrowRight size={16} /> </>
                )}
              </motion.button>
            </MagneticButton>
          </motion.div>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="text-center text-ivory/50 text-sm mt-8"
        >
          Already have an account?{" "}
          <Link to="/login" className="text-gold hover:underline">Sign In</Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Signup;
