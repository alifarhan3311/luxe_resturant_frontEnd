import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";

const emptyForm = {
  code: "", discountType: "percentage", discountValue: "", minOrderAmount: "",
  maxDiscount: "", expiresAt: "", usageLimit: 100,
};

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    const { data } = await api.get("/coupons");
    setCoupons(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/coupons", form);
      toast.success("Coupon created");
      setModalOpen(false);
      setForm(emptyForm);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this coupon?")) return;
    try {
      await api.delete(`/coupons/${id}`);
      toast.success("Coupon deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl text-ivory">Coupons</h2>
        <button onClick={() => setModalOpen(true)} className="btn-gold !py-2 !px-5 text-sm"><FiPlus /> New Coupon</button>
      </div>

      <div className="glass rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ivory/50 border-b border-white/10">
              <th className="p-4">Code</th>
              <th className="p-4">Discount</th>
              <th className="p-4">Min Order</th>
              <th className="p-4">Usage</th>
              <th className="p-4">Expires</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-ivory/40">Loading...</td></tr>
            ) : coupons.map((c) => (
              <tr key={c._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4 text-gold font-semibold">{c.code}</td>
                <td className="p-4 text-ivory/60">{c.discountType === "percentage" ? `${c.discountValue}%` : `Rs. ${c.discountValue}`}</td>
                <td className="p-4 text-ivory/60">Rs. {c.minOrderAmount}</td>
                <td className="p-4 text-ivory/60">{c.usedCount}/{c.usageLimit}</td>
                <td className="p-4 text-ivory/50">{new Date(c.expiresAt).toLocaleDateString()}</td>
                <td className="p-4 text-right">
                  <button onClick={() => remove(c._id)} className="text-red-400 hover:text-red-300"><FiTrash2 /></button>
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
            className="bg-[#161618] border border-white/10 rounded-2xl max-w-lg w-full p-6"
            style={{ zIndex: 100001, position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl text-ivory">New Coupon</h3>
              <button onClick={() => setModalOpen(false)} className="text-ivory/60 hover:text-gold"><FiX size={22} /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
              <input required placeholder="CODE" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} className="input-field md:col-span-2" />
              <select value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })} className="input-field">
                <option value="percentage">Percentage %</option>
                <option value="flat">Flat Rs.</option>
              </select>
              <input required type="number" placeholder="Discount Value" value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: e.target.value })} className="input-field" />
              <input type="number" placeholder="Min Order Amount" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} className="input-field" />
              <input type="number" placeholder="Max Discount (optional)" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} className="input-field" />
              <input required type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} className="input-field" />
              <input type="number" placeholder="Usage Limit" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} className="input-field" />
              <button type="submit" className="btn-gold md:col-span-2">Create Coupon</button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default AdminCoupons;
