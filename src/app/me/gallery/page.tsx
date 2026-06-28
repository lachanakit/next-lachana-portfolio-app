import Image from "next/image";
import { galleryImages } from "@/data/portfolio";

export const metadata = { title: "Gallery | Portfolio" };

export default function GalleryPage() {
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 2rem" }}>
      <p style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Archive</p>
      <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
        Photo <span className="gradient-text">Gallery</span>
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "3rem", maxWidth: "500px" }}>
        บันทึกความทรงจำจากการเขียนโปรแกรม เรียนรู้ และทำงาน
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
        {galleryImages.map((img, i) => (
          <div key={img.id} className="hover-glow" style={{
            borderRadius: "16px", overflow: "hidden",
            position: "relative", aspectRatio: "1/1",
            gridColumn: i === 0 || i === 3 ? "span 2" : "span 1",
            background: "var(--surface2)",
            border: "1px solid var(--border)",
          }}>
            <Image
              src={img.src}
              alt={img.alt}
              fill
              style={{ objectFit: "cover" }}
              unoptimized
            />
            {/* Caption overlay */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "linear-gradient(to top, rgba(10,10,15,0.85) 0%, transparent 100%)",
              padding: "1rem",
            }}>
              <p style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 500 }}>{img.alt}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          div[style*="repeat(3, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}