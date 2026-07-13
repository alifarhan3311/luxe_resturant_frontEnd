import { useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import ImageDropzone from "../../components/ImageDropzone";

const Profile = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [avatarFile, setAvatarFile] = useState([]);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let updatedUser;

      if (avatarFile.length) {
        // Send as multipart so the backend saves the file
        const fd = new FormData();
        fd.append("name",   form.name);
        fd.append("phone",  form.phone);
        fd.append("avatar", avatarFile[0]);
        const { data } = await api.put("/users/profile", fd);
        updatedUser = data.data;
        setAvatarFile([]);
      } else {
        const { data } = await api.put("/users/profile", form);
        updatedUser = data.data;
      }

      setUser({ ...user, ...updatedUser });
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Avatar preview — show new file first, then existing server URL
  const avatarSrc =
    avatarFile.length
      ? URL.createObjectURL(avatarFile[0])
      : user?.avatar || null;

  return (
    <div className="glass rounded-2xl p-8">
      <h2 className="font-display text-2xl text-ivory mb-6">Profile Information</h2>

      <form onSubmit={handleSubmit} className="space-y-5 max-w-md">

        {/* Avatar Section */}
        <div className="flex items-center gap-5 mb-2">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gold/40 flex-shrink-0 bg-white/5">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt="avatar"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = "none"; }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl text-gold font-display">
                {user?.name?.[0]?.toUpperCase() || "U"}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-ivory/50 mb-2">Profile Photo</p>
            <ImageDropzone
              files={avatarFile}
              onChange={(f) => setAvatarFile(f.slice(0, 1))}
              multiple={false}
              label="Drop photo here or click to browse"
              className="text-xs"
            />
          </div>
        </div>

        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="input-field"
          placeholder="Full Name"
        />
        <input
          value={user?.email}
          disabled
          className="input-field opacity-50 cursor-not-allowed"
          placeholder="Email"
        />
        <input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="input-field"
          placeholder="Phone Number"
        />

        <button type="submit" disabled={saving} className="btn-gold">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
