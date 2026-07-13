/**
 * TextReveal — splits text into words and reveals each with a stagger
 * on scroll. Creates the cinematic "word by word" entrance effect.
 *
 * Props:
 *   text      — string to animate
 *   className — class for each word span
 *   delay     — initial delay before stagger starts (default 0)
 *   stagger   — delay between each word (default 0.06)
 *   as        — tag to render (default "h2")
 */
import { motion } from "framer-motion";

const TextReveal = ({
  text,
  className = "",
  delay   = 0,
  stagger = 0.06,
  as: Tag = "h2",
}) => {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren:   delay,
      },
    },
  };

  const word = {
    hidden:  { opacity: 0, y: 30, rotateX: -40, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="overflow-hidden"
      style={{ perspective: 800 }}
    >
      <Tag className={`flex flex-wrap gap-x-[0.3em] gap-y-1 ${className}`}>
        {words.map((w, i) => (
          <motion.span
            key={i}
            variants={word}
            className="inline-block"
            style={{ transformOrigin: "top center" }}
          >
            {w}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
};

export default TextReveal;
