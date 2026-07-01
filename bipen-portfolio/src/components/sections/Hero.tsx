"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        padding: "80px 24px 0",
      }}
    >
      <div className="max-w-5xl mx-auto w-full" style={{ padding: "80px 0 96px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "64px",
            alignItems: "center",
          }}
          className="flex-col-reverse md:grid"
        >
          {/* Text */}
          <div>
            <p
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "0.8rem",
                color: "var(--muted)",
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                className="pulse-dot"
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  background: "var(--accent)",
                  borderRadius: "50%",
                }}
              />
              IT Student · Kathmandu, Nepal
            </p>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                color: "var(--text)",
                marginBottom: "8px",
              }}
            >
              Bipen Khanal
              <span
                className="cursor-blink"
                style={{
                  display: "inline-block",
                  width: "3px",
                  height: "0.85em",
                  background: "var(--accent)",
                  marginLeft: "4px",
                  verticalAlign: "middle",
                }}
                aria-hidden="true"
              />
            </h1>

            <p
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                color: "var(--accent)",
                marginBottom: "28px",
                fontWeight: 400,
              }}
            >
              Cybersecurity Learner &amp; GRC Enthusiast
            </p>

            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--muted)",
                maxWidth: "560px",
                lineHeight: 1.75,
                marginBottom: "40px",
              }}
            >
              Second-year IT student at{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>
                Model Institute of Technology
              </strong>
              , building a foundation in cybersecurity from the ground up.
              Currently focused on{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>
                GRC, Linux server administration
              </strong>
              , and documenting the learning process publicly.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                href="/Bipen_Khanal_CV.pdf"
                download
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  background: "var(--accent)",
                  color: "#0A0A0F",
                  border: "1px solid var(--accent)",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
              >
                Download CV
              </a>

              {[
                { href: "https://www.linkedin.com/in/bipen-khanal-661701328/", label: "LinkedIn" },
                { href: "https://medium.com/@woopsiee", label: "Medium" },
                { href: "https://github.com/Xoiklo443", label: "GitHub" },
                { href: "#contact", label: "Contact" },
              ].map((btn) => (
                <a
                  key={btn.href}
                  href={btn.href}
                  target={btn.href.startsWith("http") ? "_blank" : undefined}
                  rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    background: "transparent",
                    color: "var(--text)",
                    border: "1px solid var(--border)",
                    textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                >
                  {btn.label}
                </a>
              ))}
            </div>
          </div>

          {/* Photo / Initials */}
          <div style={{ flexShrink: 0 }}>
            <div
              style={{
                width: "200px",
                height: "200px",
                borderRadius: "12px",
                background: "var(--card)",
                border: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "8px",
                  background: "var(--accent-dim, #00D4AA22)",
                  border: "1px solid var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "1.4rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                }}
              >
                BK
              </div>
              <span
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "0.7rem",
                  color: "var(--muted)",
                  textAlign: "center",
                  lineHeight: 1.4,
                }}
              >
                Add photo to<br />/public folder
              </span>
            </div>
            {/* To use a real photo: replace the div above with:
                <Image src="/photo.jpg" alt="Bipen Khanal" width={200} height={200}
                  style={{ borderRadius: "12px", border: "1px solid var(--border)" }} /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
