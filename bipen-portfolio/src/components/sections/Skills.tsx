// Skills.tsx
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "96px 24px", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-5xl mx-auto">
        <div style={{ marginBottom: "56px" }}>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--accent)", marginBottom: "12px", display: "block" }}>Skills</span>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 600, letterSpacing: "-0.01em" }}>What I Work With</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} style={{ padding: "28px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--accent)", marginBottom: "16px" }}>{category}</p>
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px" }}>
                {items.map((skill) => (
                  <span key={skill} style={{ fontSize: "0.78rem", padding: "4px 10px", background: "var(--accent-dim, #00D4AA22)", color: "var(--text)", borderRadius: "4px", border: "1px solid var(--border)", fontFamily: "JetBrains Mono, monospace" }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
