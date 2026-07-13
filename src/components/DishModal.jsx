import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiStar, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import MagneticButton from "./MagneticButton";

const DishModal = ({ dish, onClose }) => {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const price = dish?.discountPrice || dish?.price;

  // Render via Portal directly into document.body — bypasses ALL
  // parent z-index stacking contexts (CustomCursor, PublicLayout, etc.)
  const modal = (
    <AnimatePresence>
      {dish && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{   opacity: 0 }}
          transition={{ duration: 0.25 }}
          // z-[100000] — above CustomCursor z-[99999]
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          style={{ zIndex: 100000 }}
          onClick={onClose}
        >
          <motion.div
            key="modal-box"
            initial={{ scale: 0.88, opacity: 0, y: 40, filter: "blur(6px)" }}
            animate={{ scale: 1,    opacity: 1, y: 0,  filter: "blur(0px)" }}
            exit={{   scale: 0.88, opacity: 0, y: 40,  filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#161618] border border-white/10 backdrop-blur-md rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto grid md:grid-cols-2"
            style={{ position: "relative", zIndex: 100001 }}
          >
            {/* ── Image side ── */}
            <div className="relative h-64 md:h-full overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none min-h-[260px]">
              <img
                src={dish.images?.[0] || "https://placehold.co/500x400/1a1a1a/D4AF37?text=Dish"}
                alt={dish.name}
                className="w-full h-full object-cover transition-transform duration-600 ease-out scale-105 hover:scale-110"
                onError={(e) => { e.target.src = "https://placehold.co/500x400/1a1a1a/D4AF37?text=Dish"; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                {dish.isChefSpecial && (
                  <motion.span
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0,   opacity: 1 }}
                    transition={{ delay: 0.25 }}
                    className="bg-[#D4AF37] text-[#0b0b0c] text-[10px] font-bold px-3 py-1 rounded-full"
                  >
                    Chef's Special
                  </motion.span>
                )}
                {dish.isVeg && (
                  <motion.span
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0,   opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-green-500/90 text-white text-[10px] font-bold px-3 py-1 rounded-full"
                  >
                    Veg
                  </motion.span>
                )}
              </div>
            </div>

            {/* ── Content side ── */}
            <div className="p-6 flex flex-col relative">

              {/* Close */}
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{  scale: 0.9 }}
                className="absolute top-4 right-4 text-white/50 hover:text-[#D4AF37] transition-colors"
              >
                <FiX size={22} />
              </motion.button>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0  }}
                transition={{ delay: 0.15 }}
                className="font-display text-3xl text-white font-semibold pr-8 leading-snug"
              >
                {dish.name}
              </motion.h2>

              {/* Stars */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-1.5 text-sm mt-2"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.04, type: "spring", stiffness: 300 }}
                  >
                    <FiStar
                      size={13}
                      className={
                        i < Math.round(dish.ratingsAverage || 0)
                          ? "fill-[#D4AF37] text-[#D4AF37]"
                          : "text-white/20"
                      }
                    />
                  </motion.span>
                ))}
                <span className="text-white/40 ml-1 text-xs">
                  {dish.ratingsAverage?.toFixed(1) || "New"} ({dish.ratingsCount || 0} reviews)
                </span>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-white/60 mt-4 leading-relaxed text-sm flex-1"
              >
                {dish.description}
              </motion.p>

              {/* Ingredients */}
              {dish.ingredients?.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4"
                >
                  <h4 className="text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">
                    Ingredients
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {dish.ingredients.map((ing, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.025 }}
                        className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/60"
                      >
                        {ing}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Meta */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="flex flex-wrap gap-4 mt-4 text-xs text-white/40"
              >
                {dish.calories   && <span>🔥 {dish.calories} kcal</span>}
                {dish.spiceLevel && <span>🌶 {dish.spiceLevel}</span>}
                <span>{dish.isVeg ? "🟢 Vegetarian" : "🔴 Non-Veg"}</span>
              </motion.div>

              {/* Price + Qty + CTA */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1   }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 280 }}
                  >
                    <span className="font-display text-3xl font-semibold text-[#D4AF37]">
                      Rs. {((price || 0) * qty).toLocaleString()}
                    </span>
                    {dish.discountPrice && (
                      <span className="block text-white/30 text-sm line-through">
                        Rs. {(dish.price * qty).toLocaleString()}
                      </span>
                    )}
                  </motion.div>

                  {/* Qty */}
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-3 py-2">
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="text-[#D4AF37] w-6 h-6 flex items-center justify-center"
                    >
                      <FiMinus size={14} />
                    </motion.button>
                    <motion.span
                      key={qty}
                      initial={{ scale: 1.4, opacity: 0.5 }}
                      animate={{ scale: 1,   opacity: 1   }}
                      className="w-6 text-center text-white font-semibold text-sm"
                    >
                      {qty}
                    </motion.span>
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => setQty((q) => q + 1)}
                      className="text-[#D4AF37] w-6 h-6 flex items-center justify-center"
                    >
                      <FiPlus size={14} />
                    </motion.button>
                  </div>
                </div>

                <MagneticButton className="w-full" strength={0.2}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{  scale: 0.97 }}
                    onClick={() => { addToCart(dish, qty); onClose(); }}
                    disabled={!dish.isAvailable}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-semibold tracking-wide transition-all duration-300 disabled:opacity-40"
                    style={{
                      background:  dish.isAvailable ? "linear-gradient(135deg,#D4AF37,#f0d060)" : "#555",
                      color:       "#0b0b0c",
                      boxShadow:   dish.isAvailable ? "0 0 20px rgba(212,175,55,0.3)" : "none",
                    }}
                  >
                    <FiShoppingBag size={16} />
                    {dish.isAvailable ? `Add ${qty} to Cart` : "Sold Out"}
                  </motion.button>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modal, document.body);
};

export default DishModal;
