export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "40px 24px" }}>
      <div className="max-w-5xl mx-auto" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: "16px" }}>
        <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--muted)" }}>
          © 2026 Bipen Khanal · Kathmandu, Nepal
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          {[
            { href: "https://www.linkedin.com/in/bipen-khanal-661701328/", label: "LinkedIn" },
            { href: "https://medium.com/@woopsiee", label: "Medium" },
            { href: "https://github.com/Xoiklo443", label: "GitHub" },
            { href: "mailto:khanalbipen2005@gmail.com", label: "Email" },
          ].map((link) => (
            <a key={link.label} href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{ fontSize: "0.8rem", color: "var(--muted)", textDecoration: "none" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
