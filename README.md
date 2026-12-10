# Inforisen — SMM Panel Landing Page

A responsive landing page for **Inforisen**, an SMM (social media marketing) panel, built from the Figma design provided for the Inforisen frontend intern task.

**Live demo:** _coming soon_

![Tech](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Tech](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Tech](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-0-success)

---

## Highlights

- **Close to the design.** Spacing, typography, colours and layout follow the Figma frame (1920px wide, 1400px content area, orange `#f26b2a` accent).
- **Fully responsive.** Tested at 320, 375, 430, 768, 1024, 1280, 1440 and 1920px wide.
- **Dark and light themes.** Dark is the default, as in the design. The visitor's choice is saved, and it's applied before the first paint, so there's no flash of the wrong theme.
- **Animations and interactions.** Smooth motion that respects the visitor's reduced-motion setting.
- **No build step and no dependencies.** Plain HTML, CSS and JavaScript. Open `index.html` and it works.

## Sections

1. Header: sticky glass bar that hides on scroll-down, mobile menu, active-section highlighting
2. Hero with a rotating dotted globe (canvas) and mouse parallax
3. Growth stats with animated counters
4. SMM services: 13 platform tabs with animated content swap
5. "How it works": five steps
6. Payment methods: logos orbiting in 3D
7. Key features carousel
8. The story behind Inforisen
9. Advantages: nine cards with a glow that follows the cursor
10. Who can benefit (accordion)
11. Affiliate and child panel
12. Why users choose us (Google, Trustpilot, Facebook)
13. Testimonials: auto-scrolling slider with a progress bar
14. Best SMM panel by country: timeline that fills as you scroll
15. FAQ (accordion)
16. Blog posts
17. Payment gateways (PayStation and EPS)
18. Footer

## Animations and interactions

| Feature | How it works |
|---|---|
| Scroll reveal | `IntersectionObserver` adds `.is-in`; delays are staggered with a `--d` custom property |
| Number counters | eased `requestAnimationFrame` count-up, with South Asian digit grouping (`13,90,199`) |
| Dotted globe | canvas sphere with a land mask; pauses when off screen |
| Payment orbit | logos move around an ellipse with depth scaling and sorting |
| Testimonials | seamless infinite loop; pauses on hover or focus and when off screen |
| Service tabs | WAI-ARIA tabs with arrow-key, Home and End navigation |
| Accordions | smooth height animation via `grid-template-rows: 0fr → 1fr` |
| Carousel | scroll-snap track with arrows and dots |
| Micro-interactions | button shine sweep, card lift, cursor glow, star pop, glowing footer wordmark |

## Accessibility

- Semantic landmarks, a skip link, `aria-expanded` on accordions and `aria-selected` on tabs
- Visible keyboard focus styles; Escape closes the mobile menu
- Text contrast checked against WCAG AA in both themes
- All motion is turned off for visitors whose system asks for reduced motion

## Project structure

```
├── index.html          # page markup + inline SVG icon sprite
├── css/
│   └── style.css       # tokens → base → components → sections → animations → light theme → responsive
├── js/
│   └── main.js         # one IIFE; each feature is a small init* function
├── assets/images/      # WebP images exported from the design (~1.3 MB in total)
└── vercel.json         # static hosting config (cache headers)
```

### Styling approach

Colours are **theme tokens** (CSS custom properties) such as `--text`, `--text-2`, `--accent-text`, `--card` and `--line`. Components only use tokens, so the light theme is mostly a block of token overrides rather than per-component patches. The footer, FAQ and "Why choose us" sections stay dark in light mode as deliberate contrast bands.

Breakpoints: `1200px` (laptop), `991px` (tablet: mobile menu, stacked layouts) and `640px` (phone).

## Run locally

Open `index.html` in a browser. Or serve the folder:

```bash
python -m http.server 5173
# then open http://localhost:5173
```

## Testing

I checked the page with an automated script that drives headless Microsoft Edge in **both themes at 8 viewport sizes**. For each one it checks for:

- horizontal overflow and text spilling out of its box
- broken images and missing `alt` text
- WCAG text contrast
- tap-target size on touch screens
- scroll reveals that never trigger, and console errors

It also saves a full-page screenshot for review. I tested the interactive parts (tabs, keyboard navigation, accordions, carousel, theme toggle, mobile menu) in the browser.

## Notes and decisions

- **Fonts:** Fredoka (hero), Space Mono (headings and badges) and Inter (body text), loaded from Google Fonts and matched to the design by eye.
- The design repeats the *Key Features* section; it appears once here.
- Some accordion items have no answer text in the design, so they contain short placeholder answers.
- The light theme is an addition of my own; the Figma file only has the dark design.

## Deployment

This is a static site deployed on [Vercel](https://vercel.com) with no build step. The CSS and JS links include a version query (`?v=5`) so browsers fetch fresh files after each update.

---

Built by [FireBallzZz](https://github.com/FireBallzZz) for the Inforisen frontend internship task.
