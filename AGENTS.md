# C-SiS Website Guidelines (AGENTS.md)

These rules apply to every change on the Centre for Science in Society (C-SiS), CUSAT website.

## 1. Hard Rules
- **No booking.** Do not build any "Book Now" button, booking page, date picker, `/select-date` route, payment, or booking form. Leave no disabled button or "coming soon" placeholder for it either. Where a visitor would want to book, show "Contact the centre" with phone and email.
- **Invent nothing.** No made-up statistics, testimonials, names, dates, events, fees, or photos. If something is missing, leave it out and list it in `CONTENT-TODO.md`.
- **Remove all filler text.** Do not include leftover template text (e.g., `"But I must explain to you"`, `info@educal.com`, or global research blurbs).
- **No backend, login, or database.** Static Astro output only (`output: 'static'`). Keep editable data files in `src/content/`, the real C-SiS logo, and verified real photos.

## 2. Design System — Interactive Science Museum

### Target Feeling
A world-class interactive science museum: curious, vivid, tactile, and memorable for children while credible and inspiring for school principals, teachers, and university visitors.

### Colour Palette
Deep space blue alternating with bright sections, paired with consistent subject accents owned by each lab and programme:

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#080C28` | Hero, dark sections, text on light backgrounds |
| `--light` | `#F6F7FF` | Bright / light sections |
| `--electric` | `#5B3FE0` | Primary brand, buttons with white text |
| `--cyan` | `#22D3EE` | Physics (on dark / accents) |
| `--violet` | `#A78BFA` | Maths (on dark / accents) |
| `--green` | `#5EE6A0` | Biology & environment (on dark / accents) |
| `--coral` | `#FF7A70` | Chemistry (on dark / accents) |
| `--sun` | `#FFC53D` | Main call to action (with `--ink` text), Astronomy |

**Darker accessible text versions on light (`--light` / `--white`) backgrounds:**
- Cyan text: `#0E7490` (`--cyan-text`)
- Coral text: `#C2362F` (`--coral-text`)
- Sun text: `#8A5A00` (`--sun-text`)
- Green text: `#12763F` (`--green-text`)
- Violet text: `#5B3FE0` (`--violet-text`)

Glows and gradients built from these colours are encouraged, provided all text remains on calm, high-contrast surfaces meeting WCAG AA contrast. Keep the C-SiS logo unchanged (on a crisp white plate over dark/transparent headers and footers).

### Typography
- Headings: **Bricolage Grotesque** (700 to 800), very large (`clamp(2.75rem, 7vw, 6.5rem)` on hero).
- Body and interface: **Figtree**, `17px` or larger, line height `1.6`.
- Malayalam text: **Anek Malayalam** so scripts match.
- Self-hosted fonts only.

### Motion & Interaction System
- **GSAP + ScrollTrigger**, **Lenis** smooth scroll, **Astro View Transitions**, and **Three.js** (Home hero only, lazy-loaded after text is readable).
- Headlines reveal by line; photos reveal through clip masks; groups stagger in; cards tilt toward the pointer with a following coloured light; primary buttons are slightly magnetic and ripple on press; nav indicator slides between pages; filters rearrange smoothly.
- Vary effects between sections; never hijack scroll speed, hide content if JS fails, or delay a click.
- With `prefers-reduced-motion: reduce`: disable pinning, parallax, particles, and counting; show all content and render a still atom visual in the hero.

### Quality Bar
- Zero horizontal scrolling at `360`, `390`, `768`, `1024`, `1440`, and `1920px`.
- Smooth on mid-range Android phones: ~12,000 hero particles on desktop, ~4,000 on mobile, `devicePixelRatio` capped at 2, pause Three.js when off-screen or hidden.
- Lighthouse mobile targets: Performance `80+`, Accessibility `95+`.
- Full keyboard navigation, visible focus rings, and nothing critical depending on hover.
