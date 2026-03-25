# APEX Training — Elite Personal Trainer Dubai

Premium personal training website for Alex Carter. Built as a production-ready demo for Web Vanguard.

**Live:** https://apex-training.vercel.app

## Features

- ✅ Full Next.js 14 + Tailwind CSS + TypeScript
- ✅ Premium Black + Gold aesthetic (Nike meets luxury)
- ✅ 9 sections: Nav, Hero, Stats, About, Services, Transformations, Locations, Booking, Footer
- ✅ Formspree contact form (endpoint: https://formspree.io/f/xpzgkqvd)
- ✅ WhatsApp floating button (+971 50 000 0000)
- ✅ Google Maps embed (Dubai Marina)
- ✅ Full SEO: meta tags, JSON-LD (LocalBusiness + Person), robots.txt, sitemap
- ✅ OpenGraph + Twitter cards
- ✅ GA4 integration (ready for real ID)
- ✅ Mobile-first responsive design
- ✅ Static export (ultra-fast load times)
- ✅ Framer Motion animations

## Quick Start

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # Production build
npm run start  # Production server
```

## Deployment

Deployed on **Vercel** (production alias: apex-training.vercel.app).

To redeploy:
```bash
vercel --prod
```

## Customization

### Update Contact Info
- **WhatsApp:** Change `+971 50 000 0000` → your number
  - Navbar (Navbar.tsx)
  - Booking form (Booking.tsx)
  - Footer (Footer.tsx)
  - WhatsApp button (WhatsAppButton.tsx)

### Update Formspree Endpoint
- In `Booking.tsx`, change `https://formspree.io/f/xpzgkqvd` to your endpoint

### Update GA4 ID
- In `app/layout.tsx`, replace `G-PLACEHOLDER` with your real GA4 ID

### Update Trainer Photo
- In `About.tsx`, replace the Unsplash URL with your own image
- Ensure image is added to `next.config.mjs` remotePatterns if using a different domain

### Update Content
- Hero headline, services, pricing, testimonials, locations — all in component files
- Tailwind classes control all styling (no separate CSS files needed beyond globals.css)

## Tech Stack

- **Framework:** Next.js 14.2.35
- **Styling:** Tailwind CSS 3.4.1
- **Animation:** Framer Motion 12.38.0
- **Language:** TypeScript 5.x
- **Deployment:** Vercel
- **Forms:** Formspree
- **Images:** Next/Image + Unsplash

## File Structure

```
├── app/
│   ├── components/          # All React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Transformations.tsx
│   │   ├── Locations.tsx
│   │   ├── Booking.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── globals.css          # Tailwind + custom utilities
│   ├── layout.tsx           # Root layout with metadata + GA4
│   ├── page.tsx             # Home page
│   └── sitemap.ts           # Dynamic sitemap
├── public/
│   └── robots.txt           # SEO robots file
├── next.config.mjs          # Image optimization
├── tailwind.config.ts       # Tailwind theme (colors, fonts)
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies

```

## Performance

- **Build:** Static export (all pages prerendered)
- **First Load JS:** 103 kB (optimized + tree-shaken)
- **Lighthouse:** Ready for 95+ on desktop
- **Cache:** Immutable (Vercel Edge cache)

## SEO

- ✅ Meta tags (title, description, keywords)
- ✅ Canonical URL
- ✅ JSON-LD schema (LocalBusiness + Person)
- ✅ OpenGraph preview cards
- ✅ Twitter cards
- ✅ robots.txt (allow all)
- ✅ Dynamic sitemap.xml

## Forms

### Booking Form
- Name, Email, Phone, Goal (dropdown), Location (dropdown)
- Powered by Formspree (zero backend)
- Submissions trigger email to configured recipient
- Mobile-optimized

## Integrations

- **Maps:** Google Maps embed (Dubai Marina centered)
- **Contact:** Formspree + WhatsApp direct link
- **Analytics:** Google Analytics 4 (ready for ID)
- **Images:** Unsplash (optimized via Next/Image)

## Build & Deployment Notes

- Vercel auto-deploys from GitHub (main branch)
- Static export means no server needed (ultra-cheap to run)
- All images optimized by Next/Image
- CSS purged automatically (only ~30KB final CSS)

## License

Built by **Web Vanguard** — https://webvanguard.co

---

**Questions?** Reach out to hello@webvanguard.co or visit https://webvanguard.co
