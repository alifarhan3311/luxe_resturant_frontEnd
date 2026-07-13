import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiX, FiTag } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import api from "../api/axios";
import Reveal from "../components/Reveal";

const Cart = () => {
  const { cart, removeFromCart, increaseQty, decreaseQty, subtotal, coupon, setCoupon, removeCoupon } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [applying, setApplying] = useState(false);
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

  const discount = coupon?.discount || 0;
  const estimatedTotal = Math.max(0, subtotal - discount);

  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-6">
      <Reveal>
        <h1 className="font-display text-5xl text-ivory font-semibold mb-10">
          Your <span className="text-gold italic">Cart</span>
        </h1>
      </Reveal>

      {cart.length === 0 ? (
        <Reveal className="glass rounded-2xl p-16 text-center">
          <p className="text-ivory/60 mb-6">Your cart is empty.</p>
          <Link to="/menu" className="btn-gold">Browse Menu</Link>
        </Reveal>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, i) => (
              <Reveal key={item._id} delay={i * 0.05}>
                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <img
                    src={item.images?.[0] || "https://placehold.co/100x100/1a1a1a/D4AF37?text=Dish"}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-display text-lg text-ivory">{item.name}</h3>
                    <p className="text-gold text-sm">Rs. {item.discountPrice || item.price}</p>
                  </div>
                  <div className="flex items-center gap-3 glass rounded-full px-3 py-1.5">
                    <button onClick={() => decreaseQty(item._id)} className="text-gold"><FiMinus size={14} /></button>
                    <span className="w-5 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => increaseQty(item._id)} className="text-gold"><FiPlus size={14} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className="text-red-400/70 hover:text-red-400">
                    <FiTrash2 />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="glass rounded-2xl p-6 sticky top-28">
              <h3 className="font-display text-2xl text-ivory mb-6">Order Summary</h3>
              <div className="mb-6">
                {coupon ? (
                  /* Applied coupon — show tag + remove button */
                  <div className="flex items-center justify-between bg-gold/10 border border-gold/30 rounded-lg px-4 py-2.5">
                    <div className="flex items-center gap-2 text-sm text-gold">
                      <FiTag size={14} />
                      <span className="font-semibold">{coupon.code}</span>
                      <span className="text-ivory/50">— Rs. {coupon.discount.toFixed(0)} off</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-ivory/40 hover:text-red-400 transition-colors ml-2"
                      title="Remove coupon"
                    >
                      <FiX size={16} />
                    </button>
                  </div>
                ) : (
                  /* Coupon input */
                  <div className="flex gap-2">
                    <input
                      placeholder="Coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                      className="input-field !py-2 text-sm uppercase"
                    />
                    <button
                      onClick={applyCoupon}
                      disabled={applying}
                      className="btn-outline !py-2 !px-4 text-xs whitespace-nowrap"
                    >
                      {applying ? "..." : "Apply"}
                    </button>
                  </div>
                )}
              </div>
              <div className="space-y-3 text-sm text-ivory/60">
                <div className="flex justify-between"><span>Subtotal</span><span>Rs. {subtotal.toFixed(0)}</span></div>
                {discount > 0 && (
                  <div className="flex justify-between text-gold"><span>Discount</span><span>-Rs. {discount.toFixed(0)}</span></div>
                )}
                <p className="text-xs text-ivory/40">Tax & delivery calculated at checkout.</p>
              </div>
              <div className="border-t border-white/10 mt-4 pt-4 flex justify-between text-ivory font-semibold text-lg">
                <span>Estimated Total</span>
                <span className="text-gold">Rs. {estimatedTotal.toFixed(0)}</span>
              </div>
              <button onClick={() => navigate("/checkout")} className="btn-gold w-full mt-6">
                Proceed to Checkout <FiArrowRight />
              </button>
            </div>
          </Reveal>
        </div>
      )}
    </div>
  );
};

export default Cart;
