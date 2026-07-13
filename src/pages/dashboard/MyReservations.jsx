import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const statusColors = {
  Pending: "bg-yellow-500/20 text-yellow-400",
  Approved: "bg-green-500/20 text-green-400",
  Rejected: "bg-red-500/20 text-red-400",
  Completed: "bg-blue-500/20 text-blue-400",
  Cancelled: "bg-gray-500/20 text-gray-400",
};

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    api.get("/reservations/my-reservations").then((res) => {
      setReservations(res.data.data);
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    try {
      await api.delete(`/reservations/${id}`);
      toast.success("Reservation cancelled");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <div className="glass rounded-2xl p-8 text-ivory/50">Loading reservations...</div>;

  return (
    <div className="space-y-4">
      {reservations.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-ivory/50">No reservations yet.</div>
      ) : (
        reservations.map((r) => (
          <div key={r._id} className="glass rounded-2xl p-6 flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="text-ivory font-semibold">
                {new Date(r.date).toDateString()} at {r.time}
              </p>
              <p className="text-ivory/50 text-sm">{r.guests} guests</p>
              {r.specialRequest && <p className="text-ivory/40 text-xs mt-1">Note: {r.specialRequest}</p>}
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[r.status]}`}>{r.status}</span>
              {r.status === "Pending" && (
                <button onClick={() => cancel(r._id)} className="text-red-400 text-xs hover:underline">
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyReservations;
