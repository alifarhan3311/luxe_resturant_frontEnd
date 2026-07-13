import { motion } from "framer-motion";
import { FiStar, FiPlus } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const DishCard = ({ dish, onOpen }) => {
  const { addToCart } = useCart();
  const price = dish.discountPrice || dish.price;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer"
      onClick={() => onOpen && onOpen(dish)}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={dish.images?.[0] || "https://placehold.co/500x400/1a1a1a/D4AF37?text=Dish"}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {dish.discountPrice && (
          <span className="absolute top-3 left-3 bg-gold text-charcoal text-xs font-bold px-3 py-1 rounded-full">
            SALE
          </span>
        )}
        {!dish.isAvailable && (
          <div className="absolute inset-0 bg-charcoal/70 flex items-center justify-center">
            <span className="text-red-400 font-semibold uppercase tracking-widest text-sm">Sold Out</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl text-ivory font-semibold">{dish.name}</h3>
          <div className="flex items-center gap-1 text-gold text-sm shrink-0">
            <FiStar className="fill-gold" />
            {dish.ratingsAverage?.toFixed(1) || "New"}
          </div>
        </div>
        <p className="text-ivory/50 text-sm mt-2 line-clamp-2">{dish.description}</p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-gold font-semibold text-lg">Rs. {price}</span>
            {dish.discountPrice && (
              <span className="text-ivory/40 text-sm line-through">Rs. {dish.price}</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (dish.isAvailable) addToCart(dish);
            }}
            disabled={!dish.isAvailable}
            className="w-9 h-9 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal transition-colors disabled:opacity-30"
          >
            <FiPlus />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DishCard;
