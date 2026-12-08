# Jabir Mahmud Kawsar — Graphic Design Portfolio

Portfolio website for Jabir Mahmud Kawsar, an independent graphic designer based in Comilla, Bangladesh. The site presents selected visual work, design skills and services, and contact options in an evergreen, ivory, and warm-gold visual system.

- **Live preview:** https://jma23968-source.github.io/jabir-graphic-design-portfolio/
- **Behance:** [behance.net/jabirmahmudk](https://www.behance.net/jabirmahmudk)
- **Email:** [jabirmahmudk@gmail.com](mailto:jabirmahmudk@gmail.com)

## Site sections

- Intro and designer profile, including the stated two years of learning and personal practice.
- Skills, selected projects, services, and creative process.
- Responsive contact section with email, WhatsApp, Behance, and a contact form.
- Custom not-found page and reduced-motion support.

## Run locally

Requires Node.js 18 or newer.

```bash
npm ci
npm run dev
```

Vite serves the site at `http://localhost:3000/`.

## Build

```bash
npm run build
npm run preview
```

## Deployment

Pushing to `main` runs the GitHub Pages workflow in `.github/workflows/deploy.yml`. It builds the site and deploys the `dist/` directory. The Vite base path is relative so assets work on the repository's Pages URL.

## License

The source code is provided under the MIT License. Portfolio artwork, photographs, and logos remain the intellectual property of Jabir Mahmud Kawsar.
