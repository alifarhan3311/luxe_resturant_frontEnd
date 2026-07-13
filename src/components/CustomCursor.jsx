/**
 * CustomCursor
 *
 * FIX — cursor disappearing inside modals:
 *   Root cause: `mouseleave` on `document.documentElement` was firing when
 *   the mouse moved over portal-rendered modals (which are children of
 *   document.body but outside the React tree). This set visible=false.
 *
 *   Fix: Remove mouseleave/mouseenter hide logic entirely.
 *   Instead, start hidden and show on FIRST mousemove. Never hide again
 *   while the component is mounted. The cursor stays visible over modals,
 *   lightboxes, and any portal-rendered content.
 *
 *   The cursor uses `pointer-events: none` so it never blocks clicks.
 */
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const dotX    = useMotionValue(-200);
  const dotY    = useMotionValue(-200);

  const springX = useSpring(cursorX, { stiffness: 120, damping: 18, mass: 0.6 });
  const springY = useSpring(cursorY, { stiffness: 120, damping: 18, mass: 0.6 });

  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      // Show on first move — never hide again (fixes modal disappear bug)
      setVisible(true);
    };

    const onMouseDown = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 150);
    };

    // Check if mouse is over an interactive element — expand ring
    const onMouseOver = (e) => {
      const el = e.target.closest(
        "a, button, [role='button'], [data-cursor-hover], input, textarea, select, label"
      );
      setHovered(!!el);
    };

    // Use document (not window) so portal children are included
    document.addEventListener("mousemove",  onMove,       { passive: true });
    document.addEventListener("mousedown",  onMouseDown);
    document.addEventListener("mouseover",  onMouseOver,  { passive: true });

    return () => {
      document.removeEventListener("mousemove",  onMove);
      document.removeEventListener("mousedown",  onMouseDown);
      document.removeEventListener("mouseover",  onMouseOver);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* Outer ring — trails with spring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 999999,   // above everything including portals
        }}
        animate={{
          scale:   clicked ? 0.7 : hovered ? 1.7 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
      >
        <div
          className="rounded-full border-2"
          style={{
            width:           hovered ? 44 : 32,
            height:          hovered ? 44 : 32,
            borderColor:     hovered ? "#D4AF37" : "rgba(212,175,55,0.55)",
            backgroundColor: hovered ? "rgba(212,175,55,0.1)" : "transparent",
            boxShadow:       hovered ? "0 0 16px rgba(212,175,55,0.4)" : "none",
            transition: "width 0.18s ease, height 0.18s ease, border-color 0.18s ease, background-color 0.18s ease",
          }}
        />
      </motion.div>

      {/* Inner dot — snaps instantly */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full bg-gold"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width:  6,
          height: 6,
          zIndex: 999999,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale:   clicked ? 2.5 : 1,
        }}
        transition={{ scale: { duration: 0.08 } }}
      />
    </>
  );
};

export default CustomCursor;
