import { useEffect, useState } from "react";
import api from "../../api/axios";
import DishCard from "../../components/DishCard";
import DishModal from "../../components/DishModal";

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDish, setSelectedDish] = useState(null);

  useEffect(() => {
    api.get("/users/wishlist").then((res) => {
      setItems(res.data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="glass rounded-2xl p-8 text-ivory/50">Loading wishlist...</div>;

  return (
    <div>
      {items.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-ivory/50">
          Your wishlist is empty. Tap the heart icon on any dish to save it here.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((dish) => (
            <DishCard key={dish._id} dish={dish} onOpen={setSelectedDish} />
          ))}
        </div>
      )}
      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Wishlist;
