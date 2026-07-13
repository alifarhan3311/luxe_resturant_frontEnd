import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i._id === item._id);
      if (existing) {
        return prev.map((i) => (i._id === item._id ? { ...i, quantity: i.quantity + qty } : i));
      }
      return [...prev, { ...item, quantity: qty }];
    });
    toast.success(`${item.name} added to cart`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i._id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) => prev.map((i) => (i._id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((i) => (i._id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const removeCoupon = () => {
    setCoupon(null);
    toast.success("Coupon removed");
  };

  const subtotal = cart.reduce(
    (sum, i) => sum + (i.discountPrice || i.price) * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        subtotal,
        coupon,
        setCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
