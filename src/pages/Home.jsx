import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiAward, FiClock, FiHeart, FiStar } from "react-icons/fi";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import DishCard from "../components/DishCard";
import DishModal from "../components/DishModal";
import SkeletonCard from "../components/SkeletonCard";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [specials, setSpecials] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDish, setSelectedDish] = useState(null);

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
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80"
            alt="Fine dining ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal" />
        </div>

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-[10%] w-24 h-24 rounded-full bg-gold/10 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-1/4 right-[12%] w-32 h-32 rounded-full bg-gold/10 blur-2xl"
        />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-eyebrow mb-4"
          >
            Est. 2010 — Fine Dining
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-6xl md:text-8xl font-semibold text-ivory leading-tight"
          >
            An Ode to <span className="text-gold italic">Exquisite</span> Taste
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-ivory/60 mt-6 text-lg max-w-xl mx-auto"
          >
            Where every plate tells a story of craftsmanship, and every evening becomes a memory.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <Link to="/reservation" className="btn-gold">
              Reserve a Table <FiArrowRight />
            </Link>
            <Link to="/menu" className="btn-outline">
              Explore Menu
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-gold rounded-full" />
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <p className="section-eyebrow mb-3">Why Choose Us</p>
          <h2 className="section-title">Crafted for the Discerning Palate</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: FiAward, title: "Award-Winning Chefs", desc: "Culinary artisans trained in Michelin-starred kitchens across the globe." },
            { icon: FiHeart, title: "Locally Sourced", desc: "Fresh ingredients sourced daily from trusted local farms and markets." },
            { icon: FiClock, title: "Timeless Service", desc: "Impeccable hospitality that turns every visit into a cherished occasion." },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.15}>
              <div className="glass rounded-2xl p-8 text-center h-full hover:shadow-gold transition-shadow duration-500">
                <item.icon className="text-gold mx-auto mb-5" size={36} />
                <h3 className="font-display text-2xl text-ivory mb-3">{item.title}</h3>
                <p className="text-ivory/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-24 bg-charcoal-light">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="section-eyebrow mb-3">Featured Dishes</p>
            <h2 className="section-title">Signature Creations</h2>
          </Reveal>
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
            <Link to="/menu" className="btn-outline">
              View Full Menu <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Chef Specials */}
      {specials.length > 0 && (
        <section className="py-24 max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="section-eyebrow mb-3">Chef's Table</p>
            <h2 className="section-title">Today's Specials</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specials.map((dish, i) => (
              <Reveal key={dish._id} delay={i * 0.1}>
                <DishCard dish={dish} onOpen={setSelectedDish} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Statistics */}
      <section className="py-24 bg-charcoal-light border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          <Counter to={14} label="Years of Excellence" />
          <Counter to={25000} suffix="+" label="Happy Guests" />
          <Counter to={120} suffix="+" label="Signature Dishes" />
          <Counter to={18} label="Awards Won" />
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
            alt="Chef at work"
            className="rounded-2xl w-full h-[480px] object-cover"
          />
        </Reveal>
        <Reveal delay={0.2}>
          <p className="section-eyebrow mb-3">Our Story</p>
          <h2 className="section-title mb-6">A Legacy Built on Passion</h2>
          <p className="text-ivory/60 leading-relaxed mb-4">
            Founded in 2010, Luxe Restaurant began as a dream to bring together the finest global culinary
            traditions under one roof. Today, we continue to honor that dream — one exquisite plate at a time.
          </p>
          <p className="text-ivory/60 leading-relaxed mb-8">
            Every dish is a collaboration between heritage recipes and modern technique, served in an atmosphere
            designed for connection and celebration.
          </p>
          <Link to="/about" className="btn-gold">
            Read Our Story <FiArrowRight />
          </Link>
        </Reveal>
      </section>

      {/* Customer Reviews */}
      {reviews.length > 0 && (
        <section className="py-24 bg-charcoal-light">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal className="text-center mb-16">
              <p className="section-eyebrow mb-3">Testimonials</p>
              <h2 className="section-title">What Our Guests Say</h2>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((rev, i) => (
                <Reveal key={rev._id} delay={i * 0.15}>
                  <div className="glass rounded-2xl p-8 h-full">
                    <div className="flex gap-1 text-gold mb-4">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <FiStar key={idx} className="fill-gold" />
                      ))}
                    </div>
                    <p className="text-ivory/70 italic leading-relaxed mb-6">"{rev.comment}"</p>
                    <p className="text-gold font-semibold text-sm">{rev.user?.name || "Guest"}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Gallery */}
      {gallery.length > 0 && (
        <section className="py-24 max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="section-eyebrow mb-3">Follow Our Journey</p>
            <h2 className="section-title">@LuxeRestaurant</h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {gallery.map((img, i) => (
              <Reveal key={img._id} delay={i * 0.05}>
                <div className="aspect-square overflow-hidden rounded-xl group">
                  <img
                    src={img.image}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Reservation CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80"
            alt="Reservation ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/80" />
        </div>
        <Reveal className="relative z-10 text-center px-6">
          <h2 className="section-title mb-6">Reserve Your Evening</h2>
          <p className="text-ivory/60 max-w-xl mx-auto mb-10">
            Secure your table today and let us craft an unforgettable dining experience for you.
          </p>
          <Link to="/reservation" className="btn-gold">
            Book a Table <FiArrowRight />
          </Link>
        </Reveal>
      </section>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Home;
