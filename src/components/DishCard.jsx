import { useState } from "react";
import { motion } from "framer-motion";
import { FiStar, FiPlus, FiHeart } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const DishCard = ({ dish, onOpen }) => {
  const { addToCart } = useCart();
  const price = dish.discountPrice || dish.price;
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -10, boxShadow: "0 30px 70px rgba(212,175,55,0.15)" }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer h-full flex flex-col"
      onClick={() => onOpen && onOpen(dish)}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-charcoal-light">
        <img
          src={dish.images?.[0] || "https://placehold.co/500x400/1a1a1a/D4AF37?text=Dish"}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://placehold.co/500x400/1a1a1a/D4AF37?text=Dish";
          }}
        />

        {/* Gold shimmer overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {dish.discountPrice && (
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0,   opacity: 1 }}
              className="bg-gold text-charcoal text-[10px] font-bold px-2.5 py-1 rounded-full"
            >
              SALE
            </motion.span>
          )}
          {dish.isChefSpecial && (
            <span className="bg-white/10 backdrop-blur-sm text-ivory text-[10px] font-semibold px-2.5 py-1 rounded-full border border-white/20">
              Chef's Pick
            </span>
          )}
        </div>

        {/* Wishlist heart */}
        <motion.button
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
          onClick={(e) => { e.stopPropagation(); setLiked((l) => !l); }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
        >
          <motion.div
            animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
            transition={{ duration: 0.35 }}
          >
            <FiHeart
              size={14}
              className={liked ? "fill-red-400 text-red-400" : "text-ivory/70"}
            />
          </motion.div>
        </motion.button>

        {!dish.isAvailable && (
          <div className="absolute inset-0 bg-charcoal/70 flex items-center justify-center">
            <span className="text-red-400 font-semibold uppercase tracking-widest text-sm">Sold Out</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl text-ivory font-semibold leading-snug">{dish.name}</h3>
          <div className="flex items-center gap-1 text-gold text-sm shrink-0">
            <FiStar size={13} className="fill-gold" />
            <span>{dish.ratingsAverage?.toFixed(1) || "New"}</span>
          </div>
        </div>

        <p className="text-ivory/50 text-sm mt-2 line-clamp-2 flex-1">{dish.description}</p>

        {/* Spice indicator */}
        {dish.spiceLevel && (
          <div className="flex items-center gap-1 mt-2">
            {["Mild","Medium","Hot","Extra Hot"].map((lvl, i) => (
              <div
                key={lvl}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  ["Mild","Medium","Hot","Extra Hot"].indexOf(dish.spiceLevel) >= i
                    ? "bg-orange-400"
                    : "bg-white/10"
                }`}
              />
            ))}
            <span className="text-[10px] text-ivory/40 ml-1">{dish.spiceLevel}</span>
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-gold font-semibold text-lg">Rs. {price}</span>
            {dish.discountPrice && (
              <span className="text-ivory/30 text-sm line-through">Rs. {dish.price}</span>
            )}
          </div>

          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              if (dish.isAvailable) addToCart(dish);
            }}
            disabled={!dish.isAvailable}
            whileHover={{ scale: 1.15, backgroundColor: "#D4AF37", color: "#0b0b0c" }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center text-gold transition-colors disabled:opacity-30"
          >
            <FiPlus size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default DishCard;
