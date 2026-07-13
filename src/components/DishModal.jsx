import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiStar, FiMinus, FiPlus } from "react-icons/fi";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const DishModal = ({ dish, onClose }) => {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  if (!dish) return null;
  const price = dish.discountPrice || dish.price;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto grid md:grid-cols-2"
        >
          <div className="h-64 md:h-full">
            <img
              src={dish.images?.[0] || "https://placehold.co/500x400/1a1a1a/D4AF37?text=Dish"}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-ivory/60 hover:text-gold">
              <FiX size={24} />
            </button>
            <h2 className="font-display text-3xl text-ivory font-semibold pr-8">{dish.name}</h2>
            <div className="flex items-center gap-1 text-gold text-sm mt-2">
              <FiStar className="fill-gold" /> {dish.ratingsAverage?.toFixed(1) || "New"} ({dish.ratingsCount || 0} reviews)
            </div>
            <p className="text-ivory/60 mt-4 leading-relaxed">{dish.description}</p>

            {dish.ingredients?.length > 0 && (
              <div className="mt-4">
                <h4 className="text-gold text-xs uppercase tracking-widest mb-2">Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {dish.ingredients.map((ing, i) => (
                    <span key={i} className="text-xs bg-white/5 px-3 py-1 rounded-full text-ivory/70">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-6 mt-4 text-sm text-ivory/60">
              {dish.calories && <span>{dish.calories} kcal</span>}
              {dish.spiceLevel && <span>Spice: {dish.spiceLevel}</span>}
              <span>{dish.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}</span>
            </div>

            <div className="flex items-center justify-between mt-6">
              <span className="text-gold font-display text-3xl font-semibold">Rs. {price * qty}</span>
              <div className="flex items-center gap-3 glass rounded-full px-3 py-2">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-gold">
                  <FiMinus />
                </button>
                <span className="w-6 text-center">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="text-gold">
                  <FiPlus />
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                addToCart(dish, qty);
                onClose();
              }}
              disabled={!dish.isAvailable}
              className="btn-gold w-full mt-6 disabled:opacity-40"
            >
              {dish.isAvailable ? "Add to Cart" : "Sold Out"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DishModal;
