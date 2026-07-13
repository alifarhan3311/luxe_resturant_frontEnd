/**
 * PageTransition — wraps each page with a smooth fade+slide-up entrance
 * and a fade exit. Used in App.jsx around each Route's element.
 */
import { motion } from "framer-motion";

const variants = {
  initial:  { opacity: 0, y: 18, filter: "blur(4px)" },
  animate:  { opacity: 1, y: 0,  filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit:     { opacity: 0, y: -12, filter: "blur(2px)",
    transition: { duration: 0.25, ease: "easeIn" } },
};

const PageTransition = ({ children }) => (
  <motion.div
    variants={variants}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
  </motion.div>
);

export default PageTransition;
