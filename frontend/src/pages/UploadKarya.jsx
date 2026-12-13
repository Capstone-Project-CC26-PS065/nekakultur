import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useNotification } from "../components/NotificationContext";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim();
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim();
const localImageLimit = 2 * 1024 * 1024;
const cloudImageLimit = 10 * 1024 * 1024;

function UploadKarya() {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [form, setForm] = useState({
    judul: "",
    deskripsi: "",
    gambar: null,
  });

  useEffect(() => {
    if (!form.gambar) {
      setPreview(null);
      return undefined;
    }

    const previewUrl = URL.createObjectURL(form.gambar);
    setPreview({ file: form.gambar, url: previewUrl });
    return () => URL.revokeObjectURL(previewUrl);
  }, [form.gambar]);

  const previewUrl =
    preview && preview.file === form.gambar ? preview.url : null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "gambar") {
      const file = files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        e.target.value = "";
        showNotification("File harus berupa gambar.", "warning");
        return;
      }

      const maxSize =
        cloudName && uploadPreset ? cloudImageLimit : localImageLimit;
      if (file.size > maxSize) {
        e.target.value = "";
        showNotification(
          `Ukuran foto maksimal ${Math.round(maxSize / 1024 / 1024)} MB.`,
          "warning"
        );
        return;
      }

      setPreviewFailed(false);
      setForm((current) => ({ ...current, gambar: file }));
    } else {
      setForm((current) => ({ ...current, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.judul.trim() || !form.deskripsi.trim() || !form.gambar) {
      showNotification("Lengkapi semua data terlebih dahulu.", "warning");
      return;
    }

    if (Boolean(cloudName) !== Boolean(uploadPreset)) {
      showNotification(
        "Konfigurasi Cloudinary belum lengkap. Isi cloud name dan upload preset.",
        "error"
      );
      return;
    }

    setUploading(true);
    try {
      let imageUrl;
      if (cloudName && uploadPreset) {
        const uploadData = new FormData();
        uploadData.append("file", form.gambar);
        uploadData.append("upload_preset", uploadPreset);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
          { method: "POST", body: uploadData }
        );
        const result = await response.json();
        if (!response.ok || !result.secure_url) {
          throw new Error(result.error?.message || "Gagal mengunggah foto ke Cloudinary");
        }
        imageUrl = result.secure_url;
      } else {
        imageUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error("File foto tidak dapat dibaca"));
          reader.readAsDataURL(form.gambar);
        });
      }

      const existing = JSON.parse(localStorage.getItem("karya") || "[]");
      const newKarya = {
        id: Date.now(),
        judul: form.judul.trim(),
        deskripsi: form.deskripsi.trim(),
        gambar: imageUrl,
      };
      localStorage.setItem("karya", JSON.stringify([newKarya, ...existing]));
      setForm({
        judul: "",
        deskripsi: "",
        gambar: null,
      });
      setPreviewFailed(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
      showNotification("Karya berhasil diunggah.", "success");
      navigate("/profil");
    } catch (error) {
      console.error("Upload karya gagal:", error);
      showNotification(
        error.name === "QuotaExceededError"
          ? "Penyimpanan browser penuh. Atur Cloudinary untuk unggahan cloud."
          : error.message || "Karya gagal diunggah.",
        "error"
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#F5EBDD", minHeight: "100vh" }}>
      <div style={{ padding: "clamp(16px, 6vw, 80px)" }}>
        <Link
          to="/profil"
          className="card-hover"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "14px",
            backgroundColor: "rgba(0,0,0,0.2)",
            padding: "6px 14px",
            borderRadius: "999px",
            display: "inline-block",
            marginBottom: "12px",
          }}
        >
          ← Kembali
        </Link>

        <h2 style={{ color: "#8B2500", marginTop: "16px", fontWeight: "bold" }}>
          Unggah Karya Budaya
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <input
            type="text"
            name="judul"
            placeholder="Judul Karya"
            value={form.judul}
            onChange={handleChange}
            style={inputStyle}
          />

          <textarea
            name="deskripsi"
            placeholder="Deskripsi"
            value={form.deskripsi}
            onChange={handleChange}
            rows={4}
            style={inputStyle}
          />

          <div
            style={{
              border: "2px dashed #E8640C",
              borderRadius: "12px",
              padding: "24px",
              textAlign: "center",
              cursor: "pointer",
              backgroundColor: "#FFF7F2",
            }}
            onClick={() => document.getElementById("fileInput").click()}
          >
            {previewUrl && !previewFailed ? (
              <img
                src={previewUrl}
                alt="preview"
                onError={() => setPreviewFailed(true)}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  display: "block",
                  margin: "0 auto",
                }}
              />
            ) : (
              <p style={{ margin: 0, color: "#E8640C" }}>
                {form.gambar
                  ? "Preview foto tidak tersedia."
                  : "+ Klik untuk pilih file"}
              </p>
            )}

            {form.gambar && (
              <p style={{ fontSize: "12px", marginTop: "8px" }}>
                {form.gambar.name}
              </p>
            )}

            <input
              id="fileInput"
              ref={fileInputRef}
              type="file"
              name="gambar"
              accept="image/*"
              onChange={handleChange}
              style={{ display: "none" }}
            />
          </div>

          <button style={btnStyle} disabled={uploading}>
            {uploading ? "Mengunggah..." : "Upload"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const btnStyle = {
  backgroundColor: "#E8640C",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
};

export default UploadKarya;
