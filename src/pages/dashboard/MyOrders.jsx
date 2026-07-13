import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiShoppingBag, FiClock } from "react-icons/fi";
import api from "../../api/axios";

const statusColors = {
  Pending:   "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20",
  Preparing: "bg-blue-500/20   text-blue-400   border border-blue-500/20",
  Ready:     "bg-purple-500/20 text-purple-400  border border-purple-500/20",
  Completed: "bg-green-500/20  text-green-400   border border-green-500/20",
  Cancelled: "bg-red-500/20    text-red-400     border border-red-500/20",
};

const statusIcons = {
  Pending:   "🕐",
  Preparing: "👨‍🍳",
  Ready:     "✅",
  Completed: "🎉",
  Cancelled: "❌",
};

const MyOrders = () => {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/my-orders").then((res) => {
      setOrders(res.data.data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton rounded-2xl h-32" />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-4"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
    >
      {orders.length === 0 ? (
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="glass rounded-2xl p-12 text-center"
        >
          <FiShoppingBag className="text-gold/30 mx-auto mb-4" size={48} />
          <p className="text-ivory/50">No orders yet. Start browsing our menu!</p>
        </motion.div>
      ) : (
        orders.map((order) => (
          <motion.div
            key={order._id}
            variants={{
              hidden:  { opacity: 0, y: 20, scale: 0.98 },
              visible: { opacity: 1, y: 0,  scale: 1,
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
            }}
            whileHover={{ y: -3, boxShadow: "0 16px 40px rgba(0,0,0,0.3)" }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="glass rounded-2xl p-6"
          >
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <div>
                <p className="text-gold font-semibold text-lg">{order.orderNumber}</p>
                <div className="flex items-center gap-1.5 text-ivory/40 text-xs mt-0.5">
                  <FiClock size={11} />
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                className={`text-xs px-3 py-1.5 rounded-full font-medium flex items-center gap-1.5 ${statusColors[order.status]}`}
              >
                <span>{statusIcons[order.status]}</span>
                {order.status}
              </motion.span>
            </div>

            {/* Items */}
            <div className="space-y-1 text-sm text-ivory/60 mb-4">
              {order.items.map((it, i) => (
                <div key={i} className="flex justify-between">
                  <span>{it.name} <span className="text-ivory/30">×{it.quantity}</span></span>
                  <span>Rs. {(it.price * it.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t border-white/10 pt-3 flex justify-between font-semibold text-ivory">
              <span className="text-ivory/60 text-sm">Total</span>
              <span className="text-gold">Rs. {order.total.toFixed(0)}</span>
            </div>
          </motion.div>
        ))
      )}
    </motion.div>
  );
};

export default MyOrders;
