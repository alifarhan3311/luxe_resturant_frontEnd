/**
 * ImageDropzone — reusable drag-and-drop + click-to-browse image uploader
 *
 * Props:
 *   files        {File[]}              – currently selected files (controlled)
 *   onChange     (files: File[]) => void – called whenever selection changes
 *   multiple     {boolean}             – allow multi-file selection (default false)
 *   label        {string}              – optional helper label
 *   previewUrls  {string[]}            – existing server URLs to show as previews
 *   className    {string}              – extra wrapper classes
 */
import { useCallback, useRef, useState } from "react";
import { FiUploadCloud, FiX, FiImage } from "react-icons/fi";

const ACCEPT = "image/jpeg,image/jpg,image/png,image/webp,image/gif";

const ImageDropzone = ({
  files = [],
  onChange,
  multiple = false,
  label = "Drag & drop images here, or click to browse",
  previewUrls = [],
  className = "",
}) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  /* ── helpers ── */
  const addFiles = useCallback(
    (incoming) => {
      const valid = Array.from(incoming).filter((f) =>
        ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"].includes(f.type)
      );
      if (!valid.length) return;
      onChange(multiple ? [...files, ...valid] : [valid[0]]);
    },
    [files, multiple, onChange]
  );

  const removeNewFile = (idx) => {
    const next = files.filter((_, i) => i !== idx);
    onChange(next);
  };

  /* ── drag events ── */
  const onDragOver  = (e) => { e.preventDefault(); setDragging(true);  };
  const onDragLeave = (e) => { e.preventDefault(); setDragging(false); };
  const onDrop      = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  /* ── preview: combine existing server URLs + new local files ── */
  const newPreviews = files.map((f) => ({ src: URL.createObjectURL(f), isNew: true }));
  const oldPreviews = previewUrls.map((url) => ({ src: url, isNew: false }));
  const allPreviews = [...oldPreviews, ...newPreviews];

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Drop Zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`
          relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200
          flex flex-col items-center justify-center gap-2 py-8 px-4 text-center
          ${dragging
            ? "border-gold bg-gold/10 scale-[1.01]"
            : "border-white/20 hover:border-gold/60 hover:bg-white/5 bg-white/[0.03]"
          }
        `}
      >
        <FiUploadCloud
          size={32}
          className={`transition-colors ${dragging ? "text-gold" : "text-ivory/40"}`}
        />
        <p className="text-sm text-ivory/60">
          {label}
        </p>
        <p className="text-xs text-ivory/30">
          JPEG, PNG, WebP, GIF — max 5 MB{multiple ? " · multiple allowed" : ""}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          multiple={multiple}
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {/* Preview Grid */}
      {allPreviews.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {allPreviews.map((p, idx) => (
            <div key={idx} className="relative group w-20 h-20 rounded-xl overflow-hidden border border-white/10">
              <img
                src={p.src}
                alt=""
                className="w-full h-full object-cover"
              />
              {/* Only allow removing newly added files */}
              {p.isNew && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeNewFile(idx - oldPreviews.length);
                  }}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white
                             flex items-center justify-center opacity-0 group-hover:opacity-100
                             transition-opacity hover:bg-red-500"
                >
                  <FiX size={11} />
                </button>
              )}
            </div>
          ))}

          {/* Add more slot (only in multi mode) */}
          {multiple && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="w-20 h-20 rounded-xl border-2 border-dashed border-white/20 hover:border-gold/60
                         flex flex-col items-center justify-center text-ivory/40 hover:text-gold
                         transition-colors gap-1"
            >
              <FiImage size={18} />
              <span className="text-[10px]">Add more</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageDropzone;
