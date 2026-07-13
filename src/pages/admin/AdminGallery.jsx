import { useEffect, useState } from "react";
import { FiTrash2, FiUpload } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";
import ImageDropzone from "../../components/ImageDropzone";

const CATEGORIES = ["General", "Interior", "Food", "Events", "Team"];

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("General");
  const [title, setTitle] = useState("");
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    const { data } = await api.get("/gallery");
    setImages(data.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const upload = async (e) => {
    e.preventDefault();
    if (!files.length) return toast.error("Select at least one image");
    setUploading(true);
    const fd = new FormData();
    fd.append("title", title);
    fd.append("category", category);
    files.forEach((f) => fd.append("images", f));
    try {
      await api.post("/gallery", fd);
      toast.success(`${files.length} image(s) uploaded`);
      setFiles([]);
      setTitle("");
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this image?")) return;
    try {
      await api.delete(`/gallery/${id}`);
      toast.success("Image deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-ivory mb-6">Gallery Manager</h2>

      {/* Upload Form */}
      <form onSubmit={upload} className="glass rounded-2xl p-6 mb-8 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Drag & Drop zone */}
        <ImageDropzone
          files={files}
          onChange={setFiles}
          multiple
          label="Drag & drop gallery images here, or click to browse"
        />

        <button
          type="submit"
          disabled={uploading || !files.length}
          className="btn-gold !py-3 flex items-center gap-2"
        >
          <FiUpload size={16} />
          {uploading ? "Uploading..." : `Upload ${files.length ? `(${files.length} file${files.length > 1 ? "s" : ""})` : ""}`}
        </button>
      </form>

      {/* Gallery Grid */}
      {loading ? (
        <p className="text-ivory/50">Loading gallery...</p>
      ) : images.length === 0 ? (
        <p className="text-ivory/40 text-center py-16">No images yet. Upload some above.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {images.map((img) => (
            <div key={img._id} className="relative group rounded-xl overflow-hidden aspect-square">
              <img
                src={img.image}
                alt={img.title || "Gallery image"}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
                onError={(e) => { e.target.src = "https://placehold.co/400x400/1a1a1a/D4AF37?text=Photo"; }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
              {img.category && (
                <span className="absolute bottom-1 left-1 text-[10px] bg-black/60 text-ivory/80 px-1.5 py-0.5 rounded">
                  {img.category}
                </span>
              )}
              <button
                onClick={() => remove(img._id)}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/80 text-white
                           flex items-center justify-center opacity-0 group-hover:opacity-100
                           transition-opacity hover:bg-red-600"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
