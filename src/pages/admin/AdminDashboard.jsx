import { useEffect, useState } from "react";
import { FiDollarSign, FiShoppingBag, FiUsers, FiCalendar } from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import api from "../../api/axios";

const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="glass rounded-2xl p-6">
    <div className="flex items-center justify-between mb-3">
      <span className="text-ivory/50 text-xs uppercase tracking-widest">{label}</span>
      <Icon className={accent} size={20} />
    </div>
    <p className="font-display text-3xl text-ivory font-semibold">{value}</p>
  </div>
);

const statusColors = {
  Pending: "bg-yellow-500/20 text-yellow-400",
  Preparing: "bg-blue-500/20 text-blue-400",
  Ready: "bg-purple-500/20 text-purple-400",
  Completed: "bg-green-500/20 text-green-400",
  Cancelled: "bg-red-500/20 text-red-400",
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data.data));
  }, []);

  if (!stats) return <p className="text-ivory/50">Loading dashboard...</p>;

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={FiDollarSign} label="Total Revenue" value={`Rs. ${stats.totalRevenue.toFixed(0)}`} accent="text-gold" />
        <StatCard icon={FiShoppingBag} label="Total Orders" value={stats.totalOrders} accent="text-blue-400" />
        <StatCard icon={FiUsers} label="Customers" value={stats.totalCustomers} accent="text-purple-400" />
        <StatCard icon={FiCalendar} label="Reservations" value={stats.totalReservations} accent="text-green-400" />
      </div>

      <div className="glass rounded-2xl p-6">
        <h3 className="font-display text-xl text-ivory mb-6">Revenue — Last 7 Days</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={stats.revenueTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="_id" stroke="rgba(255,255,255,0.4)" fontSize={12} />
            <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} />
            <Tooltip contentStyle={{ background: "#161618", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 8 }} />
            <Line type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} dot={{ fill: "#D4AF37" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-xl text-ivory mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {stats.recentOrders.map((o) => (
              <div key={o._id} className="flex justify-between items-center text-sm">
                <div>
                  <p className="text-ivory">{o.orderNumber}</p>
                  <p className="text-ivory/40 text-xs">{o.user?.name}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${statusColors[o.status]}`}>{o.status}</span>
                <span className="text-gold">Rs. {o.total.toFixed(0)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-xl text-ivory mb-4">Top Dishes</h3>
          <div className="space-y-3">
            {stats.topDishes.map((d) => (
              <div key={d._id} className="flex items-center gap-3">
                <img
                  src={d.images?.[0] || "https://placehold.co/60x60/1a1a1a/D4AF37?text=D"}
                  className="w-10 h-10 rounded-lg object-cover"
                  alt={d.name}
                  onError={(e) => { e.target.src = "https://placehold.co/60x60/1a1a1a/D4AF37?text=D"; }}
                />
                <span className="flex-1 text-ivory text-sm">{d.name}</span>
                <span className="text-gold text-sm">{d.orderCount} orders</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
