import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiAward, FiClock, FiHeart, FiStar } from "react-icons/fi";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import DishCard from "../components/DishCard";
import DishModal from "../components/DishModal";
import SkeletonCard from "../components/SkeletonCard";
import ParallaxImage from "../components/ParallaxImage";
import TextReveal from "../components/TextReveal";
import MagneticButton from "../components/MagneticButton";
import FloatingParticles from "../components/FloatingParticles";

const Home = () => {
  const [featured,     setFeatured]     = useState([]);
  const [specials,     setSpecials]     = useState([]);
  const [reviews,      setReviews]      = useState([]);
  const [gallery,      setGallery]      = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [selectedDish, setSelectedDish] = useState(null);

  // Hero parallax — bg image moves up as user scrolls down
  const { scrollY } = useScroll();
  const heroY       = useTransform(scrollY, [0, 600], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const load = async () => {
      try {
        const [f, s, r, g] = await Promise.all([
          api.get("/menu/featured"),
          api.get("/menu/chef-specials"),
          api.get("/reviews"),
          api.get("/gallery"),
        ]);
        setFeatured(f.data.data);
        setSpecials(s.data.data);
        setReviews(r.data.data.slice(0, 3));
        setGallery(g.data.data.slice(0, 6));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        {/* Parallax background */}
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ y: heroY }}
        >
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80"
            alt="Fine dining ambiance"
            className="w-full h-full object-cover scale-110"
            fetchPriority="high"
            onError={(e) => {
              e.target.style.backgroundColor = "#1a1a1c";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal" />
        </motion.div>

        {/* Ambient floating gold particles */}
        <FloatingParticles count={22} />

        {/* Ambient glows */}
        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] w-32 h-32 rounded-full bg-gold/15 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-[10%] w-40 h-40 rounded-full bg-gold/10 blur-3xl pointer-events-none"
        />

        {/* Hero content — fades out as you scroll */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl"
          style={{ opacity: heroOpacity }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="section-eyebrow mb-4"
          >
            Est. 2010 — Fine Dining
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl md:text-8xl font-semibold text-ivory leading-tight"
          >
            An Ode to{" "}
            <motion.span
              className="text-gold italic inline-block"
              animate={{ backgroundPositionX: ["0%", "100%", "0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              Exquisite
            </motion.span>{" "}
            Taste
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="text-ivory/60 mt-6 text-lg max-w-xl mx-auto"
          >
            Where every plate tells a story of craftsmanship, and every evening becomes a memory.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <MagneticButton strength={0.4}>
              <Link to="/reservation" className="btn-gold">
                Reserve a Table <FiArrowRight />
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.4}>
              <Link to="/menu" className="btn-outline">
                Explore Menu
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-gold rounded-full" />
        </motion.div>
      </section>

      {/* ── Why Choose Us ──────────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal><p className="section-eyebrow mb-3">Why Choose Us</p></Reveal>
          <TextReveal
            text="Crafted for the Discerning Palate"
            className="section-title justify-center"
            stagger={0.07}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: FiAward, title: "Award-Winning Chefs",  desc: "Culinary artisans trained in Michelin-starred kitchens across the globe." },
            { icon: FiHeart, title: "Locally Sourced",      desc: "Fresh ingredients sourced daily from trusted local farms and markets." },
            { icon: FiClock, title: "Timeless Service",     desc: "Impeccable hospitality that turns every visit into a cherished occasion." },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 24px 60px rgba(212,175,55,0.15)" }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="glass rounded-2xl p-8 text-center h-full"
              >
                <motion.div
                  whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                >
                  <item.icon className="text-gold mx-auto mb-5" size={36} />
                </motion.div>
                <h3 className="font-display text-2xl text-ivory mb-3">{item.title}</h3>
                <p className="text-ivory/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured Dishes ────────────────────────────────────────────────── */}
      <section className="py-24 bg-charcoal-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><p className="section-eyebrow mb-3">Featured Dishes</p></Reveal>
            <TextReveal text="Signature Creations" className="section-title justify-center" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : featured.map((dish, i) => (
                  <Reveal key={dish._id} delay={i * 0.1}>
                    <DishCard dish={dish} onOpen={setSelectedDish} />
                  </Reveal>
                ))}
          </div>

          <div className="text-center mt-12">
            <MagneticButton>
              <Link to="/menu" className="btn-outline">
                View Full Menu <FiArrowRight />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ── Chef Specials ──────────────────────────────────────────────────── */}
      {specials.length > 0 && (
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><p className="section-eyebrow mb-3">Chef's Table</p></Reveal>
            <TextReveal text="Today's Specials" className="section-title justify-center" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specials.map((dish, i) => (
              <Reveal key={dish._id} delay={i * 0.1}>
                <DishCard dish={dish} onOpen={setSelectedDish} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── Statistics ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-charcoal-light border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          <Counter to={14}    label="Years of Excellence" />
          <Counter to={25000} suffix="+" label="Happy Guests" />
          <Counter to={120}   suffix="+" label="Signature Dishes" />
          <Counter to={18}    label="Awards Won" />
        </div>
      </section>

      {/* ── Our Story ─────────────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Parallax image */}
        <Reveal>
          <ParallaxImage
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
            alt="Chef at work"
            speed={0.2}
            className="rounded-2xl w-full h-[480px]"
          />
        </Reveal>

        <div>
          <Reveal delay={0.1}><p className="section-eyebrow mb-3">Our Story</p></Reveal>
          <TextReveal
            text="A Legacy Built on Passion"
            className="section-title mb-6"
            delay={0.1}
          />
          <Reveal delay={0.2}>
            <p className="text-ivory/60 leading-relaxed mb-4">
              Founded in 2010, Luxe Restaurant began as a dream to bring together the finest global culinary
              traditions under one roof. Today, we continue to honor that dream — one exquisite plate at a time.
            </p>
            <p className="text-ivory/60 leading-relaxed mb-8">
              Every dish is a collaboration between heritage recipes and modern technique, served in an atmosphere
              designed for connection and celebration.
            </p>
            <MagneticButton>
              <Link to="/about" className="btn-gold">
                Read Our Story <FiArrowRight />
              </Link>
            </MagneticButton>
          </Reveal>
        </div>
      </section>

      {/* ── Reviews ───────────────────────────────────────────────────────── */}
      {reviews.length > 0 && (
        <section className="py-24 bg-charcoal-light">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <Reveal><p className="section-eyebrow mb-3">Testimonials</p></Reveal>
              <TextReveal text="What Our Guests Say" className="section-title justify-center" />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((rev, i) => (
                <Reveal key={rev._id} delay={i * 0.15}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="glass rounded-2xl p-8 h-full"
                  >
                    <div className="flex gap-1 text-gold mb-4">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <FiStar key={idx} className="fill-gold" />
                      ))}
                    </div>
                    <p className="text-ivory/70 italic leading-relaxed mb-6">"{rev.comment}"</p>
                    <p className="text-gold font-semibold text-sm">{rev.user?.name || "Guest"}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Gallery ───────────────────────────────────────────────────────── */}
      {gallery.length > 0 && (
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><p className="section-eyebrow mb-3">Follow Our Journey</p></Reveal>
            <TextReveal text="@LuxeRestaurant" className="section-title justify-center" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {gallery.map((img, i) => (
              <Reveal key={img._id} delay={i * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.05, zIndex: 10 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="aspect-square overflow-hidden rounded-xl"
                >
                  <img
                    src={img.image}
                    alt={img.title || "Gallery"}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => { e.target.src = "https://placehold.co/400x400/1a1a1a/D4AF37?text=Photo"; }}
                  />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── Reservation CTA ───────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden min-h-[400px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80"
            alt="Reservation ambiance"
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => { e.target.style.backgroundColor = "#1a1a1c"; }}
          />
        </div>
        <div className="absolute inset-0 bg-charcoal/80" />

        <Reveal className="relative z-10 text-center px-6">
          <TextReveal text="Reserve Your Evening" className="section-title justify-center mb-6" />
          <p className="text-ivory/60 max-w-xl mx-auto mb-10">
            Secure your table today and let us craft an unforgettable dining experience for you.
          </p>
          <MagneticButton strength={0.5}>
            <Link to="/reservation" className="btn-gold">
              Book a Table <FiArrowRight />
            </Link>
          </MagneticButton>
        </Reveal>
      </section>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Home;
