import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Reveal from "../components/Reveal";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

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
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <Reveal className="glass rounded-2xl p-10 w-full max-w-md">
        <h1 className="font-display text-4xl text-ivory text-center mb-2">
          Welcome <span className="text-gold italic">Back</span>
        </h1>
        <p className="text-ivory/50 text-center text-sm mb-8">Sign in to continue your journey with us.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field"
            autoComplete="email"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            autoComplete="current-password"
          />
          <div className="text-right">
            <Link to="/forgot-password" className="text-gold text-xs hover:underline">Forgot Password?</Link>
          </div>
          <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-ivory/50 text-sm mt-8">
          Don't have an account? <Link to="/signup" className="text-gold hover:underline">Sign Up</Link>
        </p>
      </Reveal>
    </div>
  );
};

export default Login;
