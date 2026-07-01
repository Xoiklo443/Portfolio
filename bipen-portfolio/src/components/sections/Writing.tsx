import { articles } from "@/data/portfolio";

export default function Writing() {
  return (
    <section id="writing" style={{ padding: "96px 24px", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-5xl mx-auto">
        <div style={{ marginBottom: "56px" }}>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--accent)", marginBottom: "12px", display: "block" }}>Writing</span>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 600, letterSpacing: "-0.01em" }}>Technical Articles on Medium</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {articles.map((article) => (
            <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer"
              style={{ padding: "28px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", display: "flex", flexDirection: "column" as const, gap: "12px", textDecoration: "none", color: "inherit", transition: "border-color 0.2s, transform 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = ""; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", color: "var(--muted)" }}>
                <span>{article.date}</span>
                <span style={{ width: "3px", height: "3px", background: "var(--subtle)", borderRadius: "50%" }} />
                <span>{article.readTime}</span>
              </div>
              <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text)", lineHeight: 1.45 }}>{article.title}</p>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.65, flex: 1 }}>{article.preview}</p>
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.78rem", color: "var(--accent)", display: "flex", alignItems: "center", gap: "6px", marginTop: "auto" }}>
                Read on Medium →
              </span>
            </a>
          ))}
        </div>

        <div style={{ marginTop: "32px" }}>
          <a href="https://medium.com/@woopsiee" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", padding: "10px 20px", borderRadius: "6px", fontSize: "0.85rem", fontWeight: 500, background: "transparent", color: "var(--text)", border: "1px solid var(--border)", textDecoration: "none" }}>
            View all on Medium →
          </a>
        </div>
      </div>
    </section>
  );
}
