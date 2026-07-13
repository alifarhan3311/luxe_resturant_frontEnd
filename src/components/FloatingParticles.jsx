/**
 * FloatingParticles — renders N ambient gold particles
 * that drift slowly upward with random paths.
 * Purely decorative — positioned absolute, pointer-events none.
 */
import { motion } from "framer-motion";
import { useMemo } from "react";

const random = (min, max) => Math.random() * (max - min) + min;

const FloatingParticles = ({ count = 18 }) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id:       i,
        left:     `${random(5, 95)}%`,
        size:     random(2, 5),
        delay:    random(0, 8),
        duration: random(10, 20),
        opacity:  random(0.15, 0.45),
        drift:    random(-40, 40),
      })),
    [count]
  );

  // Safe viewport height — fallback to 800 if window not available
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-0 rounded-full bg-gold"
          style={{
            left:   p.left,
            width:  p.size,
            height: p.size,
            opacity: 0,
          }}
          animate={{
            y:       [0, -(vh + 100)],
            x:       [0, p.drift, 0],
            opacity: [0, p.opacity, p.opacity, 0],
            scale:   [0.5, 1, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay:    p.delay,
            repeat:   Infinity,
            ease:     "linear",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
