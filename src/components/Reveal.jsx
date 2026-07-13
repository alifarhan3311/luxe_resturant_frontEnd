/**
 * Reveal — scroll-triggered fade+slide-up animation
 *
 * FIX: Replaced motion.div whileInView with useInView hook.
 * whileInView can sometimes fail to trigger when the element is already
 * partially in view on first render (especially for above-the-fold content
 * or when parent has opacity:0). useInView is more reliable.
 *
 * Also added `once: true` and a small `amount: 0.15` threshold so it
 * triggers earlier, preventing content from appearing invisible.
 */
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref     = useRef(null);
  const inView  = useInView(ref, { once: true, amount: 0.12 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
