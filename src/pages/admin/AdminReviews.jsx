import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState("Pending");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get("/reviews/admin", { params: filter ? { status: filter } : {} });
    setReviews(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const moderate = async (id, status) => {
    try {
      await api.put(`/reviews/${id}`, { status });
      toast.success(`Review ${status.toLowerCase()}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteReview = async (id) => {
    if (!confirm("Delete this review?")) return;
    try {
      await api.delete(`/reviews/${id}`);
      toast.success("Review deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl text-ivory">Reviews</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field !w-auto">
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="space-y-3">
        {loading ? (
          <p className="text-ivory/50">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-ivory/50">No reviews found.</div>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="glass rounded-2xl p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-ivory font-semibold">{r.user?.name}</p>
                  <p className="text-gold text-sm">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                </div>
                <span className="text-xs text-ivory/40">{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-ivory/60 text-sm mt-2">{r.comment}</p>
              <div className="flex gap-3 mt-4">
                {r.status !== "Approved" && (
                  <button onClick={() => moderate(r._id, "Approved")} className="text-xs text-green-400 hover:underline">Approve</button>
                )}
                {r.status !== "Rejected" && (
                  <button onClick={() => moderate(r._id, "Rejected")} className="text-xs text-yellow-400 hover:underline">Reject</button>
                )}
                <button onClick={() => deleteReview(r._id)} className="text-xs text-red-400 hover:underline">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminReviews;
