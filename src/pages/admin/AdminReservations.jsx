import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const statuses = ["Pending", "Approved", "Rejected", "Completed", "Cancelled"];
const statusColors = {
  Pending: "bg-yellow-500/20 text-yellow-400",
  Approved: "bg-green-500/20 text-green-400",
  Rejected: "bg-red-500/20 text-red-400",
  Completed: "bg-blue-500/20 text-blue-400",
  Cancelled: "bg-gray-500/20 text-gray-400",
};

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const params = {};
    if (filter) params.status = filter;
    const { data } = await api.get("/reservations", { params });
    setReservations(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/reservations/${id}`, { status });
      toast.success("Reservation updated");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Group by date for a lightweight calendar-style view
  const grouped = reservations.reduce((acc, r) => {
    const key = new Date(r.date).toDateString();
    acc[key] = acc[key] || [];
    acc[key].push(r);
    return acc;
  }, {});

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl text-ivory">Reservations</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field !w-auto">
          <option value="">All Statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <p className="text-ivory/50">Loading reservations...</p>
      ) : Object.keys(grouped).length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-ivory/50">No reservations found.</div>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([date, items]) => (
            <div key={date}>
              <h3 className="text-gold font-display text-lg mb-3">{date}</h3>
              <div className="space-y-3">
                {items.map((r) => (
                  <div key={r._id} className="glass rounded-xl p-5 flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <p className="text-ivory font-semibold">{r.name} — {r.time}</p>
                      <p className="text-ivory/50 text-xs">{r.email} • {r.phone} • {r.guests} guests</p>
                      {r.specialRequest && <p className="text-ivory/40 text-xs mt-1">Note: {r.specialRequest}</p>}
                    </div>
                    <select
                      value={r.status}
                      onChange={(e) => updateStatus(r._id, e.target.value)}
                      className={`text-xs px-3 py-1.5 rounded-full border-0 ${statusColors[r.status]}`}
                    >
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminReservations;
