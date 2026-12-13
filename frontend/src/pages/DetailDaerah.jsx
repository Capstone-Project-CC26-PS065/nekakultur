import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import balitr1 from "../assets/balitr1.jpg";
import balitr2 from "../assets/balitr2.jpg";
import balitr3 from "../assets/balitr3.jpg";
import balitr4 from "../assets/balitr4.jpg";
import kecak from "../assets/kecak.jpg";
import bajubali1 from "../assets/bajubali1.jpg";
import musikbali1 from "../assets/musikbali1.jpg";
import sbali2 from "../assets/sbali2.jpg";
import makanbali1 from "../assets/makanbali1.jpg";
import lensa from "../assets/lensa.png";
import quiz from "../assets/quiz.png";
import trpapua1 from "../assets/trpapua1.jpg";
import trpapua2 from "../assets/trpapua2.jpg";
import taripapua1 from "../assets/taripapua1.jpg";
import bajupapua1 from "../assets/bajupapua1.jpg";
import musikpapua2 from "../assets/musikpapua2.jpg";
import spapua1 from "../assets/spapua1.jpg";
import mpapua1 from "../assets/mpapua1.jpg";

const dataProvinsi = {
  bali: {
    nama: "Bali",
    deskripsi:
      "Pusat budaya Hindu & seni harmonis. Bali dikenal dengan tradisi seni yang kaya, upacara keagamaan yang megah, dan keindahan alam yang memukau.",
    video:
      "https://www.youtube.com/embed/_Ey3osjBd3o?si=TEBcXO0L4qNR3c67&start=0",
    slideshow: [
      { foto: balitr1, caption: "Rumah Gapura Candi Bentar" },
      { foto: balitr2, caption: "Pura Taman Ayun" },
      { foto: balitr3, caption: "Istana Ubud" },
      { foto: balitr4, caption: "Gapura Bali" },
    ],
    galeri: [
      { foto: kecak, caption: "Tarian Tradisional Bali", kategori: "tarian" },
      {
        foto: bajubali1,
        caption: "Pakaian Tradisional Bali",
        kategori: "pakaian",
      },
      {
        foto: musikbali1,
        caption: "Alat Musik Tradisional Bali",
        kategori: "musik",
      },
      {
        foto: sbali2,
        caption: "Senjata Tradisional Bali",
        kategori: "senjata",
      },
      {
        foto: makanbali1,
        caption: "Makanan Khas Tradisional Bali",
        kategori: "makanan",
      },
    ],
  },
  papua: {
    nama: "Papua",
    deskripsi:
      "Karakteristik fisik yang megah dan budaya yang unik, Mutiara Hitam dari timur Indonesia.",
    video: "https://www.youtube.com/embed/awmdP6x_Rsk?si=U8n3wFLHSgBkVHjl",
    slideshow: [
      { foto: trpapua1, caption: "Rumah Honai" },
      { foto: trpapua2, caption: "Rumah Ebei" },
    ],
    galeri: [
      {
        foto: taripapua1,
        caption: "Tarian Tradisional Papua",
        kategori: "tarian",
      },
      {
        foto: bajupapua1,
        caption: "Pakaian Tradisional Papua",
        kategori: "pakaian",
      },
      {
        foto: musikpapua2,
        caption: "Alat Musik Tradisional Papua",
        kategori: "musik",
      },
      {
        foto: spapua1,
        caption: "Senjata Tradisional Papua",
        kategori: "senjata",
      },
      { foto: mpapua1, caption: "Makanan Khas Papua", kategori: "makanan" },
    ],
  },
};

const getYouTubeEmbedUrl = (value) => {
  if (!value) return null;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    let videoId;

    if (host === "youtu.be") {
      videoId = url.pathname.slice(1);
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      videoId = url.pathname.startsWith("/embed/")
        ? url.pathname.split("/")[2]
        : url.searchParams.get("v");
    }

    return videoId && /^[\w-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null;
  } catch {
    return null;
  }
};

function DetailDaerah({ sudahDibaca = [], onTandai, onMulaiDipelajari }) {
  const { id } = useParams();
  const dibaca = sudahDibaca.includes(id);
  const provinsi = dataProvinsi[id];
  const slideshow = provinsi?.slideshow || [];
  const galeri = provinsi?.galeri || [];
  const videoEmbedUrl = getYouTubeEmbedUrl(provinsi?.video);
  const [activeSlide, setActiveSlide] = useState(0);
  const slideIndex = slideshow.length ? activeSlide % slideshow.length : 0;

  useEffect(() => {
    if (onMulaiDipelajari) onMulaiDipelajari(id);
  }, [id, onMulaiDipelajari]);

  useEffect(() => {
    if (!slideshow.length) return undefined;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideshow.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [slideshow.length]);

  if (!provinsi) {
    return (
      <div style={{ padding: "48px 80px" }}>
        <Link to="/daerah">← Kembali</Link>
        <p>
          Project ini merupakan versi awal yang menampilkan beberapa provinsi
          sebagai representasi, dan nantinya dapat dikembangkan lebih luas..
        </p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFF8F0" }}>
      <div style={{ padding: "clamp(16px, 4vw, 32px) clamp(16px, 6vw, 80px)" }}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "clamp(220px, 40vw, 450px)",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}
        >
          {slideshow.map((item, i) => (
            <img
              key={i}
              src={item.foto}
              alt={`slide-${i}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: i === activeSlide ? 1 : 0,
                transition: "opacity 1s ease",
              }}
            />
          ))}
          {!slideshow.length && (
            <p style={{ color: "#fff", textAlign: "center", padding: "32px" }}>
              Foto belum tersedia.
            </p>
          )}

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.3) 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: "rgba(139, 37, 0, 0.75)",
              padding: "8px 20px",
              zIndex: 2,
            }}
          >
            <p
              style={{
                color: "white",
                textAlign: "center",
                fontSize: "13px",
                fontWeight: "500",
                margin: 0,
              }}
            >
              {slideshow[slideIndex]?.caption || ""}
            </p>
          </div>

          <Link
            to="/daerah"
            className="card-hover"
            style={{
              position: "absolute",
              top: "20px",
              left: "18px",
              color: "white",
              textDecoration: "none",
              fontSize: "12px",
              fontWeight: "bold",
              zIndex: 2,
              backgroundColor: "rgba(0,0,0,0.3)",
              padding: "6px 14px",
              borderRadius: "999px",
            }}
          >
            ← Kembali
          </Link>

          <h1
            style={{
              position: "absolute",
              top: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "white",
              fontSize: "clamp(20px, 4vw, 36px)",
              fontWeight: "bold",
              zIndex: 2,
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
              whiteSpace: "normal",
              textAlign: "center",
              padding: "0 12px",
            }}
          >
            {provinsi.nama}
          </h1>

          <div
            style={{
              position: "absolute",
              bottom: "48px",
              width: "100%",
              display: "flex",
              justifyContent: "center",
              gap: "8px",
              zIndex: 2,
            }}
          >
            {slideshow.map((_, i) => (
              <div
                key={i}
                onClick={() => setActiveSlide(i)}
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor:
                    i === activeSlide ? "white" : "rgba(255,255,255,0.5)",
                  cursor: "pointer",
                  transition: "background-color 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div style={{ padding: "0 clamp(16px, 6vw, 80px) 32px" }}>
        <p
          style={{
            fontSize: "16px",
            color: "#555",
            lineHeight: "1.8",
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {provinsi.deskripsi}
        </p>
      </div>

      <div style={{ padding: "0 clamp(16px, 6vw, 80px) 32px" }}>
        <h2
          style={{
            fontWeight: "bold",
            color: "#8B2500",
            fontSize: "20px",
            marginBottom: "15px",
          }}
        >
          Video Budaya {provinsi.nama}
        </h2>
        {videoEmbedUrl ? (
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
              width: "100%",
              aspectRatio: "16 / 9",
              maxHeight: "450px",
            }}
          >
            <iframe
              src={videoEmbedUrl}
              title={`Video budaya ${provinsi.nama}`}
              style={{ width: "100%", height: "100%", border: "none" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
              allowFullScreen
            />
          </div>
        ) : (
          <p style={{ color: "#888" }}>Video belum tersedia.</p>
        )}
      </div>

      <div style={{ padding: "0 clamp(16px, 6vw, 80px) 48px" }}>
        <h2
          style={{
            fontWeight: "bold",
            color: "#8B2500",
            fontSize: "20px",
            marginBottom: "8px",
          }}
        >
          Pelajari Lebih Lanjut tentang {provinsi.nama}
        </h2>
        <p style={{ color: "#888", fontSize: "14px", marginBottom: "16px" }}>
          Eksplorasi budaya, tradisi, dan keunikan daerah ini
        </p>
        {!galeri.length && (
          <p style={{ color: "#888" }}>Foto galeri belum tersedia.</p>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "16px",
          }}
        >
          {galeri.slice(0, 3).map((item, i) => (
            <Link
              key={i}
              to={`/kategori/${id}/${item.kategori}`}
              style={{ textDecoration: "none" }}
            >
              <div
                className="card-hover"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <img
                  src={item.foto}
                  alt={item.caption}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: "rgba(0,0,0,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <img
                    src={lensa}
                    alt="lensa"
                    style={{
                      width: "40px",
                      height: "40px",
                      objectFit: "contain",
                    }}
                  />
                  <p
                    style={{
                      color: "white",
                      fontSize: "13px",
                      fontWeight: "500",
                      margin: 0,
                    }}
                  >
                    {item.caption}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "16px",
            marginTop: "16px",
            width: "100%",
            margin: "16px 0 0",
          }}
        >
          {galeri.slice(3).map((item, i) => (
            <Link
              key={i}
              to={`/kategori/${id}/${item.kategori}`}
              style={{ textDecoration: "none" }}
            >
              <div
                className="card-hover"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <img
                  src={item.foto}
                  alt={item.caption}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: "rgba(0,0,0,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <img
                    src={lensa}
                    alt="lensa"
                    style={{
                      width: "40px",
                      height: "40px",
                      objectFit: "contain",
                    }}
                  />
                  <p
                    style={{
                      color: "white",
                      fontSize: "13px",
                      fontWeight: "500",
                      margin: 0,
                    }}
                  >
                    {item.caption}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "0 clamp(16px, 6vw, 80px) 32px",
          display: "flex",
          gap: "16px",
        }}
      >
        <button
          onClick={() => onTandai(id)}
          disabled={dibaca}
          style={{
            flex: 1,
            backgroundColor: dibaca ? "#8B2500" : "white",
            color: dibaca ? "white" : "#8B2500",
            fontWeight: "bold",
            padding: "14px",
            borderRadius: "10px",
            border: "2px solid #8B2500",
            fontSize: "15px",
            cursor: dibaca ? "default" : "pointer",
            transition: "all 0.3s ease",
          }}
        >
          {dibaca ? "✓ Sudah Dibaca" : "✓ Tandai Sudah Dibaca"}
        </button>
        <Link
          to={`/kuis/${id}`}
          className="card-hover"
          style={{
            flex: 1,
            backgroundColor: "#E8640C",
            color: "white",
            fontWeight: "bold",
            padding: "14px",
            borderRadius: "10px",
            border: "none",
            fontSize: "15px",
            cursor: "pointer",
            textDecoration: "none",
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <img
            src={quiz}
            alt="quiz"
            style={{ width: "25px", height: "25px", objectFit: "contain" }}
          />
          Kerjakan Kuis
        </Link>
      </div>
    </div>
  );
}

export default DetailDaerah;
