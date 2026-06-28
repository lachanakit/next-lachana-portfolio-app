import Image from "next/image";
import { projects } from "@/data/portfolio";

export const metadata = { title: "Projects | Portfolio" };

export default function ProjectsPage() {
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 2rem" }}>
      <p style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Series</p>
      <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
        My <span className="gradient-text">Projects</span>
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "3rem", maxWidth: "500px" }}>
        โปรเจกต์ที่ฉันภูมิใจ — ทุกโปรเจกต์สร้างขึ้นด้วยความตั้งใจ
      </p>

      <div style={{ display: "grid", gap: "2rem" }}>
        {projects.map((project, i) => (
          <div key={project.id} className="glow-box hover-glow" style={{
            background: "var(--surface)", borderRadius: "20px", overflow: "hidden",
            display: "grid", gridTemplateColumns: i % 2 === 0 ? "1fr 1.2fr" : "1.2fr 1fr",
          }}>
            {/* Image side */}
            <div style={{
              order: i % 2 === 0 ? 0 : 1,
              background: "var(--surface2)", position: "relative", minHeight: "260px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                style={{ objectFit: "cover", opacity: 0.7 }}
                unoptimized
                // placeholder
              />
              <div style={{
                position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(255,101,132,0.1))",
              }}>
                <span style={{ fontSize: "3rem" }}>
                  {["🚀", "⚡", "🌐"][i % 3]}
                </span>
              </div>
            </div>

            {/* Content side */}
            <div style={{ padding: "2rem 2.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent)" }}>
                  {project.year}
                </span>
                <span style={{ width: "1px", height: "12px", background: "var(--border)" }} />
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{project.role}</span>
              </div>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "0.75rem", color: "var(--text)" }}>{project.title}</h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                {project.description}
              </p>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <a href={project.github} target="_blank" rel="noreferrer" style={{
                  padding: "0.5rem 1.25rem", borderRadius: "8px", textDecoration: "none",
                  border: "1px solid var(--border)", color: "var(--text-muted)", fontSize: "0.85rem",
                }}>GitHub</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: 1fr 1.2fr"],
          div[style*="gridTemplateColumns: 1.2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
