/**
 * ParallaxImage — scroll-driven vertical shift for depth effect
 *
 * Uses a regular <img> with inline style transform via useMotionTemplate
 * instead of motion.img — more reliable paint behaviour across browsers.
 */
import { useRef } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const ParallaxImage = ({ src, alt = "", speed = 0.2, className = "", imgClassName = "" }) => {
  const ref = useRef(null);
  const [yPx, setYPx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [-speed * 120, speed * 120]   // px shift
  );

  // Sync MotionValue → plain state → inline style (avoids motion.img paint issues)
  useMotionValueEvent(yTransform, "change", (v) => setYPx(v));

  const scaleVal = 1 + speed * 0.4;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        style={{
          transform:  `translateY(${yPx.toFixed(1)}px) scale(${scaleVal})`,
          transformOrigin: "center center",
        }}
        onError={(e) => {
          e.target.style.backgroundColor = "#1a1a1c";
          e.target.style.opacity = "0.3";
        }}
      />
    </div>
  );
};

export default ParallaxImage;
