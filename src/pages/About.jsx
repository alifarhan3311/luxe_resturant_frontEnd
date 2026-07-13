import Reveal from "../components/Reveal";

const timeline = [
  { year: "2010", text: "Luxe opens its doors in the heart of the city with a 20-seat dining room." },
  { year: "2014", text: "Awarded 'Best Fine Dining Experience' by the National Culinary Guild." },
  { year: "2018", text: "Expanded to a full 120-seat venue with a dedicated chef's table." },
  { year: "2023", text: "Launched our gourmet delivery and premium catering services." },
];

const About = () => {
  return (
    <div className="pt-32 pb-20">
      <section className="max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <p className="section-eyebrow mb-3">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl text-ivory font-semibold mb-6">
            More Than a Restaurant, <span className="text-gold italic">A Legacy</span>
          </h1>
          <p className="text-ivory/60 leading-relaxed max-w-2xl mx-auto">
            Luxe Restaurant was born from a simple belief: that a meal, when crafted with intention, can become
            a lasting memory. For over a decade, we've poured our hearts into every dish that leaves our kitchen.
          </p>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-24 grid md:grid-cols-2 gap-10">
        <Reveal className="glass rounded-2xl p-10">
          <h2 className="font-display text-3xl text-gold mb-4">Our Mission</h2>
          <p className="text-ivory/60 leading-relaxed">
            To create extraordinary dining experiences that celebrate culinary artistry, exceptional
            hospitality, and the finest locally-sourced ingredients — one guest at a time.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="glass rounded-2xl p-10">
          <h2 className="font-display text-3xl text-gold mb-4">Our Vision</h2>
          <p className="text-ivory/60 leading-relaxed">
            To be recognized as the region's most beloved destination for fine dining — where tradition meets
            innovation, and every guest leaves with a story worth telling.
          </p>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-24 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <img
            src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=800&q=80"
            alt="Head Chef"
            className="rounded-2xl w-full h-[500px] object-cover"
          />
        </Reveal>
        <Reveal delay={0.2}>
          <p className="section-eyebrow mb-3">Meet the Chef</p>
          <h2 className="section-title mb-6">Chef Antoine Laurent</h2>
          <p className="text-ivory/60 leading-relaxed mb-4">
            With over 20 years of experience across Michelin-starred kitchens in Paris, Tokyo, and New York,
            Chef Antoine brings a rare fusion of classical French technique and contemporary global flavor.
          </p>
          <p className="text-ivory/60 leading-relaxed">
            "Cooking is an act of generosity. Every plate I send out carries a piece of my heart."
          </p>
        </Reveal>
      </section>

      <section className="max-w-4xl mx-auto px-6 mt-24">
        <Reveal className="text-center mb-16">
          <p className="section-eyebrow mb-3">Our Journey</p>
          <h2 className="section-title">Milestones Along the Way</h2>
        </Reveal>
        <div className="relative border-l border-gold/30 pl-8 space-y-12">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.1} className="relative">
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-gold-gradient" />
              <span className="text-gold font-display text-2xl font-semibold">{item.year}</span>
              <p className="text-ivory/60 mt-2 leading-relaxed">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-24">
        <Reveal className="text-center mb-16">
          <p className="section-eyebrow mb-3">Behind the Scenes</p>
          <h2 className="section-title">Our Kitchen</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "photo-1556910103-1c02745aae4d",
            "photo-1556911220-e15b29be8c8f",
            "photo-1577106263724-2c8e03bfe9cf",
            "photo-1581349485608-9469926a8e5e",
          ].map((id, i) => (
            <Reveal key={id} delay={i * 0.1}>
              <div className="aspect-square overflow-hidden rounded-xl group">
                <img
                  src={`https://images.unsplash.com/${id}?w=500&q=80`}
                  alt="Kitchen"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
