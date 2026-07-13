import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import api from "../api/axios";
import Reveal from "../components/Reveal";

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
        <Reveal>
          <p className="section-eyebrow mb-3">Gallery</p>
          <h1 className="font-display text-5xl md:text-6xl text-ivory font-semibold">
            Moments of <span className="text-gold italic">Elegance</span>
          </h1>
        </Reveal>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-colors ${
                filter === cat ? "bg-gold text-charcoal font-semibold" : "glass text-ivory/60 hover:text-gold"
              }`}
            >
              {cat}
            </button>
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
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <Reveal key={img._id} delay={(i % 8) * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="break-inside-avoid overflow-hidden rounded-xl cursor-pointer group relative"
                  onClick={() => setLightbox(img)}
                >
                  <img src={img.image} alt={img.title} className="w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  {img.title && (
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-end p-4 opacity-0 group-hover:opacity-100">
                      <span className="text-ivory text-sm font-medium">{img.title}</span>
                    </div>
                  )}
                </motion.div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 text-ivory/70 hover:text-gold">
              <FiX size={30} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={lightbox.image}
              alt={lightbox.title}
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
