import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const emptyAddr = { label: "Home", street: "", city: "", state: "", zip: "" };

const Addresses = () => {
  const { user, setUser } = useAuth();
  const [addresses, setAddresses] = useState(user?.addresses || []);
  const [form, setForm] = useState(emptyAddr);
  const [adding, setAdding] = useState(false);

  const addAddress = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/users/addresses", form);
      setAddresses(data.data);
      setUser({ ...user, addresses: data.data });
      setForm(emptyAddr);
      setAdding(false);
      toast.success("Address added");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteAddress = async (id) => {
    try {
      const { data } = await api.delete(`/users/addresses/${id}`);
      setAddresses(data.data);
      setUser({ ...user, addresses: data.data });
      toast.success("Address removed");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl text-ivory">Saved Addresses</h2>
        <button onClick={() => setAdding(!adding)} className="btn-outline !py-2 !px-4 text-xs">
          <FiPlus /> Add New
        </button>
      </div>

      {adding && (
        <form onSubmit={addAddress} className="grid md:grid-cols-2 gap-4 mb-6 glass p-5 rounded-xl">
          <input placeholder="Label (Home, Office...)" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="input-field" />
          <input placeholder="Street Address" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} className="input-field" />
          <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field" />
          <input placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="input-field" />
          <input placeholder="ZIP Code" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="input-field" />
          <button type="submit" className="btn-gold">Save Address</button>
        </form>
      )}

      {addresses.length === 0 ? (
        <p className="text-ivory/50 text-sm">No addresses saved yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {addresses.map((a) => (
            <div key={a._id} className="glass rounded-xl p-5 flex justify-between items-start">
              <div>
                <p className="text-gold font-semibold text-sm mb-1">{a.label}</p>
                <p className="text-ivory/60 text-sm">{a.street}, {a.city}, {a.state} {a.zip}</p>
              </div>
              <button onClick={() => deleteAddress(a._id)} className="text-red-400/70 hover:text-red-400">
                <FiTrash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Addresses;
