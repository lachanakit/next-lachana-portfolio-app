import SkillCard from "@/components/SkillCard";
import { skills } from "@/data/portfolio";

export const metadata = { title: "Skills | Portfolio" };

export default function SkillsPage() {
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "4rem 2rem" }}>
      <p style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Skill</p>
      <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
        Tech <span className="gradient-text">Stack</span>
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "3rem", maxWidth: "500px" }}>
        เทคโนโลยีและเครื่องมือที่ฉันใช้สร้างผลงาน — ทั้งในโปรเจกต์จริงและการเรียนรู้
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem" }}>
        {Object.entries(skills).map(([category, items]) => (
          <SkillCard key={category} category={category} items={items} />
        ))}
      </div>

      {/* Learning section */}
      <div style={{ marginTop: "3rem", background: "var(--surface)", borderRadius: "16px", padding: "2rem", border: "1px solid var(--border)" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem", color: "var(--text-muted)" }}>
          📚 Currently Learning
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          {["Rust", "Go", "AWS", "Kubernetes", "GraphQL"].map((item) => (
            <span key={item} style={{
              background: "rgba(67,233,123,0.08)", border: "1px dashed rgba(67,233,123,0.3)",
              color: "#ff0095", borderRadius: "6px", padding: "0.3rem 0.9rem",
              fontSize: "0.8rem", fontFamily: "JetBrains Mono, monospace",
            }}>
              {item} ✦
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
