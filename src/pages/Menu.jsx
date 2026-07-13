import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import api from "../api/axios";
import Reveal from "../components/Reveal";
import DishCard from "../components/DishCard";
import DishModal from "../components/DishModal";
import SkeletonCard from "../components/SkeletonCard";

const Menu = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDish, setSelectedDish] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("-createdAt");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    api.get("/categories").then((res) => setCategories(res.data.data));
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 12, sort };
        if (search) params.search = search;
        if (category) params.category = category;
        if (maxPrice < 10000) params["price[lte]"] = maxPrice;

        const { data } = await api.get("/menu", { params });
        setItems(data.data);
        setPages(data.pages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    const timeout = setTimeout(load, 350);
    return () => clearTimeout(timeout);
  }, [search, category, sort, maxPrice, page]);

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-4xl mx-auto px-6 text-center mb-16">
        <Reveal>
          <p className="section-eyebrow mb-3">Our Menu</p>
          <h1 className="font-display text-5xl md:text-6xl text-ivory font-semibold">
            Culinary <span className="text-gold italic">Excellence</span>
          </h1>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        {/* Filters */}
        <div className="glass rounded-2xl p-6 mb-10 grid md:grid-cols-4 gap-4">
          <div className="relative md:col-span-2">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/40" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-field pl-11"
            />
          </div>
          <select
            value={category}
            onChange={(e) => { setCategory(e.target.value); setPage(1); }}
            className="input-field"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field">
            <option value="-createdAt">Newest</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="-ratingsAverage">Top Rated</option>
          </select>
          <div className="md:col-span-4">
            <label className="text-ivory/50 text-xs uppercase tracking-widest">
              Max Price: Rs. {maxPrice === 10000 ? "Any" : maxPrice}
            </label>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
              className="w-full accent-gold mt-2"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : items.length === 0
            ? <p className="col-span-full text-center text-ivory/50 py-20">No dishes match your filters.</p>
            : items.map((dish, i) => (
                <Reveal key={dish._id} delay={(i % 6) * 0.08}>
                  <DishCard dish={dish} onOpen={setSelectedDish} />
                </Reveal>
              ))}
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-full text-sm transition-colors ${
                  page === i + 1 ? "bg-gold text-charcoal font-semibold" : "glass text-ivory/60 hover:text-gold"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </section>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Menu;
