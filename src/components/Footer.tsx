import Link from "next/link";
import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--surface)",
      borderTop: "1px solid var(--border)",
      padding: "2rem",
      textAlign: "center",
      marginTop: "auto",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          © {new Date().getFullYear()} {personalInfo.name} · Built with{" "}
          <span style={{ color: "var(--accent)" }}>Next.js</span> · Deployed on{" "}
          <span style={{ color: "var(--accent2)" }}>Vercel</span>
        </p>
        <div style={{ marginTop: "0.75rem", display: "flex", justifyContent: "center", gap: "1.5rem" }}>
          <Link href="/contact" style={{ color: "var(--text-muted)", fontSize: "0.8rem", textDecoration: "none" }}>Contact</Link>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" style={{ color: "var(--text-muted)", fontSize: "0.8rem", textDecoration: "none" }}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
