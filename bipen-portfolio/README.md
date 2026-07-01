# Bipen Khanal — Portfolio

Premium cybersecurity-focused portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

---

## Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Production build
npm run start        # Serve production build
```

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout + SEO metadata
│   ├── page.tsx         # Main page (composes all sections)
│   └── globals.css      # Design tokens + global styles
├── components/
│   ├── layout/
│   │   ├── Nav.tsx      # Sticky navigation
│   │   └── Footer.tsx   # Footer
│   └── sections/
│       ├── Hero.tsx     # Landing with name + CTA buttons
│       ├── About.tsx    # Biography + sidebar info
│       ├── Skills.tsx   # Skills grid by category
│       ├── Writing.tsx  # Medium articles
│       ├── Timeline.tsx # Experience + education + certs
│       └── Contact.tsx  # Contact form + links
└── data/
    └── portfolio.ts     # ALL content lives here — edit this file
```

---

## Adding Your Photo

1. Add your photo as `/public/photo.jpg`
2. In `Hero.tsx`, replace the initials placeholder with:
   ```tsx
   import Image from "next/image";
   <Image src="/photo.jpg" alt="Bipen Khanal" width={200} height={200}
     style={{ borderRadius: "12px", border: "1px solid var(--border)" }} />
   ```

---

## Updating Content

All content is in `src/data/portfolio.ts`. Edit that file to:
- Update your bio, skills, certifications, articles
- Add new Medium articles
- Add GitHub repositories as projects

---

## Deploy to Vercel (Recommended)

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main

# 2. Go to vercel.com → Import Project → Select your repo
# 3. Framework: Next.js (auto-detected)
# 4. Deploy — live in ~60 seconds
```

Then set your custom domain in Vercel's dashboard.

---

## SEO Checklist

- [x] `<title>` and `<meta description>` in `layout.tsx`
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] `robots.txt` → `/public/robots.txt`
- [x] `sitemap.xml` → `/public/sitemap.xml` (update URL)
- [ ] Add Google Search Console verification tag to `layout.tsx` metadata

---

## Design Tokens

All colors in `globals.css` CSS variables. To change the accent color from teal to something else, change `--accent` in one place.

---

## License

Personal portfolio — not for redistribution.
