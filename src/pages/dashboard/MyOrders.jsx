import { useEffect, useState } from "react";
import api from "../../api/axios";

const statusColors = {
  Pending: "bg-yellow-500/20 text-yellow-400",
  Preparing: "bg-blue-500/20 text-blue-400",
  Ready: "bg-purple-500/20 text-purple-400",
  Completed: "bg-green-500/20 text-green-400",
  Cancelled: "bg-red-500/20 text-red-400",
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/my-orders").then((res) => {
      setOrders(res.data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="glass rounded-2xl p-8 text-ivory/50">Loading orders...</div>;

  return (
    <div className="space-y-4">
      {orders.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-ivory/50">No orders yet.</div>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="glass rounded-2xl p-6">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
              <div>
                <p className="text-gold font-semibold">{order.orderNumber}</p>
                <p className="text-ivory/40 text-xs">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[order.status]}`}>
                {order.status}
              </span>
            </div>
            <div className="space-y-1 text-sm text-ivory/60 mb-4">
              {order.items.map((it, i) => (
                <div key={i} className="flex justify-between">
                  <span>{it.name} x{it.quantity}</span>
                  <span>Rs. {it.price * it.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3 flex justify-between font-semibold text-ivory">
              <span>Total</span>
              <span className="text-gold">Rs. {order.total.toFixed(0)}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
