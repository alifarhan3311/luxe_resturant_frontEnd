import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import ImageDropzone from "../../components/ImageDropzone";

const AdminSettings = () => {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [logoFile, setLogoFile] = useState([]);
  const [faviconFile, setFaviconFile] = useState([]);

  useEffect(() => {
    api.get("/settings").then((res) => setForm(res.data.data));
  }, []);

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));
  const setSocial = (key, val) =>
    setForm((prev) => ({ ...prev, socialLinks: { ...prev.socialLinks, [key]: val } }));

  const handleHours = (idx, field, val) => {
    const hours = [...(form.openingHours || [])];
    hours[idx] = { ...hours[idx], [field]: val };
    setForm((prev) => ({ ...prev, openingHours: hours }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // If logo/favicon files are selected use multipart, otherwise JSON
      if (logoFile.length || faviconFile.length) {
        const fd = new FormData();

        // Append all text fields
        Object.entries(form).forEach(([key, val]) => {
          if (key === "socialLinks" || key === "openingHours") return; // handled separately
          if (val !== null && val !== undefined) fd.append(key, val);
        });
        if (form.socialLinks) {
          Object.entries(form.socialLinks).forEach(([k, v]) => {
            if (v) fd.append(`socialLinks[${k}]`, v);
          });
        }
        if (form.openingHours) {
          form.openingHours.forEach((h, i) => {
            Object.entries(h).forEach(([k, v]) => fd.append(`openingHours[${i}][${k}]`, v));
          });
        }
        if (logoFile[0])    fd.append("logo",    logoFile[0]);
        if (faviconFile[0]) fd.append("favicon", faviconFile[0]);

        const { data } = await api.put("/settings", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setForm(data.data);
        setLogoFile([]);
        setFaviconFile([]);
      } else {
        const { data } = await api.put("/settings", form);
        setForm(data.data);
      }

      toast.success("Settings updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <p className="text-ivory/50">Loading settings...</p>;

  return (
    <div>
      <h2 className="font-display text-2xl text-ivory mb-6">Restaurant Settings</h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Basic Info */}
        <section className="glass rounded-2xl p-6 grid md:grid-cols-2 gap-4">
          <h3 className="md:col-span-2 text-gold font-semibold text-sm uppercase tracking-widest mb-1">
            Basic Info
          </h3>
          <input placeholder="Restaurant Name" value={form.restaurantName || ""} onChange={(e) => set("restaurantName", e.target.value)} className="input-field" />
          <input placeholder="Contact Email" value={form.email || ""} onChange={(e) => set("email", e.target.value)} className="input-field" />
          <input placeholder="Phone" value={form.phone || ""} onChange={(e) => set("phone", e.target.value)} className="input-field" />
          <input placeholder="Address" value={form.address || ""} onChange={(e) => set("address", e.target.value)} className="input-field" />
          <input type="number" placeholder="Delivery Charge (Rs.)" value={form.deliveryCharge ?? ""} onChange={(e) => set("deliveryCharge", Number(e.target.value))} className="input-field" />
          <input type="number" placeholder="Tax Percent (%)" value={form.taxPercent ?? ""} onChange={(e) => set("taxPercent", Number(e.target.value))} className="input-field" />
          <input placeholder="Google Maps Embed URL" value={form.mapEmbedUrl || ""} onChange={(e) => set("mapEmbedUrl", e.target.value)} className="input-field md:col-span-2" />
        </section>

        {/* Logo & Favicon Upload */}
        <section className="glass rounded-2xl p-6 grid md:grid-cols-2 gap-6">
          <h3 className="md:col-span-2 text-gold font-semibold text-sm uppercase tracking-widest mb-1">
            Logo &amp; Favicon
          </h3>

          <div className="space-y-2">
            <p className="text-xs text-ivory/50 mb-1">Logo</p>
            {form.logo && !logoFile.length && (
              <img
                src={form.logo}
                alt="logo"
                className="h-14 object-contain rounded mb-2 bg-white/5 p-2"
                onError={(e) => { e.target.style.display = "none"; }}
              />
            )}
            <ImageDropzone
              files={logoFile}
              onChange={(f) => setLogoFile(f.slice(0, 1))}
              multiple={false}
              label="Drag & drop logo, or click to browse"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-ivory/50 mb-1">Favicon</p>
            {form.favicon && !faviconFile.length && (
              <img
                src={form.favicon}
                alt="favicon"
                className="h-10 object-contain rounded mb-2 bg-white/5 p-2"
                onError={(e) => { e.target.style.display = "none"; }}
              />
            )}
            <ImageDropzone
              files={faviconFile}
              onChange={(f) => setFaviconFile(f.slice(0, 1))}
              multiple={false}
              label="Drag & drop favicon, or click to browse"
            />
          </div>
        </section>

        {/* Social Links */}
        <section className="glass rounded-2xl p-6 grid md:grid-cols-2 gap-4">
          <h3 className="md:col-span-2 text-gold font-semibold text-sm uppercase tracking-widest mb-1">
            Social Links
          </h3>
          <input placeholder="Facebook URL" value={form.socialLinks?.facebook || ""} onChange={(e) => setSocial("facebook", e.target.value)} className="input-field" />
          <input placeholder="Instagram URL" value={form.socialLinks?.instagram || ""} onChange={(e) => setSocial("instagram", e.target.value)} className="input-field" />
          <input placeholder="Twitter URL" value={form.socialLinks?.twitter || ""} onChange={(e) => setSocial("twitter", e.target.value)} className="input-field" />
          <input placeholder="WhatsApp Number" value={form.socialLinks?.whatsapp || ""} onChange={(e) => setSocial("whatsapp", e.target.value)} className="input-field" />
        </section>

        {/* Opening Hours */}
        {form.openingHours?.length > 0 && (
          <section className="glass rounded-2xl p-6">
            <h3 className="text-gold font-semibold text-sm uppercase tracking-widest mb-4">
              Opening Hours
            </h3>
            <div className="space-y-3">
              {form.openingHours.map((h, i) => (
                <div key={i} className="flex items-center gap-3 flex-wrap">
                  <span className="text-ivory/60 w-28 text-sm">{h.day}</span>
                  <label className="flex items-center gap-2 text-xs text-ivory/50">
                    <input
                      type="checkbox"
                      checked={!!h.isClosed}
                      onChange={(e) => handleHours(i, "isClosed", e.target.checked)}
                    />
                    Closed
                  </label>
                  {!h.isClosed && (
                    <>
                      <input
                        type="time"
                        value={h.open || ""}
                        onChange={(e) => handleHours(i, "open", e.target.value)}
                        className="input-field !py-1.5 !px-3 text-sm w-auto"
                      />
                      <span className="text-ivory/30 text-xs">to</span>
                      <input
                        type="time"
                        value={h.close || ""}
                        onChange={(e) => handleHours(i, "close", e.target.value)}
                        className="input-field !py-1.5 !px-3 text-sm w-auto"
                      />
                    </>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <button type="submit" disabled={saving} className="btn-gold w-full">
          {saving ? "Saving..." : "Save All Settings"}
        </button>
      </form>
    </div>
  );
};

export default AdminSettings;
