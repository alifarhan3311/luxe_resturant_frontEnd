import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const statuses = ["Pending", "Preparing", "Ready", "Completed", "Cancelled"];
const statusColors = {
  Pending: "bg-yellow-500/20 text-yellow-400",
  Preparing: "bg-blue-500/20 text-blue-400",
  Ready: "bg-purple-500/20 text-purple-400",
  Completed: "bg-green-500/20 text-green-400",
  Cancelled: "bg-red-500/20 text-red-400",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const load = async () => {
    setLoading(true);
    const params = {};
    if (filter) params.status = filter;
    const { data } = await api.get("/orders", { params });
    setOrders(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success("Order status updated");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl text-ivory">Orders</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field !w-auto">
          <option value="">All Statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {loading ? (
          <p className="text-ivory/50">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-ivory/50">No orders found.</div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="glass rounded-2xl p-5">
              <div
                className="flex flex-wrap justify-between items-center gap-3 cursor-pointer"
                onClick={() => setExpanded(expanded === order._id ? null : order._id)}
              >
                <div>
                  <p className="text-gold font-semibold">{order.orderNumber}</p>
                  <p className="text-ivory/50 text-xs">{order.user?.name} • {order.user?.phone}</p>
                </div>
                <p className="text-ivory/40 text-xs">{new Date(order.createdAt).toLocaleString()}</p>
                <span className="text-ivory font-semibold">Rs. {order.total.toFixed(0)}</span>
                <select
                  value={order.status}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className={`text-xs px-3 py-1.5 rounded-full border-0 ${statusColors[order.status]}`}
                >
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {expanded === order._id && (
                <div className="mt-4 pt-4 border-t border-white/10 grid md:grid-cols-2 gap-6 text-sm">
                  <div>
                    <p className="text-gold text-xs uppercase tracking-widest mb-2">Items</p>
                    {order.items.map((it, i) => (
                      <div key={i} className="flex justify-between text-ivory/60 py-1">
                        <span>{it.name} x{it.quantity}</span>
                        <span>Rs. {it.price * it.quantity}</span>
                      </div>
                    ))}
                    <div className="border-t border-white/10 mt-2 pt-2 space-y-1 text-ivory/50 text-xs">
                      <div className="flex justify-between"><span>Subtotal</span><span>Rs. {order.subtotal.toFixed(0)}</span></div>
                      <div className="flex justify-between"><span>Tax</span><span>Rs. {order.tax.toFixed(0)}</span></div>
                      <div className="flex justify-between"><span>Delivery</span><span>Rs. {order.deliveryCharge}</span></div>
                      {order.discount > 0 && <div className="flex justify-between"><span>Discount</span><span>-Rs. {order.discount.toFixed(0)}</span></div>}
                    </div>
                  </div>
                  <div>
                    <p className="text-gold text-xs uppercase tracking-widest mb-2">Delivery Info</p>
                    <p className="text-ivory/60">{order.orderType === "pickup" ? "Pickup order" : `${order.address?.street}, ${order.address?.city}`}</p>
                    <p className="text-ivory/60 mt-1">Payment: {order.paymentMethod.toUpperCase()} ({order.paymentStatus})</p>
                    {order.notes && <p className="text-ivory/40 mt-2 text-xs">Note: {order.notes}</p>}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
