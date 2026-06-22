# DESPIERTA 2026 — Landing Page Spec

> Single-page event site for a one-night motivational keynote.
> Built for visual impact first, conversion second.

---

## 1. Project Context

**Event name:** DESPIERTA 2026
**Tagline:** "Una noche para recordar quién eres."
**Format:** Live keynote (single night, single stage)
**Date:** Sábado 18 de julio, 2026 — 7:00 PM
**Venue:** Auditorio Nacional, Centro de Convenciones
**Duration:** ~2.5 horas (incluye Q&A)
**Capacity:** 1,200 butacas
**Tickets:** General $35 · VIP $90 · Premium $180
**Speaker (fictional, AI-generated):** Marcus Ariel — conferencista internacional, autor bestseller, 15+ años en escenarios, 40+ países, 1M+ vidas tocadas.

**Mood:** editorial, premium, no SaaS. Reads like a hardcover book cover or a Criterion Collection poster — not a tech startup. The visual should make someone stop scrolling and *feel* something.

---

## 2. Color System (Editorial Verde — same family as the user's portafolio)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#f4f0e6` | cream cálido (paper) — main canvas |
| `--bg-soft` | `#e8e1cf` | cream más profundo — section alternation |
| `--bg-dark` | `#0c1f17` | deep forest — dark sections, hero overlay |
| `--ink` | `#0c1f17` | body text on light |
| `--ink-soft` | `#5a5750` | secondary text on light |
| `--ink-inv` | `#f4f0e6` | text on dark |
| `--accent` | `#1b6e4a` | jewel emerald — primary CTA, links, key highlights |
| `--accent-2` | `#0d4d31` | deep forest — gradient partner, hover states |
| `--accent-3` | `#b8442c` | terracotta — status dot, secondary accent |
| `--accent-4` | `#b08820` | amber gold — premium tier marker, numbers |
| `--shadow-emerald` | `0 25px 50px -12px rgba(27,110,74,0.35)` | glows on emerald elements |
| `--shadow-warm` | `0 25px 50px -12px rgba(184,68,44,0.25)` | warm glows |

**Rule:** no blue, no purple, no blurple. The whole system stays in cream / forest / emerald / terracotta / amber territory.

---

## 3. Typography

**Display (headlines):** Fraunces — variable serif, optical sizing, soft mode
- Hero h1: clamp(5rem, 14vw, 14rem) · weight 400 · -0.04em · italic for the verb
- Section h2: clamp(3rem, 7vw, 6.5rem) · weight 500
- Display numbers (countdown, ticket prices): weight 300, tabular-nums

**Body:** Inter — neutral grotesque
- Lead paragraph: 1.25rem, weight 400, line-height 1.65
- Body: 1rem, weight 400, line-height 1.7
- Eyebrow / micro-copy: 0.75rem, weight 600, letter-spacing 0.18em, uppercase

**Type pairing rule:** Fraunces for emotion, Inter for information. Never mix within the same paragraph.

---

## 4. Layout & Grid

- **Container max-width:** 1400px with 32px gutters (24px on mobile)
- **Vertical rhythm:** 8px baseline, sections separated by 8–12rem desktop / 5rem mobile
- **Hero:** full viewport height, asymmetric split (60/40) with the speaker portrait bleeding off the right edge
- **Section pattern:** alternating cream / cream-soft / dark, with section numbers in editorial display numerals (e.g. "01 — Sobre el speaker")
- **Cards:** no border-radius or max 4px — editorial, not playful
- **Imagery:** full-bleed where possible, with text overlay only on dark hero

---

## 5. Hero Section

**Pattern:** Image-Led (cinematic) with massive type overlay
- **Background:** `stage-moment.png` full-bleed, deep forest overlay at 60% opacity
- **Foreground:** display headline "DESPIERTA" with the verb "DESPIERTA" in italic Fraunces, the year "2026" in a softer weight
- **Eyebrow:** "SÁBADO 18 DE JULIO · 7:00 PM · AUDITORIO NACIONAL"
- **Countdown:** four numbers (days / hours / minutes / seconds) in display serif, ticking live
- **Primary CTA:** "Reservar mi lugar" — solid emerald, expands on hover
- **Secondary CTA:** "Conoce al speaker" — ghost button, scroll to bio
- **Scroll hint:** subtle animated arrow at the bottom

**Why no video hero here:** the still stage image has more emotional impact than a looping video, and the user wants a static deliverable for GitHub (videos bloat the repo).

---

## 6. Section Breakdown

| # | Section | Background | Key content |
|---|---|---|---|
| 01 | Hero | dark + stage image | DESPIERTA 2026, date, countdown, CTAs |
| 02 | Sobre el speaker | cream | portrait + bio + stats (4 numbers) + pull quote |
| 03 | Lo que vas a descubrir | cream-soft | 4 horizontal cards: "El arte de empezar", "El silencio como estrategia", "De sobreviviente a constructor", "La pregunta que cambia todo" |
| 04 | El evento en detalle | dark | venue image + 4 info cells (fecha, hora, lugar, duración) |
| 05 | Tickets | cream | 3 tiers (General / VIP / Premium) with feature lists, gold dot for premium |
| 06 | Cita final + CTA | dark + mic detail image | full-width pull quote + secondary CTA |
| 07 | Footer | cream-soft | sponsors, contact, social, copyright |

---

## 7. Motion

- **Scroll reveal:** opacity 0 → 1 + translateY(40px → 0), 0.8s ease-out, staggered 0.1s per child. Use IntersectionObserver, no library.
- **Hero load:** headline letters fade in with 0.05s stagger on page load
- **Countdown:** numbers tick every second with a subtle flip (CSS transform rotateX)
- **CTA hover:** emerald bg → accent-2 + slight upward translate + emerald shadow grows
- **Nav:** transparent at top, gains cream background with subtle border-bottom on scroll
- **Stat numbers:** count-up from 0 to target value when the section enters the viewport (0.06s per unit)
- **Reduced motion:** all animations respect `prefers-reduced-motion: reduce`

---

## 8. Tech Strategy

- **Stack:** vanilla HTML5 + CSS3 + ES6 JS. No frameworks, no build step.
- **Fonts:** Google Fonts (Fraunces + Inter) preconnected
- **Icons:** inline SVG, 1.5px stroke, currentColor
- **Images:** relative paths, `loading="lazy"` for below-fold, hero image is `fetchpriority="high"`
- **No tracking, no analytics, no external scripts** beyond fonts
- **Deploy-ready:** can be opened from file:// or served by any static host (GitHub Pages, Netlify, Vercel)

---

## 9. Asset Inventory

| File | Source | Size | Purpose |
|---|---|---|---|
| `imgs/stage-moment.png` | AI gen, 16:9, 2K | ~5MB → optimize | Hero background |
| `imgs/speaker-portrait.png` | AI gen, 4:5, 2K | ~6MB → optimize | Speaker bio + ticket page accent |
| `imgs/venue-auditorium.png` | AI gen, 21:9, 2K | ~3MB → optimize | Event detail section |
| `imgs/mic-detail.png` | AI gen, 1:1, 2K | ~3MB → optimize | Quote section accent |

**Optimization:** all PNGs to be converted to WebP at 85% quality, max 2400px on the long edge, before final deploy. Optional step — the raw PNGs are committed to repo for archival.

---

## 10. Conversion Goals

1. Primary: ticket purchase click (CTA appears in hero, mid-page, and footer)
2. Secondary: speaker bio engagement (scroll depth past 50%)
3. Tertiary: share intent (footer social links, no actual share buttons to keep it lean)

---

## 11. Strict Constraints

- ❌ No blue, no purple, no blurple anywhere
- ❌ No stock-photo feel
- ❌ No SaaS template vibe
- ❌ No external dependencies beyond Google Fonts
- ✅ Must work offline after first load (fonts cached)
- ✅ Must look identical on Chrome, Firefox, Safari (last 2 versions)
- ✅ Lighthouse Performance > 90, Accessibility > 95
