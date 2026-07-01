"use client";
import { useState } from "react";

const contactItems = [
  { label: "Email", value: "khanalbipen2005@gmail.com", href: "mailto:khanalbipen2005@gmail.com" },
  { label: "LinkedIn", value: "Bipen Khanal", href: "https://www.linkedin.com/in/bipen-khanal-661701328/" },
  { label: "Medium", value: "@woopsiee", href: "https://medium.com/@woopsiee" },
  { label: "GitHub", value: "Xoiklo443", href: "https://github.com/Xoiklo443" },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    window.location.href = `mailto:khanalbipen2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" style={{ padding: "96px 24px", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-5xl mx-auto">
        <div style={{ marginBottom: "56px" }}>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "var(--accent)", marginBottom: "12px", display: "block" }}>Contact</span>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 600, letterSpacing: "-0.01em" }}>Get in Touch</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px" }} className="block md:grid">
          <div>
            <p style={{ fontSize: "1rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "32px" }}>
              Open to internship opportunities, collaboration on cybersecurity or GRC-related projects, and conversations with people working in security. The best way to reach me is email.
            </p>

            <div style={{ display: "flex", flexDirection: "column" as const, gap: "16px" }}>
              {contactItems.map((item) => (
                <a key={item.label} href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{ display: "flex", alignItems: "center", gap: "14px", padding: "16px 20px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", textDecoration: "none", transition: "border-color 0.2s, transform 0.2s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLElement).style.transform = "translateX(4px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = ""; }}
                >
                  <div style={{ width: "36px", height: "36px", borderRadius: "6px", background: "var(--accent-dim, #00D4AA22)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "var(--accent)", fontSize: "0.75rem", fontFamily: "JetBrains Mono, monospace" }}>
                      {item.label.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>{item.label}</p>
                    <p style={{ fontSize: "0.875rem", color: "var(--text)", fontWeight: 500 }}>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" as const, gap: "16px" }}>
            {[
              { id: "name", label: "Name", type: "text", placeholder: "Your name" },
              { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              { id: "subject", label: "Subject", type: "text", placeholder: "What&apos;s this about?" },
            ].map((field) => (
              <div key={field.id} style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
                <label htmlFor={field.id} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", textTransform: "uppercase" as const, letterSpacing: "0.08em", color: "var(--muted)" }}>{field.label}</label>
                <input
                  id={field.id} type={field.type} placeholder={field.placeholder} required
                  value={formData[field.id as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                  style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "6px", padding: "12px 16px", fontSize: "0.9rem", color: "var(--text)", outline: "none" }}
                />
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "6px" }}>
              <label htmlFor="message" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem", textTransform: "uppercase" as const, letterSpacing: "0.08em", color: "var(--muted)" }}>Message</label>
              <textarea
                id="message" placeholder="Your message..." required minLength={10}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "6px", padding: "12px 16px", fontSize: "0.9rem", color: "var(--text)", outline: "none", minHeight: "120px", resize: "vertical" as const }}
              />
            </div>
            <button type="submit" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", padding: "10px 20px", borderRadius: "6px", fontSize: "0.85rem", fontWeight: 500, background: "var(--accent)", color: "#0A0A0F", border: "none", cursor: "pointer" }}>
              Send Message
            </button>
            {submitted && (
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent)" }}>
                ✓ Opening your email client...
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
