import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import Reveal from "../components/Reveal";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      setSent(true);
      toast.success("Reset link sent to your email");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <Reveal className="glass rounded-2xl p-10 w-full max-w-md">
        <h1 className="font-display text-4xl text-ivory text-center mb-2">
          Reset <span className="text-gold italic">Password</span>
        </h1>
        <p className="text-ivory/50 text-center text-sm mb-8">
          Enter your email and we'll send you a link to reset your password.
        </p>

        {sent ? (
          <p className="text-gold text-center text-sm">Check your inbox for the reset link.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
            <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}

        <p className="text-center text-ivory/50 text-sm mt-8">
          Remembered it? <Link to="/login" className="text-gold hover:underline">Back to Login</Link>
        </p>
      </Reveal>
    </div>
  );
};

export default ForgotPassword;
