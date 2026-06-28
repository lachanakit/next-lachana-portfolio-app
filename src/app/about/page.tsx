import { personalInfo } from "@/data/portfolio";

export const metadata = { title: "About Me | Portfolio" };

const timelineItems = [
  { year: "2025", label: "Second Year / Year 2", detail: "Diploma of Vocational Education" },
  { year: "2024", label: "First Year / Year 1", detail: "Diploma of Vocational Education" },
  { year: "2023", label: "Third Year / Year 3", detail: "Certificate of Vocational Education" },
  { year: "2022", label: "Second Year / Year 2", detail: "Certificate of Vocational Education" },
  { year: "2020", label: "First Year / Year 1", detail: "Certificate of Vocational Education" },
];

const strengths = ["Problem Solving", "Fast Learner", "Team Collaboration", "Attention to Detail", "Clean Code", "UI Sensibility"];

export default function AboutPage() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "4rem 2rem" }}>
      <p style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", marginBottom: "0.5rem" }}>History</p>
      <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "3rem" }}>
        About <span className="gradient-text">Me</span>
      </h1>

      {/* Bio */}
      <div className="glow-box" style={{ background: "var(--surface)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem", display: "grid", gridTemplateColumns: "3fr 2fr", gap: "2rem", alignItems: "start" }}>
        <div>
          <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem", color: "var(--text)" }}>ประวัติส่วนตัว</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1rem" }}>
            สวัสดีครับ ฉันชื่อ <strong style={{ color: "var(--text)" }}>{personalInfo.name}</strong> ชื่อเล่น เบนซ์ ฉันชอบเปิดรับอะไรใหม่ๆเพื่อหาประสบการณ์
          </p>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1rem" }}>
            ฉันมีความรู้ด้านไอที ฉันมีความสนใจในเรืองการใช้สือเทคโนโลยีให้เกิดประโยชน์สูงสุดมีความรับผิดชอบและขยันในการทํางาน ฉันมองหาประสบการณ์ใหม่ๆ เพือนํามาพัฒนาตัวเองเพือให้เป็นประโยชน์กับองค์กร
          </p>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
            Career Objective: ต้องการร่วมงานกับทีมที่มีเป้าหมายชัดเจน เพื่อเติบโตในสายงาน IT support 
          </p>
        </div>
        <div>
          <h3 style={{ fontSize: "1rem", marginBottom: "1rem", color: "var(--text-muted)" }}>ประวัติการศึกษา</h3>
          <div style={{ background: "var(--surface2)", borderRadius: "12px", padding: "1.25rem" }}>
            <p style={{ color: "var(--accent)", fontSize: "0.8rem", fontFamily: "JetBrains Mono, monospace" }}>2020 – 2025</p>
            <p style={{ color: "var(--text)", fontWeight: 600, margin: "0.25rem 0" }}>วิทยาลัยเทคนิคลำปาง</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>สาขาเทคโลยีคอมพิวเตอร์</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Lampang Technical College</p>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>งานอดิเรก</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {["📸 Photography", "🎮 Gaming", "📚 Content", "☕ Coffee"].map((h) => (
                <span key={h} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "6px", padding: "0.2rem 0.6rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>{h}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths */}
      <h2 style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>จุดแข็ง</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1rem", marginBottom: "3rem" }}>
        {strengths.map((s) => (
          <div key={s} className="glow-box hover-glow" style={{ background: "var(--surface)", borderRadius: "12px", padding: "1rem 1.25rem", textAlign: "center" }}>
            <span style={{ color: "var(--text)", fontSize: "0.9rem", fontWeight: 500 }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <h2 style={{ fontSize: "1.4rem", marginBottom: "2rem" }}>เส้นทางชีวิต</h2>
      <div style={{ position: "relative", paddingLeft: "2rem" }}>
        <div style={{ position: "absolute", left: "7px", top: 0, bottom: 0, width: "2px", background: "linear-gradient(to bottom, var(--accent), var(--accent2))" }} />
        {timelineItems.map((item, i) => (
          <div key={i} style={{ position: "relative", marginBottom: "2rem" }}>
            <div style={{ position: "absolute", left: "-1.85rem", top: "4px", width: "14px", height: "14px", borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 10px rgba(108,99,255,0.6)" }} />
            <p style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", fontSize: "0.8rem", marginBottom: "0.25rem" }}>{item.year}</p>
            <h3 style={{ fontSize: "1rem", color: "var(--text)", marginBottom: "0.25rem" }}>{item.label}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
