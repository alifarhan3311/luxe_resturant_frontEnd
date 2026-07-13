import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { FiCreditCard, FiShoppingBag, FiLock, FiTag, FiX } from "react-icons/fi";

import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Reveal from "../components/Reveal";
import StripePaymentForm from "../components/StripePaymentForm";

// Stripe publishable key — set VITE_STRIPE_PUBLISHABLE_KEY in frontend/.env
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise =
  stripePublishableKey && !stripePublishableKey.includes("xxxx")
    ? loadStripe(stripePublishableKey)
    : null;

const Checkout = () => {
  const { cart, subtotal, coupon, removeCoupon, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [settings, setSettings]         = useState(null);
  const [orderType, setOrderType]       = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing]           = useState(false);

  // Stripe state
  const [clientSecret, setClientSecret] = useState(null);
  const [stripeTotal, setStripeTotal]   = useState(null);
  const [loadingIntent, setLoadingIntent] = useState(false);

  const [address, setAddress] = useState({
    street: "", city: "", state: "", zip: "", phone: user?.phone || "",
  });

  useEffect(() => {
    api.get("/settings").then((res) => setSettings(res.data.data));
    if (cart.length === 0) navigate("/menu");
  }, []);

  // Clear Stripe intent whenever key inputs change
  useEffect(() => {
    setClientSecret(null);
    setStripeTotal(null);
  }, [orderType, coupon]);

  /* ── Derived totals ── */
  const discount        = coupon?.discount || 0;
  const taxPercent      = settings?.taxPercent ?? 5;
  const deliveryCharge  = orderType === "pickup" ? 0 : (settings?.deliveryCharge ?? 150);
  const tax             = ((subtotal - discount) * taxPercent) / 100;
  const total           = Math.max(0, subtotal - discount + tax + deliveryCharge);

  /* ── Validation ── */
  const validateAddress = () => {
    if (orderType === "delivery" && (!address.street || !address.city || !address.phone)) {
      toast.error("Please complete your delivery address");
      return false;
    }
    return true;
  };

  /* ── COD order ── */
  const placeCODOrder = async () => {
    if (!validateAddress()) return;
    setPlacing(true);
    try {
      const { data } = await api.post("/orders", {
        items: cart.map((i) => ({ menuItem: i._id, quantity: i.quantity })),
        address,
        orderType,
        paymentMethod: "cod",
        couponCode: coupon?.code,
      });
      clearCart();
      toast.success(`Order ${data.data.orderNumber} placed!`);
      navigate("/dashboard/orders");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPlacing(false);
    }
  };

  /* ── Get Stripe PaymentIntent ── */
  const initiateStripePayment = async () => {
    if (!validateAddress()) return;
    if (!stripePromise) {
      toast.error("Stripe is not configured. Add your publishable key to frontend/.env");
      return;
    }
    setLoadingIntent(true);
    try {
      const { data } = await api.post("/orders/create-payment-intent", {
        items: cart.map((i) => ({ menuItem: i._id, quantity: i.quantity })),
        couponCode: coupon?.code,
        orderType,
      });
      setClientSecret(data.clientSecret);
      setStripeTotal(data.amount);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoadingIntent(false);
    }
  };

  /* ── After Stripe payment succeeds — create order in DB ── */
  const handleStripeSuccess = async (paymentIntentId) => {
    try {
      const { data } = await api.post("/orders", {
        items: cart.map((i) => ({ menuItem: i._id, quantity: i.quantity })),
        address,
        orderType,
        paymentMethod: "stripe",
        couponCode: coupon?.code,
        paymentIntentId,
      });
      clearCart();
      toast.success(`Order ${data.data.orderNumber} confirmed!`);
      navigate("/dashboard/orders");
    } catch (err) {
      toast.error(`Payment succeeded but order creation failed: ${err.message}`);
    }
  };

  /* ── Stripe Elements appearance ── */
  const stripeAppearance = {
    theme: "night",
    variables: {
      colorPrimary:     "#D4AF37",
      colorBackground:  "#1a1a1c",
      colorText:        "#F5F3EE",
      colorDanger:      "#ef4444",
      fontFamily:       "system-ui, sans-serif",
      spacingUnit:      "4px",
      borderRadius:     "10px",
    },
  };

  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-6">
      <Reveal>
        <h1 className="font-display text-5xl text-ivory font-semibold mb-10">
          <span className="text-gold italic">Checkout</span>
        </h1>
      </Reveal>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── Left column ── */}
        <div className="lg:col-span-2 space-y-6">

          {/* Order Type */}
          <Reveal className="glass rounded-2xl p-6">
            <h3 className="font-display text-xl text-ivory mb-4">Order Type</h3>
            <div className="flex gap-4">
              {["delivery", "pickup"].map((t) => (
                <button
                  key={t}
                  onClick={() => setOrderType(t)}
                  className={`flex-1 py-3 rounded-lg capitalize transition-colors ${
                    orderType === t
                      ? "bg-gold text-charcoal font-semibold"
                      : "glass text-ivory/60 hover:text-ivory"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Delivery Address */}
          {orderType === "delivery" && (
            <Reveal delay={0.1} className="glass rounded-2xl p-6">
              <h3 className="font-display text-xl text-ivory mb-4">Delivery Address</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input placeholder="Street Address" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} className="input-field md:col-span-2" />
                <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="input-field" />
                <input placeholder="State / Province" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="input-field" />
                <input placeholder="ZIP / Postal Code" value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} className="input-field" />
                <input placeholder="Phone Number" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} className="input-field" />
              </div>
            </Reveal>
          )}

          {/* Payment Method */}
          <Reveal delay={0.2} className="glass rounded-2xl p-6">
            <h3 className="font-display text-xl text-ivory mb-4">Payment Method</h3>
            <div className="flex gap-4 mb-5">
              <button
                onClick={() => { setPaymentMethod("cod"); setClientSecret(null); }}
                className={`flex-1 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                  paymentMethod === "cod" ? "bg-gold text-charcoal font-semibold" : "glass text-ivory/60 hover:text-ivory"
                }`}
              >
                <FiShoppingBag size={16} /> Cash on Delivery
              </button>
              <button
                onClick={() => { setPaymentMethod("stripe"); setClientSecret(null); }}
                className={`flex-1 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                  paymentMethod === "stripe" ? "bg-gold text-charcoal font-semibold" : "glass text-ivory/60 hover:text-ivory"
                }`}
              >
                <FiCreditCard size={16} /> Card Payment
              </button>
            </div>

            {/* ── Stripe Payment UI ── */}
            {paymentMethod === "stripe" && (
              <div className="mt-2">
                {!clientSecret ? (
                  <div className="space-y-3">
                    <p className="text-xs text-ivory/40 flex items-center gap-1.5">
                      <FiLock size={11} />
                      Your card details are processed securely by Stripe — we never see them.
                    </p>
                    <button
                      onClick={initiateStripePayment}
                      disabled={loadingIntent}
                      className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <FiCreditCard size={16} />
                      {loadingIntent ? "Preparing payment..." : "Enter Card Details"}
                    </button>
                    {!stripePromise && (
                      <p className="text-amber-400 text-xs bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                        ⚠ Stripe not configured. Add <code>VITE_STRIPE_PUBLISHABLE_KEY</code> to <code>frontend/.env</code>
                      </p>
                    )}
                  </div>
                ) : (
                  <Elements
                    stripe={stripePromise}
                    options={{ clientSecret, appearance: stripeAppearance }}
                  >
                    <StripePaymentForm
                      onSuccess={handleStripeSuccess}
                      total={stripeTotal}
                    />
                  </Elements>
                )}
              </div>
            )}
          </Reveal>
        </div>

        {/* ── Right column — Order Summary ── */}
        <Reveal delay={0.3}>
          <div className="glass rounded-2xl p-6 sticky top-28">
            <h3 className="font-display text-2xl text-ivory mb-6">Order Summary</h3>

            {/* Cart items */}
            <div className="space-y-2 max-h-48 overflow-y-auto mb-4 pr-1 custom-scroll">
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between text-sm text-ivory/60">
                  <span className="truncate pr-2">{item.name} <span className="text-ivory/30">×{item.quantity}</span></span>
                  <span className="shrink-0">Rs. {((item.discountPrice || item.price) * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>

            {/* Applied coupon */}
            {coupon && (
              <div className="flex items-center justify-between bg-gold/10 border border-gold/30 rounded-lg px-3 py-2 mb-3">
                <div className="flex items-center gap-1.5 text-xs text-gold">
                  <FiTag size={12} />
                  <span className="font-semibold">{coupon.code}</span>
                  <span className="text-ivory/40">— Rs. {coupon.discount.toFixed(0)} off</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-ivory/30 hover:text-red-400 transition-colors"
                  title="Remove coupon"
                >
                  <FiX size={14} />
                </button>
              </div>
            )}

            {/* Totals */}
            <div className="border-t border-white/10 pt-4 space-y-2 text-sm text-ivory/60">
              <div className="flex justify-between"><span>Subtotal</span><span>Rs. {subtotal.toFixed(0)}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-gold">
                  <span>Discount</span><span>-Rs. {discount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between"><span>Tax ({taxPercent}%)</span><span>Rs. {tax.toFixed(0)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{deliveryCharge > 0 ? `Rs. ${deliveryCharge}` : "Free"}</span></div>
            </div>

            <div className="border-t border-white/10 mt-4 pt-4 flex justify-between text-ivory font-semibold text-lg">
              <span>Total</span>
              <span className="text-gold">Rs. {total.toFixed(0)}</span>
            </div>

            {/* COD place order button (Stripe has its own button inside the form) */}
            {paymentMethod === "cod" && (
              <button
                onClick={placeCODOrder}
                disabled={placing}
                className="btn-gold w-full mt-6 disabled:opacity-50"
              >
                {placing ? "Placing Order..." : "Place Order"}
              </button>
            )}

            {paymentMethod === "stripe" && !clientSecret && (
              <p className="text-xs text-ivory/30 text-center mt-4">
                Click "Enter Card Details" above to pay
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Checkout;
