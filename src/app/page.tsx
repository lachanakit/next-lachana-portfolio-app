import Link from "next/link";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
      {/* Background orbs */}
      <div style={{
        position: "absolute", top: "10%", left: "5%", width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "5%", width: "350px", height: "350px",
        background: "radial-gradient(circle, rgba(255,101,132,0.08) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "4rem 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
        {/* Text */}
        <div className="animate-slide-up">
          <p style={{ fontSize: "2rem", fontFamily: "JetBrains Mono, monospace", color: "var(--accent)", marginBottom: "1rem", letterSpacing: "0.1em" }}>
            Hey, guys! 
          </p>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1.1, marginBottom: "1rem" }}>
            <span style={{ display: "block", color: "var(--text-muted)", fontSize: "clamp(1.1rem, 2vw, 1.4rem)", fontWeight: 400, fontFamily: "Space Grotesk, sans-serif", marginBottom: "0.5rem" }}>
              I&apos;m
            </span>
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>
          <h2 style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", color: "var(--text-muted)", fontWeight: 400, marginBottom: "1.5rem" }}>
            {personalInfo.position}
          </h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8, maxWidth: "480px", marginBottom: "2.5rem", fontSize: "1.05rem" }}>
            {personalInfo.bio}
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/me/projects" style={{
              padding: "0.8rem 2rem", borderRadius: "10px", textDecoration: "none", fontWeight: 600,
              background: "linear-gradient(135deg, #ff0095, #000000)",
              color: "#fff", fontSize: "0.95rem",
              boxShadow: "0 4px 20px rgb(255, 0, 149)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}>
              View Projects
            </Link>
            <Link href="/contact" style={{
              padding: "0.8rem 2rem", borderRadius: "10px", textDecoration: "none", fontWeight: 600,
              border: "1px solid rgb(255, 0, 149)", color: "#ff0095",
              background: "rgba(108,99,255,0.05)", fontSize: "0.95rem",
              transition: "all 0.2s",
            }}>
              Contact Me
            </Link>
            <Link href="/about" style={{
              padding: "0.8rem 2rem", borderRadius: "10px", textDecoration: "none", fontWeight: 600,
              border: "1px solid rgba(255,255,255,0.1)", color: "var(--text-muted)",
              background: "transparent", fontSize: "0.95rem",
            }}>
              About Me
            </Link>
          </div>
        </div>

        {/* Profile image */}
        <div style={{ display: "flex", justifyContent: "center" }} className="animate-float">
          <div style={{
            width: "320px", height: "320px", borderRadius: "50%", position: "relative",
            background: "linear-gradient(135deg, rgba(108,99,255,0.3), rgba(255,101,132,0.2))",
            padding: "4px",
            boxShadow: "0 0 60px rgba(108,99,255,0.2), 0 0 120px rgba(108,99,255,0.05)",
          }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "var(--surface2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                width={320}
                height={320}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
                // placeholder
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns"] { grid-template-columns: 1fr !important; }
          div[style*="animate-float"] { display: none; }
        }
      `}</style>
    </div>
  );
}
