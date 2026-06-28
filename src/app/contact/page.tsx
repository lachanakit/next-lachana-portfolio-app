"use client";
import { useState } from "react";
import { personalInfo } from "@/data/portfolio";

export default function ContactPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const contactItems = [
    { label: "GitHub", value: personalInfo.github, icon: "🐙", copyable: false, href: personalInfo.github },
    { label: "Email", value: personalInfo.email, icon: "✉️", copyable: true },
    { label: "Phone", value: personalInfo.phone, icon: "📱", copyable: true },
  ];

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "4rem 2rem" }}>
      <p style={{ color: "var(--accent)", fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", marginBottom: "0.5rem" }}>DM</p>
      <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
        Contact <span className="gradient-text">Me</span>
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "3rem", maxWidth: "480px", lineHeight: 1.7 }}>
        ฉันเปิดรับโอกาสใหม่ๆเสมอ ไม่ว่าจะเป็นงาน event,it support หรือแค่อยากพูดคุยกันเฮฮา — ติดต่อมาได้เลยค่ะ
      </p>

      <div style={{ display: "grid", gap: "1rem", marginBottom: "2.5rem" }}>
        {contactItems.map((item) => (
          <div key={item.label} className="glow-box hover-glow" style={{
            background: "var(--surface)", borderRadius: "16px", padding: "1.5rem 2rem",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontSize: "1.5rem" }}>{item.icon}</span>
              <div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: "0.15rem" }}>{item.label}</p>
                <p style={{ color: "var(--text)", fontWeight: 500 }}>{item.value}</p>
              </div>
            </div>
            {item.copyable ? (
              <button onClick={() => copy(item.value, item.label)} style={{
                background: copied === item.label ? "rgba(67,233,123,0.15)" : "rgba(108,99,255,0.1)",
                border: `1px solid ${copied === item.label ? "rgba(67,233,123,0.3)" : "rgba(108,99,255,0.2)"}`,
                color: copied === item.label ? "#ff0095" : "var(--accent)",
                borderRadius: "8px", padding: "0.4rem 1rem", cursor: "pointer",
                fontSize: "0.8rem", fontWeight: 600, transition: "all 0.2s",
              }}>
                {copied === item.label ? "Copied ✓" : "Copy"}
              </button>
            ) : item.href ? (
              <a href={item.href} target="_blank" rel="noreferrer" style={{
                background: "rgba(108,99,255,0.1)", border: "1px solid rgba(108,99,255,0.2)",
                color: "var(--accent)", borderRadius: "8px", padding: "0.4rem 1rem",
                fontSize: "0.8rem", fontWeight: 600, textDecoration: "none",
              }}>
                Open →
              </a>
            ) : null}
          </div>
        ))}
      </div>

      {/* Download Resume */}
      <div style={{ textAlign: "center" }}>
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, var(--border), transparent)", margin: "0 auto 2rem" }} />
        <p style={{ color: "var(--text-muted)", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
          หรือดาวน์โหลด Resume ได้เลย
        </p>
        <a href={personalInfo.resumeUrl} download style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          padding: "0.9rem 2.5rem", borderRadius: "12px", textDecoration: "none",
          background: "linear-gradient(135deg, #ff0095, #ff0095)",
          color: "#fff", fontWeight: 700, fontSize: "1rem",
          boxShadow: "0 4px 20px rgb(255, 0, 149)",
        }}>
          ⬇ Download Resume
        </a>
      </div>
    </div>
  );
}
