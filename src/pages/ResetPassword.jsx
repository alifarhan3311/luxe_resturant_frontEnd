import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import Reveal from "../components/Reveal";

const ResetPassword = () => {
  const { resettoken } = useParams();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.put(`/auth/reset-password/${resettoken}`, { password });
      localStorage.setItem("token", data.token);
      toast.success("Password reset successfully!");
      navigate("/login");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <Reveal className="glass rounded-2xl p-10 w-full max-w-md">
        <h1 className="font-display text-4xl text-ivory text-center mb-8">
          Set New <span className="text-gold italic">Password</span>
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            required
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
          />
          <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </Reveal>
    </div>
  );
};

export default ResetPassword;
