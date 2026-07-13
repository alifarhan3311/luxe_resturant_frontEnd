import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiX, FiTag, FiShoppingBag } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import api from "../api/axios";
import TextReveal from "../components/TextReveal";
import MagneticButton from "../components/MagneticButton";
import Reveal from "../components/Reveal";

const Cart = () => {
  const { cart, removeFromCart, increaseQty, decreaseQty, subtotal, coupon, setCoupon, removeCoupon } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [applying,   setApplying]   = useState(false);
  const navigate = useNavigate();

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setApplying(true);
    try {
      const { data } = await api.post("/coupons/validate", { code: couponCode, subtotal });
      setCoupon(data.data);
      toast.success(`Coupon applied: -Rs. ${data.data.discount.toFixed(0)}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setApplying(false);
    }
  };

  const discount       = coupon?.discount || 0;
  const estimatedTotal = Math.max(0, subtotal - discount);

  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-6">
      <Reveal>
        <TextReveal
          text="Your Cart"
          className="font-display text-5xl text-ivory font-semibold mb-10"
          stagger={0.1}
        />
      </Reveal>

      {cart.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-16 text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-gold/30 flex justify-center mb-6"
          >
            <FiShoppingBag size={64} />
          </motion.div>
          <p className="text-ivory/60 mb-6 text-lg">Your cart is empty.</p>
          <MagneticButton>
            <Link to="/menu" className="btn-gold">Browse Menu <FiArrowRight /></Link>
          </MagneticButton>
        </motion.div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item, i) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, x: -30, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0,   scale: 1    }}
                  exit={{
                    opacity: 0, x: 60, scale: 0.95,
                    transition: { duration: 0.25 }
                  }}
                  transition={{ delay: i * 0.04, type: "spring", stiffness: 260, damping: 22 }}
                  className="glass rounded-xl p-4 flex items-center gap-4"
                >
                <motion.img
                  src={item.images?.[0] || "https://placehold.co/100x100/1a1a1a/D4AF37?text=Dish"}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover shrink-0 transition-transform duration-300 group-hover:scale-105"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.3 }}
                  onError={(e) => { e.target.src = "https://placehold.co/100x100/1a1a1a/D4AF37?text=Dish"; }}
                />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg text-ivory truncate">{item.name}</h3>
                    <p className="text-gold text-sm">Rs. {item.discountPrice || item.price}</p>
                  </div>

                  {/* Qty control */}
                  <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => decreaseQty(item._id)}
                      className="text-gold"
                    >
                      <FiMinus size={13} />
                    </motion.button>
                    <motion.span
                      key={item.quantity}
                      initial={{ scale: 1.3, opacity: 0.5 }}
                      animate={{ scale: 1,   opacity: 1   }}
                      className="w-5 text-center text-sm font-semibold text-ivory"
                    >
                      {item.quantity}
                    </motion.span>
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => increaseQty(item._id)}
                      className="text-gold"
                    >
                      <FiPlus size={13} />
                    </motion.button>
                  </div>

                  {/* Line total */}
                  <span className="text-ivory/70 text-sm w-20 text-right shrink-0">
                    Rs. {((item.discountPrice || item.price) * item.quantity).toLocaleString()}
                  </span>

                  {/* Remove */}
                  <motion.button
                    whileHover={{ scale: 1.15, color: "#f87171" }}
                    whileTap={{  scale: 0.85 }}
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-400/60 transition-colors ml-1"
                  >
                    <FiTrash2 size={16} />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <Reveal delay={0.15}>
            <div className="glass rounded-2xl p-6 sticky top-28">
              <h3 className="font-display text-2xl text-ivory mb-6">Summary</h3>

              {/* Coupon */}
              <div className="mb-6">
                <AnimatePresence mode="wait">
                  {coupon ? (
                    <motion.div
                      key="applied"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1   }}
                      exit={{   opacity: 0, scale: 0.95 }}
                      className="flex items-center justify-between bg-gold/10 border border-gold/30 rounded-lg px-4 py-2.5"
                    >
                      <div className="flex items-center gap-2 text-sm text-gold">
                        <FiTag size={13} />
                        <span className="font-semibold">{coupon.code}</span>
                        <span className="text-ivory/40">—Rs. {coupon.discount.toFixed(0)} off</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1, color: "#f87171" }}
                        onClick={removeCoupon}
                        className="text-ivory/40 ml-2"
                      >
                        <FiX size={15} />
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="input"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{   opacity: 0 }}
                      className="flex gap-2"
                    >
                      <input
                        placeholder="Coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                        className="input-field !py-2 text-sm uppercase"
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{  scale: 0.95 }}
                        onClick={applyCoupon}
                        disabled={applying}
                        className="btn-outline !py-2 !px-4 text-xs whitespace-nowrap"
                      >
                        {applying ? "..." : "Apply"}
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Totals */}
              <div className="space-y-3 text-sm text-ivory/60">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toFixed(0)}</span>
                </div>
                <AnimatePresence>
                  {discount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{   opacity: 0, height: 0     }}
                      className="flex justify-between text-gold"
                    >
                      <span>Discount</span>
                      <span>-Rs. {discount.toFixed(0)}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <p className="text-xs text-ivory/30">Tax & delivery calculated at checkout.</p>
              </div>

              <div className="border-t border-white/10 mt-4 pt-4 flex justify-between text-ivory font-semibold text-lg">
                <span>Estimated Total</span>
                <motion.span
                  key={estimatedTotal}
                  initial={{ scale: 1.1, color: "#D4AF37" }}
                  animate={{ scale: 1,   color: "#D4AF37" }}
                  className="text-gold"
                >
                  Rs. {estimatedTotal.toFixed(0)}
                </motion.span>
              </div>

              <MagneticButton className="w-full mt-6" strength={0.2}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{  scale: 0.97 }}
                  onClick={() => navigate("/checkout")}
                  className="btn-gold w-full gap-2"
                >
                  Proceed to Checkout <FiArrowRight />
                </motion.button>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      )}
    </div>
  );
};

export default Cart;
