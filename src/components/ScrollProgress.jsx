/**
 * ScrollProgress — gold bar at top of page that fills as user scrolls
 */
import { useScroll, useSpring, motion } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping:   30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[9998] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #D4AF37, #f0d060, #D4AF37)",
        boxShadow:  "0 0 10px rgba(212,175,55,0.7)",
      }}
    />
  );
};

export default ScrollProgress;
