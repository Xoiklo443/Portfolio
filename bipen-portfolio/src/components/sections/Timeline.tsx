import { experience, education, certifications } from "@/data/portfolio";

const SectionLabel = ({ children }: { children: string }) => (
  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--accent)", marginBottom: "12px", display: "block" }}>
    {children}
  </span>
);

export default function Timeline() {
  return (
    <section id="timeline" style={{ padding: "96px 24px", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-5xl mx-auto">
        <div style={{ marginBottom: "56px" }}>
          <SectionLabel>Timeline</SectionLabel>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 600, letterSpacing: "-0.01em" }}>Experience &amp; Education</h2>
        </div>

        {/* Experience */}
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: "20px", top: "8px", bottom: "8px", width: "1px", background: "var(--border)" }} />

          {[...experience, ...education].map((item, i) => {
            const isExp = "company" in item;
            const title = isExp ? (item as typeof experience[0]).company : (item as typeof education[0]).institution;
            const subtitle = isExp ? `${(item as typeof experience[0]).role} · ${(item as typeof experience[0]).type}` : (item as typeof education[0]).degree;
            const period = item.period;
            const highlights = isExp ? (item as typeof experience[0]).highlights : null;
            const gpa = !isExp ? (item as typeof education[0]).gpa : null;
            const note = !isExp ? (item as typeof education[0]).note : null;

            return (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: "24px", marginBottom: "40px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "var(--card)", border: "2px solid var(--border)", marginTop: "8px", position: "relative" as const, zIndex: 1, marginLeft: "14px" }} />
                <div style={{ padding: "24px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", flexWrap: "wrap" as const, marginBottom: "4px" }}>
                    <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text)" }}>{title}</p>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", color: "var(--muted)", padding: "2px 8px", background: "var(--surface)", borderRadius: "3px", border: "1px solid var(--border)", whiteSpace: "nowrap" as const }}>{period}</span>
                  </div>
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", color: "var(--accent)", marginBottom: highlights ? "12px" : "0" }}>{subtitle}</p>
                  {gpa && <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent)", marginTop: "6px" }}>GPA: {gpa}</p>}
                  {note && <p style={{ fontSize: "0.82rem", color: "var(--muted)", fontStyle: "italic", marginTop: "8px" }}>{note}</p>}
                  {highlights && (
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column" as const, gap: "6px" }}>
                      {highlights.map((h, j) => (
                        <li key={j} style={{ fontSize: "0.875rem", color: "var(--muted)", paddingLeft: "16px", position: "relative" as const, lineHeight: 1.6 }}>
                          <span style={{ position: "absolute" as const, left: 0, color: "var(--subtle)", fontFamily: "JetBrains Mono, monospace" }}>—</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div style={{ marginTop: "64px" }}>
          <SectionLabel>Certifications</SectionLabel>
          <h3 style={{ color: "var(--text)", marginBottom: "32px", fontWeight: 600, fontSize: "1.1rem" }}>Completed Courses &amp; Credentials</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
            {certifications.map((cert) => (
              <div key={cert.name} style={{ padding: "18px 20px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text)", lineHeight: 1.4 }}>{cert.name}</p>
                <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", color: "var(--muted)", marginTop: "6px" }}>{cert.issuer}</p>
                <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "var(--accent)", marginTop: "4px" }}>{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
