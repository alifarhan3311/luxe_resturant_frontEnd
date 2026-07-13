import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import TextReveal from "../components/TextReveal";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState("All");
  const [categories, setCategories] = useState(["All"]);
  const [lightbox, setLightbox] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/gallery").then((res) => {
      setImages(res.data.data);
      const cats = ["All", ...new Set(res.data.data.map((i) => i.category))];
      setCategories(cats);
      setLoading(false);
    });
  }, []);

  const filtered = filter === "All" ? images : images.filter((i) => i.category === filter);

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-4xl mx-auto px-6 text-center mb-12">
        <Reveal><p className="section-eyebrow mb-3">Gallery</p></Reveal>
        <TextReveal
          text="Moments of Elegance"
          className="font-display text-5xl md:text-6xl text-ivory font-semibold justify-center"
        />
      </section>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-colors ${
                filter === cat ? "bg-gold text-charcoal font-semibold shadow-gold" : "glass text-ivory/60 hover:text-gold"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton aspect-square rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-ivory/50 py-20">No images yet in this category.</p>
        ) : (
          <motion.div
            className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          >
            {filtered.map((img, i) => (
              <motion.div
                key={img._id}
                variants={{
                  hidden:  { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0,  scale: 1,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                whileHover={{ scale: 1.02, zIndex: 5 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="break-inside-avoid overflow-hidden rounded-xl cursor-pointer group relative mb-4"
                onClick={() => setLightbox(img)}
              >
                <motion.img
                  src={img.image}
                  alt={img.title}
                  className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.45 }}
                  loading="lazy"
                  onError={(e) => { e.target.src = "https://placehold.co/600x800/1a1a1a/D4AF37?text=Photo"; }}
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent flex items-end p-4"
                >
                  {img.title && (
                    <span className="text-ivory text-sm font-medium">{img.title}</span>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Lightbox — rendered via portal so it's above everything */}
      {lightbox && createPortal(
        <AnimatePresence>
          <motion.div
            key={lightbox._id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{   opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 flex items-center justify-center p-6"
            style={{ zIndex: 100000, background: "rgba(0,0,0,0.95)" }}
            onClick={() => setLightbox(null)}
          >
            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.15, color: "#D4AF37" }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-6 right-6 text-white/70 transition-colors"
              style={{ zIndex: 100001 }}
              onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            >
              <FiX size={32} />
            </motion.button>

              <motion.img
                key={lightbox._id}
                initial={{ scale: 0.87, opacity: 0, y: 24 }}
                animate={{ scale: 1,    opacity: 1, y: 0  }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                src={lightbox.image}
                alt={lightbox.title || ""}
                className="max-h-[85vh] max-w-full rounded-xl object-contain"
                style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.8)" }}
                onClick={(e) => e.stopPropagation()}
                onError={(e) => { e.target.src = "https://placehold.co/800x600/1a1a1a/D4AF37?text=Image"; }}
              />

            {/* Caption */}
            {lightbox.title && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm bg-black/40 px-4 py-1.5 rounded-full backdrop-blur-sm"
              >
                {lightbox.title}
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default Gallery;
