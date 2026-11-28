# BigAI Website Rebuild: Plan & TODO

Client: **BigAI Pvt. Ltd.** (Big AI System Pvt. Ltd.), Kupondole, Lalitpur, Nepal, a BIG GROUP company
Current site: https://www.bigaisystem.in/ · Also referenced: https://bigaisystem.com/ (linked from biggroupnepal.com)
Live preview: https://bigai-taupe.vercel.app (Vercel, auto-deploys from `main`, noindex)
Repo: https://github.com/samyaksubedi/BigAI
Last updated: 2026-11-29

---

## 1. Status at a glance

| Area | Status |
|---|---|
| Audit of current site (content, SEO, design) | ✅ Done |
| Design direction | ✅ **Direction A (Editorial)** chosen |
| Home page preview | ✅ Done |
| About & Leadership page preview | ✅ Done (placeholder people) |
| Booking (Cal.com, built into page) | ✅ Working on demo event; needs BigAI's Cal.com links |
| Favicon + app icons | ✅ Done (interim mark, see logo TODO) |
| Link previews (OG images) | ✅ Done for Home + About + Mobile preview (pointing at Vercel URL) |
| Mobile responsive | ✅ Checked at 360 / 390 / 430 px |
| Production build (Astro) | ⏳ Not started, waiting on client inputs below |

---

## 2. TODO: needed from BigAI (client side)

### 🔴 Blocking launch
- [ ] **Official domain decision**: `bigaisystem.in` or `bigaisystem.com`? All canonical URLs, OG image URLs, sitemap and schema use one domain. Currently set to `https://www.bigaisystem.in`. BIG GROUP's site links to `.com`.
- [ ] **Logo files**: vector **SVG** (preferred) or high-res **PNG with transparent background**, in:
  - full logo (mark + wordmark), light and dark versions
  - mark only (square, for favicon / social avatar)
  - brand colour codes if they have official ones (we're using orange `#E2531E` / blue `#1F6FD1` / ink `#121A24`, taken from the current logo)
- [ ] **Cal.com account** with two event types, then send us the links:
  - Discovery call (30 min, Google Meet), e.g. `bigai/discovery-call`
  - Product demo (30 min), e.g. `bigai/product-demo`
  - Connect the team's Google Calendar so availability is real
- [ ] **Leadership details** for the About page (per person):
  - Full name, exact job title
  - Professional photo: **square, min 800×800 px**, plain or neutral background, consistent lighting across the team if possible
  - 1–2 line bio
  - LinkedIn URL
- [ ] **Chairperson**: name, portrait (**portrait 4:5, min 900×1125 px**), and approval of the drafted message (or their own text). Confirm whether BigAI's chairperson is the same as BIG GROUP's Group Chairman (Birendra Bahadur Neopane).
- [ ] **Contact details**: public business email, phone / WhatsApp number, exact office address (building/floor) for the footer, Google Business Profile and schema.
- [ ] **Privacy policy**: confirm the current one can be reused (booking collects name + email via Cal.com).

### 🟡 Needed for quality (not blocking)
- [ ] **Approval to show BIG GROUP figures**: 1985 founding, 30 group companies, 450 MW hydropower, 41 years (taken from biggroupnepal.com).
- [ ] **Product screenshots**: Pteho and Videoho dashboard/app screens (PNG, ≥1600 px wide) to replace text-only product cards.
- [ ] **Product logos** in SVG/transparent PNG (current Videoho logo has white text, only works on dark backgrounds).
- [ ] **Proof / numbers** we can publish: institutes using Videoho, Pteho learners, hours of video delivered, client projects. Only real, approved figures.
- [ ] **1–2 short case studies** (problem → what we built → result), even anonymised.
- [ ] **Client / partner logos** with permission to display.
- [ ] **Missing blog URL**: "Using AI feedback to build a smarter PTE study routine" (card currently links to `#`).
- [ ] **Social links**: LinkedIn (have), Facebook, Instagram, YouTube if active.
- [ ] **Careers**: open roles, or confirm "introduce yourself" via LinkedIn is fine.
- [ ] **Founding year / company milestones** for an optional "Our story" timeline.

### 🟢 Access needed at launch
- [ ] DNS / domain registrar access (or someone who can add records)
- [ ] Google Search Console (verify domain, submit sitemap)
- [ ] Google Business Profile for Kupondole office
- [ ] Analytics choice: Plausible / Umami (privacy-friendly) or GA4

---

## 3. TODO: our side (build)

### Phase 1: Production build
- [ ] Set up **Astro** project (static output, zero JS by default) + plain CSS from `previews/assets/site.css`
- [ ] Split into components: Header, Footer, Booker, ProductCard, PersonCard, FAQ
- [ ] Pages: `/`, `/about`, `/solutions`, `/products`, `/products/videoho`, `/products/pteho`, `/insights` (blog), `/contact` (booking), `/privacy`
- [ ] Blog as Markdown content collection; migrate the 3 existing posts **with the same URLs** or 301 redirects
- [ ] Self-host fonts (Newsreader, Geist, Geist Mono, Noto Serif Devanagari) for speed and privacy
- [ ] Image pipeline: AVIF/WebP, responsive `srcset`, lazy loading, fixed dimensions (no layout shift)
- [ ] Replace placeholder leadership + chairperson content; add `Person` schema per leader
- [ ] Swap `BOOKING` links in `site.js` for real Cal.com events
- [ ] Booking analytics: track `bookingSuccessful` event from Cal.com
- [ ] Generate OG images per page at build time (template: `previews/_build/og.html`)
- [ ] Final logo → regenerate favicon set (`favicon.ico`, SVG, 180/192/512 PNG, maskable)

### Phase 2: SEO
- [ ] One canonical domain + 301 redirects (`.in` ↔ `.com`, `http` → `https`, non-www → www)
- [ ] Redirect map from old URLs (`/solutions.html`, `/products.html`, `/about.html`, `/contact.html`, `/blog/*.html`) to new clean URLs
- [ ] `sitemap.xml` (auto), `robots.txt`
- [ ] Schema: Organization (+ parentOrganization BIG GROUP), WebSite, LocalBusiness, BreadcrumbList, FAQPage, SoftwareApplication (Pteho, Videoho), Article (blog), Person (leaders)
- [ ] Unique title + meta description per page; target keywords:
  - "AI company in Nepal", "enterprise AI Nepal", "AI agents Nepal"
  - "secure video LMS Nepal", "video platform for coaching institutes"
  - "PTE preparation Nepal" (supports pteho.com)
- [ ] Optional: Nepali-language landing page (`/ne/`) with `hreflang`
- [ ] Lighthouse targets: Performance ≥ 95, Accessibility 100, SEO 100, CLS < 0.05

### Phase 3: Launch & after
- [ ] Deploy to Cloudflare Pages or Vercel (free tier is enough)
- [ ] Switch `canonical`, `og:url`, `og:image`, `twitter:image` from `bigai-taupe.vercel.app` to the final domain (currently set to the Vercel preview so shared links show cards)
- [ ] Test link previews: LinkedIn Post Inspector, Facebook Sharing Debugger, WhatsApp
- [ ] Submit sitemap in Search Console; request indexing of key pages
- [ ] Remove the "Preview · placeholders" notice on About
- [ ] Remove the leftover text on the current contact page ("independent redesign prototype…")
- [ ] Handover: short doc on editing content, adding blog posts, changing Cal.com links

---

## 4. Decisions made

| Decision | Choice | Why |
|---|---|---|
| Design | Direction A: light editorial (Newsreader serif + Geist) | Credible, not template-looking; differentiates from typical dark "AI glow" sites |
| Stack | Astro + plain CSS, static hosting | Best SEO and speed, no runtime cost, easy blog |
| Booking | Cal.com, **embedded in page** (no popup) | Free, Google Meet + calendar sync, notes passed through |
| Copy rules | No em dashes; no invented stats; roadmap clearly labelled | Client's honesty tone; avoid "AI-written" feel |
| Vision | Own section after hero + Now / Next / Horizon timeline | Client wanted the vision to be clear |

---

## 5. Files in this folder

```
landing Page/
├── PLAN.md                          ← this file
└── previews/
    ├── index.html                   ← Home (chosen direction)
    ├── about.html                   ← About & Leadership
    ├── direction-b-systems.html     ← Alternative dark direction (not chosen)
    ├── mobile.html                  ← Phone-frame preview (Home + About)
    ├── favicon.ico, site.webmanifest
    ├── assets/
    │   ├── site.css, site.js        ← shared styles + booking config (BOOKING at top of site.js)
    │   ├── og-home.png, og-about.png← link-preview images (1200×630)
    │   ├── icons/                   ← favicon.svg, 16/32/48/192/512 PNG, apple-touch, maskable
    │   └── bigai-logo.webp, pteho-logo.webp, videoho-logo.webp (from current site)
    └── _build/                      ← templates used to generate icons + OG images
```

Local preview: `cd previews && python -m http.server 5500` → http://127.0.0.1:5500/
