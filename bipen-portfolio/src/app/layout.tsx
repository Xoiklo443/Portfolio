import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bipen Khanal — Cybersecurity Learner & IT Student",
  description:
    "IT student at Model Institute of Technology, Kathmandu. Building a foundation in cybersecurity, GRC, and Linux. Former Security Analyst Intern at SecurityPal.",
  keywords: [
    "Bipen Khanal",
    "cybersecurity",
    "GRC",
    "IT student",
    "Nepal",
    "Linux",
    "SecurityPal",
    "Kathmandu",
  ],
  authors: [{ name: "Bipen Khanal", url: "https://bipenkhanal.dev" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://bipenkhanal.dev",
    title: "Bipen Khanal — Cybersecurity Learner & IT Student",
    description:
      "IT student focused on GRC, Linux server administration, and security fundamentals. Based in Kathmandu, Nepal.",
    siteName: "Bipen Khanal Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Bipen Khanal",
    description:
      "IT student focused on GRC, Linux, and security fundamentals. Based in Kathmandu, Nepal.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg text-white antialiased">{children}</body>
    </html>
  );
}
