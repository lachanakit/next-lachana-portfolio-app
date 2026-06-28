"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/me/skills", label: "Skills" },
  { href: "/me/projects", label: "Projects" },
  { href: "/me/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(10, 10, 15, 0.85)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(108, 99, 255, 0.1)",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "70px" }}>
        <Link href="/" style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", textDecoration: "none", background: "linear-gradient(135deg, #ff0095, #ff0095)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Portfolio
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "0.25rem" }} className="hidden-mobile">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} style={{
                padding: "0.4rem 0.9rem",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: active ? "#ff0095" : "#888899",
                background: active ? "rgba(108,99,255,0.1)" : "transparent",
                border: active ? "1px solid rgba(108,99,255,0.3)" : "1px solid transparent",
                transition: "all 0.2s",
              }}>
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" style={{
          display: "none", background: "none", border: "none", color: "#e8e8f0", cursor: "pointer", fontSize: "1.5rem",
        }} className="show-mobile">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ padding: "1rem 2rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem", background: "rgba(10,10,15,0.98)" }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} style={{
              padding: "0.6rem 1rem", borderRadius: "8px", textDecoration: "none", fontSize: "0.95rem",
              color: pathname === link.href ? "#ff0095" : "#e8e8f0",
              background: pathname === link.href ? "rgba(108,99,255,0.1)" : "transparent",
            }}>
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
