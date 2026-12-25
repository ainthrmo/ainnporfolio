# Aindra Moh — Portfolio

Personal portfolio for Aindra Moh, a Product Builder based in Myanmar.

The site is a single-page editorial portfolio built around clear typography, generous whitespace, and a strictly limited black, white, and red palette.

## Highlights

- Product Builder positioning: product thinking, UX/UI design, and frontend development
- Selected work case study for [MOSS MENU](https://getmossqr.com), a digital menu product for restaurants
- Honest, non-inflated presentation: no fabricated metrics, testimonials, or clients
- What I Do, About, Process (Understand → Define → Design → Build), and Contact sections
- Contact form with a direct email fallback (no backend required)
- Semantic landmarks, skip link, and accessible keyboard focus states
- Reduced-motion support and lightweight reveal animations
- SEO metadata, Open Graph tags, and JSON-LD structured data

## Design direction

The interface uses only three colors:

- Black — `#000000`
- White — `#FFFFFF`
- Red — `#D71920` (accents, active states, and emphasis only)

The layout follows editorial principles: a consistent 12-column grid, restrained type scale, long-form reading measures, and quiet interactions over decorative animation.

## Tech stack

- React
- Vite
- JavaScript
- CSS
- Archivo and Archivo Narrow

## Project structure

```text
src/
├── components/
│   ├── About.jsx           About section with a small portrait
│   ├── Contact.jsx         Contact details and form
│   ├── ErrorBoundary.jsx    Catches render errors and shows a fallback
│   ├── Footer.jsx          Site footer
│   ├── Header.jsx          Sticky header, navigation, and skip link
│   ├── Hero.jsx            Name, title, positioning statement, CTAs
│   ├── Process.jsx         Understand → Define → Design → Build
│   ├── SEO.jsx             Document title, meta tags, and canonical URL
│   ├── SelectedWork.jsx    Project case studies and volunteering note
│   └── WhatIDo.jsx         Focus areas
├── data/
│   └── portfolio.js        All page content and contact links
├── pages/
│   └── Home.jsx            Page composition and scroll behavior
├── App.jsx                 Application entry component
├── main.jsx                React entry point
└── index.css               Global design system and responsive styles
public/
├── favicon.svg
├── og-image.png
├── robots.txt
├── sitemap.xml
└── images/
    └── profile.jpg
```

## Content updates

All page content lives in `src/data/portfolio.js`:

- `PROFILE` — name, title, statement, photo path, volunteering placeholder (`"----"`), and optional Formspree endpoint
- `NAV_ITEMS` — section navigation
- `FEATURED_PROJECTS` — selected work entries (overview, problem, decisions, status)
- `FOCUS_AREAS` / `PROCESS_STEPS` — What I Do and Process copy
- `CONTACT_LINKS` — email, messaging, and social links

Site-wide SEO defaults live in `index.html` and `src/components/SEO.jsx`.

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Lint the project:

```bash
npm run lint
```

## Security

Production security headers are defined in `vercel.json` (CSP, HSTS, clickjacking and MIME-sniffing protections, referrer and permissions policies).

The CSP allows one inline script: the JSON-LD block in `index.html`, identified by a SHA-256 hash. If you edit that block, recompute the hash and update `vercel.json`:

```bash
npm run csp:hash
```

There is no backend, authentication, cookies, or client-side data storage. The contact form uses a `mailto:` fallback, or Formspree if `PROFILE.formspreeEndpoint` is set (`https://formspree.io` is allow-listed in `connect-src`).

## Contact

- Email: [ainthrmo@gmail.com](mailto:ainthrmo@gmail.com)
- GitHub: [github.com/ainthrmo](https://github.com/ainthrmo)
- LinkedIn: [Aindra Moh](https://www.linkedin.com/in/aindra-moh-741851412/)

## Live site

[portfolio-ainn.vercel.app](https://portfolio-ainn.vercel.app)
