# Orlee Laundry — Website

Landing page resmi untuk **Orlee Laundry**, dibangun dengan Next.js 15, Tailwind CSS, Motion.dev, dan Phosphor Icons.

## Tech Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS |
| Animasi | Motion.dev (`motion/react`) |
| Icons | Phosphor Icons (`@phosphor-icons/react`) |
| Font | Plus Jakarta Sans + Inter (Google Fonts) |
| Deploy | Vercel (recommended) |

## Cara Setup

```bash
# 1. Install dependencies
npm install

# 2. Dev server
npm run dev
# → buka http://localhost:3000

# 3. Build production
npm run build
npm start
```

## Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Atau: push ke GitHub → connect ke [vercel.com](https://vercel.com) → auto deploy.

## Struktur Project

```
src/
├── app/
│   ├── layout.tsx        # Root layout + font setup
│   ├── page.tsx          # Main page assembler
│   └── globals.css       # Global styles + custom CSS
├── components/
│   ├── LoadingScreen.tsx  # Cinematic intro loader
│   ├── Navbar.tsx         # Sticky nav + mobile menu
│   ├── Ticker.tsx         # Running text banner
│   ├── Hero.tsx           # Hero section
│   ├── WhyOrlee.tsx       # 3 keunggulan
│   ├── Services.tsx       # 6 layanan
│   ├── Pricing.tsx        # Price list interaktif
│   ├── Locations.tsx      # 2 outlet cards
│   ├── Testimonials.tsx   # Review section
│   ├── CtaBanner.tsx      # CTA bottom
│   └── Footer.tsx         # Footer
└── lib/
    ├── data.ts            # Semua data harga & outlet
    └── useScrollReveal.ts # Scroll animation hook
```

## Update Harga / Konten

Semua data ada di `src/lib/data.ts`:
- `kiloanMetro` — harga kiloan outlet Metro
- `kiloanGading` — harga kiloan outlet Gading Rejo
- `satuanData` — harga satuan (sama untuk kedua outlet)
- `outletData` — info outlet (alamat, WA, IG, jam buka)
- `testimonials` — data testimoni

---

Built with ❤️ for Orlee Laundry — Metro & Gading Rejo, Lampung.
