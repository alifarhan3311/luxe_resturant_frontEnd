/**
 * MagneticButton
 * Wraps any button/link — when mouse enters, button is gently pulled
 * toward the cursor creating a magnetic attraction effect.
 *
 * Props:
 *   children  — button content
 *   className — extra classes
 *   strength  — how strong the pull is (default 0.35)
 *   as        — rendered element tag (default "button")
 *   ...rest   — forwarded to the root element
 */
import { useRef, useState } from "react";
import { motion } from "framer-motion";

const MagneticButton = ({
  children,
  className = "",
  strength  = 0.35,
  as: Tag   = "div",
  ...rest
}) => {
  const ref    = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect   = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width  / 2;
    const centerY = rect.top  + rect.height / 2;
    setPos({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 16, mass: 0.5 }}
      className={`inline-block ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;
