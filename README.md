# Aindra Moh — Portfolio

Personal portfolio for Aindra Moh, an independent designer and developer based in Myanmar.

The site is a single-page editorial portfolio built around strong typography, generous whitespace, responsive layouts, and a strictly limited black, white, and red palette.

## Highlights

- Conversion-focused hero section
- Responsive editorial layout for desktop, tablet, and mobile
- Selected work showcase featuring [MOSSQR](https://getmossqr.com)
- Services, capabilities, About, and contact sections
- Contact form with a direct email fallback (no backend required)
- Accessible keyboard focus states
- Reduced-motion support
- Lightweight opacity and transform-based animations
- SEO metadata and social sharing information

## Design direction

The visual system uses only three interface colors:

- Black — `#000000`
- White — `#FFFFFF`
- Red — `#D71920`

The layout follows BAPRC principles:

- **Balance** through structured grid composition
- **Alignment** through consistent page gutters and content widths
- **Proximity** through intentional grouping of related content
- **Repetition** through shared section, metadata, and CTA patterns
- **Contrast** through typography, scale, and restrained red accents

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
│   ├── ErrorBoundary.jsx   Catches render errors and shows a fallback
│   └── SEO.jsx             Document title, meta tags, and canonical URL
├── pages/
│   └── Home.jsx            The full portfolio page and contact form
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

All page content lives in `src/pages/Home.jsx`:

- `PROFILE_PHOTO_URL` — hero portrait path (set to `""` to hide the photo)
- `FORMSPREE_ENDPOINT` — optional Formspree URL for direct form submissions; leave empty to fall back to `mailto:`
- `SERVICES` / `PROJECTS` — services list and selected work entries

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

There is no backend, authentication, cookies, or client-side data storage. The contact form uses a `mailto:` fallback, or Formspree if `FORMSPREE_ENDPOINT` is set (`https://formspree.io` is allow-listed in `connect-src`).

## Contact

- Email: [ainthrmo@gmail.com](mailto:ainthrmo@gmail.com)
- GitHub: [github.com/ainthrmo](https://github.com/ainthrmo)
- LinkedIn: [Aindra Moh](https://www.linkedin.com/in/aindra-moh-741851412/)

## Live site

[portfolio-ainn.vercel.app](https://portfolio-ainn.vercel.app)
