interface SkillCardProps {
  category: string;
  items: string[];
}

const categoryColors: Record<string, string> = {
  Frontend: "#6c63ff",
  Backend: "#43e97b",
  Database: "#ff6584",
  Tools: "#f7b731",
};

export default function SkillCard({ category, items }: SkillCardProps) {
  const color = categoryColors[category] || "#6c63ff";
  return (
    <div className="glow-box hover-glow" style={{
      background: "var(--surface)", borderRadius: "16px", padding: "1.75rem",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: color, boxShadow: `0 0 10px ${color}` }} />
        <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.1rem", color: "var(--text)" }}>{category}</h3>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {items.map((skill) => (
          <span key={skill} style={{
            background: `${color}15`, border: `1px solid ${color}30`,
            color: color, borderRadius: "6px", padding: "0.25rem 0.75rem",
            fontSize: "0.8rem", fontFamily: "JetBrains Mono, monospace", fontWeight: 500,
          }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
