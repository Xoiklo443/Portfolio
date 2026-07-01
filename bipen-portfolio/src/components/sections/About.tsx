export default function About() {
  return (
    <section id="about" style={{ padding: "96px 24px", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-5xl mx-auto">
        <div style={{ marginBottom: "56px" }}>
          <span style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "var(--accent)",
            marginBottom: "12px",
            display: "block",
          }}>About</span>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 600, letterSpacing: "-0.01em" }}>
            Background &amp; Direction
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "64px" }} className="block md:grid">
          <div>
            {[
              <>I&apos;m currently in my second year of a <strong style={{color:"var(--text)",fontWeight:500}}>Bachelor&apos;s in Information Technology</strong> at Model Institute of Technology, Kathmandu. Before IT, I spent two years studying biology at Global School of Science — a detour that taught me I genuinely wanted to understand systems, not just memorize them.</>,
              <>My interest in cybersecurity grew from curiosity about how networks actually work and what can go wrong inside them. That led me to <strong style={{color:"var(--text)",fontWeight:500}}>Linux</strong>, then to writing about it on Medium, then to a two-month internship at <strong style={{color:"var(--text)",fontWeight:500}}>SecurityPal</strong> where I got my first real exposure to Governance, Risk, and Compliance work — security questionnaires, vendor assessments, and compliance workflows.</>,
              <>Right now I&apos;m working through <strong style={{color:"var(--text)",fontWeight:500}}>Linux server administration hands-on</strong> — setting up DNS servers, configuring Nginx, and writing down everything I learn. I believe the best way to show what you know is to document the process publicly, which is why I write on Medium.</>,
              <>Long term, I want to build a career in GRC or security operations, where the work is about understanding risk and helping organizations make better security decisions — not just running scans.</>,
            ].map((para, i) => (
              <p key={i} style={{ color: "var(--muted)", marginBottom: "20px", fontSize: "1rem", lineHeight: 1.8 }}>
                {para}
              </p>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { label: "Location", value: "Chabahil, Kathmandu\nNepal" },
              { label: "Currently Studying", value: "B.IT · Model Institute of Technology\nGPA 3.50 · 2024–Present" },
              { label: "Focus Areas", value: "Governance, Risk & Compliance\nLinux & Server Administration\nSecurity Fundamentals" },
            ].map((block) => (
              <div key={block.label} style={{
                padding: "20px",
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}>
                <p style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "0.68rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase" as const,
                  color: "var(--muted)",
                  marginBottom: "10px",
                }}>{block.label}</p>
                <p style={{ fontSize: "0.9rem", color: "var(--text)", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                  {block.value}
                </p>
              </div>
            ))}
            <div style={{
              padding: "20px",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
            }}>
              <p style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase" as const,
                color: "var(--muted)",
                marginBottom: "10px",
              }}>Contact</p>
              <a href="mailto:khanalbipen2005@gmail.com" style={{ fontSize: "0.85rem", color: "var(--accent)", wordBreak: "break-all" as const }}>
                khanalbipen2005@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
