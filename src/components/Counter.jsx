import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

const Counter = ({ to, suffix = "", label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (v) => setValue(Math.floor(v)),
      });
      return () => controls.stop();
    }
  }, [isInView, to]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl md:text-6xl text-gold font-semibold">
        {value}
        {suffix}
      </div>
      <p className="text-ivory/60 text-sm uppercase tracking-widest mt-2">{label}</p>
    </div>
  );
};

export default Counter;
