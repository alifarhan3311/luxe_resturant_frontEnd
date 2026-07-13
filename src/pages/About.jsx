import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import TextReveal from "../components/TextReveal";
import ParallaxImage from "../components/ParallaxImage";
import MagneticButton from "../components/MagneticButton";

const timeline = [
  { year: "2010", text: "Luxe opens its doors in the heart of the city with a 20-seat dining room." },
  { year: "2014", text: "Awarded 'Best Fine Dining Experience' by the National Culinary Guild." },
  { year: "2018", text: "Expanded to a full 120-seat venue with a dedicated chef's table." },
  { year: "2023", text: "Launched our gourmet delivery and premium catering services." },
];

const About = () => {
  return (
    <div className="pt-32 pb-20">
      {/* Hero heading */}
      <section className="max-w-5xl mx-auto px-6 text-center">
        <Reveal><p className="section-eyebrow mb-3">Our Story</p></Reveal>
        <TextReveal
          text="More Than a Restaurant, A Legacy"
          className="font-display text-5xl md:text-6xl text-ivory font-semibold mb-6 justify-center"
          stagger={0.06}
        />
        <Reveal delay={0.3}>
          <p className="text-ivory/60 leading-relaxed max-w-2xl mx-auto">
            Luxe Restaurant was born from a simple belief: that a meal, when crafted with intention, can become
            a lasting memory. For over a decade, we've poured our hearts into every dish that leaves our kitchen.
          </p>
        </Reveal>
      </section>

      {/* Mission / Vision */}
      <section className="max-w-7xl mx-auto px-6 mt-24 grid md:grid-cols-2 gap-10">
        {[
          { title: "Our Mission", text: "To create extraordinary dining experiences that celebrate culinary artistry, exceptional hospitality, and the finest locally-sourced ingredients — one guest at a time." },
          { title: "Our Vision",  text: "To be recognized as the region's most beloved destination for fine dining — where tradition meets innovation, and every guest leaves with a story worth telling." },
        ].map((item, i) => (
          <Reveal key={item.title} delay={i * 0.15}>
            <motion.div
              whileHover={{ y: -6, boxShadow: "0 24px 60px rgba(212,175,55,0.12)" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="glass rounded-2xl p-10"
            >
              <h2 className="font-display text-3xl text-gold mb-4">{item.title}</h2>
              <p className="text-ivory/60 leading-relaxed">{item.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </section>

      {/* Chef section with parallax */}
      <section className="max-w-7xl mx-auto px-6 mt-24 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <ParallaxImage
            src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=800&q=80"
            alt="Head Chef"
            speed={0.2}
            className="rounded-2xl w-full h-[500px]"
          />
        </Reveal>
        <div>
          <Reveal delay={0.1}><p className="section-eyebrow mb-3">Meet the Chef</p></Reveal>
          <TextReveal text="Chef Antoine Laurent" className="section-title mb-6" delay={0.1} />
          <Reveal delay={0.2}>
            <p className="text-ivory/60 leading-relaxed mb-4">
              With over 20 years of experience across Michelin-starred kitchens in Paris, Tokyo, and New York,
              Chef Antoine brings a rare fusion of classical French technique and contemporary global flavor.
            </p>
            <p className="text-ivory/60 leading-relaxed italic">
              "Cooking is an act of generosity. Every plate I send out carries a piece of my heart."
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-6 mt-24">
        <div className="text-center mb-16">
          <Reveal><p className="section-eyebrow mb-3">Our Journey</p></Reveal>
          <TextReveal text="Milestones Along the Way" className="section-title justify-center" />
        </div>
        <div className="relative border-l border-gold/30 pl-8 space-y-12">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.12} className="relative">
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-gold-gradient shadow-gold" />
                <span className="text-gold font-display text-2xl font-semibold">{item.year}</span>
                <p className="text-ivory/60 mt-2 leading-relaxed">{item.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Kitchen grid */}
      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="text-center mb-16">
          <Reveal><p className="section-eyebrow mb-3">Behind the Scenes</p></Reveal>
          <TextReveal text="Our Kitchen" className="section-title justify-center" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "photo-1556910103-1c02745aae4d",
            "photo-1556911220-e15b29be8c8f",
            "photo-1577106263724-2c8e03bfe9cf",
            "photo-1581349485608-9469926a8e5e",
          ].map((id, i) => (
            <Reveal key={id} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.04, zIndex: 10 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="aspect-square overflow-hidden rounded-xl"
              >
                <img
                  src={`https://images.unsplash.com/${id}?w=500&q=80`}
                  alt="Kitchen"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => { e.target.src = "https://placehold.co/500x500/1a1a1a/D4AF37?text=Kitchen"; }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
