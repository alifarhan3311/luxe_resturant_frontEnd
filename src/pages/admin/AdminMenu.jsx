import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";
import ImageDropzone from "../../components/ImageDropzone";

const emptyForm = {
  name: "", description: "", category: "", price: "", discountPrice: "",
  ingredients: "", calories: "", spiceLevel: "", isVeg: false,
  isAvailable: true, isFeatured: false, isChefSpecial: false,
};

const AdminMenu = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFiles, setImageFiles] = useState([]);

  const load = async () => {
    setLoading(true);
    const [m, c] = await Promise.all([api.get("/menu", { params: { limit: 100 } }), api.get("/categories")]);
    setItems(m.data.data);
    setCategories(c.data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFiles([]);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name, description: item.description, category: item.category?._id || "",
      price: item.price, discountPrice: item.discountPrice || "",
      ingredients: item.ingredients?.join(", ") || "", calories: item.calories || "",
      spiceLevel: item.spiceLevel || "", isVeg: item.isVeg, isAvailable: item.isAvailable,
      isFeatured: item.isFeatured, isChefSpecial: item.isChefSpecial,
    });
    setImageFiles([]);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([key, val]) => {
      if (key === "ingredients") {
        val.split(",").map((s) => s.trim()).filter(Boolean).forEach((ing) => fd.append("ingredients[]", ing));
      } else {
        fd.append(key, val);
      }
    });
    imageFiles.forEach((f) => fd.append("images", f));

    try {
      if (editing) {
        await api.put(`/menu/${editing._id}`, fd);
        toast.success("Dish updated");
      } else {
        await api.post("/menu", fd);
        toast.success("Dish created");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteItem = async (id) => {
    if (!confirm("Delete this dish permanently?")) return;
    try {
      await api.delete(`/menu/${id}`);
      toast.success("Dish deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const toggle = async (id, field) => {
    try {
      await api.patch(`/menu/${id}/${field}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl text-ivory">Menu Management</h2>
        <button onClick={openCreate} className="btn-gold !py-2 !px-5 text-sm"><FiPlus /> Add Dish</button>
      </div>

      <div className="glass rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ivory/50 border-b border-white/10">
              <th className="p-4">Dish</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Available</th>
              <th className="p-4">Featured</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-ivory/40">Loading...</td></tr>
            ) : items.map((item) => (
              <tr key={item._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={item.images?.[0] || "https://placehold.co/50x50/1a1a1a/D4AF37?text=D"}
                    className="w-10 h-10 rounded-lg object-cover"
                    alt={item.name}
                    onError={(e) => { e.target.src = "https://placehold.co/50x50/1a1a1a/D4AF37?text=D"; }}
                  />
                  {item.name}
                </td>
                <td className="p-4 text-ivory/60">{item.category?.name}</td>
                <td className="p-4 text-gold">Rs. {item.price}</td>
                <td className="p-4">
                  <button onClick={() => toggle(item._id, "availability")} className={`text-xs px-3 py-1 rounded-full ${item.isAvailable ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {item.isAvailable ? "Yes" : "No"}
                  </button>
                </td>
                <td className="p-4">
                  <button onClick={() => toggle(item._id, "featured")} className={`text-xs px-3 py-1 rounded-full ${item.isFeatured ? "bg-gold/20 text-gold" : "bg-white/5 text-ivory/40"}`}>
                    {item.isFeatured ? "Featured" : "No"}
                  </button>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => openEdit(item)} className="text-blue-400 hover:text-blue-300"><FiEdit2 /></button>
                  <button onClick={() => deleteItem(item._id)} className="text-red-400 hover:text-red-300"><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && createPortal(
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ zIndex: 100000 }}
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-[#161618] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
            style={{ zIndex: 100001, position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl text-ivory">{editing ? "Edit Dish" : "New Dish"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-ivory/60 hover:text-gold"><FiX size={22} /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
              <input required placeholder="Dish Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field md:col-span-2" />
              <textarea required placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field md:col-span-2 resize-none" />
              <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                <option value="">Select Category</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
              <select value={form.spiceLevel} onChange={(e) => setForm({ ...form, spiceLevel: e.target.value })} className="input-field">
                <option value="">Spice Level</option>
                {["Mild", "Medium", "Hot", "Extra Hot"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input required type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" />
              <input type="number" placeholder="Discount Price (optional)" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} className="input-field" />
              <input type="number" placeholder="Calories" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} className="input-field" />
              <input placeholder="Ingredients (comma separated)" value={form.ingredients} onChange={(e) => setForm({ ...form, ingredients: e.target.value })} className="input-field md:col-span-2" />
              <div className="md:col-span-2">
                <ImageDropzone
                  files={imageFiles}
                  onChange={setImageFiles}
                  multiple
                  label="Drag & drop dish images here, or click to browse"
                  previewUrls={editing?.images || []}
                />
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-4 text-sm text-ivory/70">
                <label className="flex items-center gap-2"><input type="checkbox" checked={form.isVeg} onChange={(e) => setForm({ ...form, isVeg: e.target.checked })} /> Vegetarian</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} /> Available</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={form.isChefSpecial} onChange={(e) => setForm({ ...form, isChefSpecial: e.target.checked })} /> Chef Special</label>
              </div>
              <button type="submit" className="btn-gold md:col-span-2">{editing ? "Update Dish" : "Create Dish"}</button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default AdminMenu;
