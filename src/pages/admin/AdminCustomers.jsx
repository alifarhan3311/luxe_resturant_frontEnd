import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const AdminCustomers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await api.get("/users", { params: { role: "customer" } });
    setUsers(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const toggleActive = async (u) => {
    try {
      await api.put(`/users/${u._id}`, { isActive: !u.isActive });
      toast.success(u.isActive ? "Customer deactivated" : "Customer activated");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-ivory mb-6">Customers</h2>
      <div className="glass rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ivory/50 border-b border-white/10">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-ivory/40">Loading...</td></tr>
            ) : users.map((u) => (
              <tr key={u._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4 text-ivory">{u.name}</td>
                <td className="p-4 text-ivory/60">{u.email}</td>
                <td className="p-4 text-ivory/60">{u.phone || "-"}</td>
                <td className="p-4 text-ivory/50">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="p-4">
                  <span className={`text-xs px-3 py-1 rounded-full ${u.isActive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {u.isActive ? "Active" : "Deactivated"}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => toggleActive(u)} className="text-xs text-gold hover:underline">
                    {u.isActive ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCustomers;
