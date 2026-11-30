# Portfolio: Next.js + shadcn/ui + Tailwind + Motion

All content is in `lib/content.ts` (name, bio, skills, projects, contact). Items marked TODO are placeholders.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out  (deploy to Cloudflare Pages / Netlify / Vercel / GitHub Pages)
```

## Features
- Light / Dark / System theme (next-themes). Defaults to System. The switcher is in the footer.
- Command palette (Ctrl/Cmd + K), lazy-loaded on first open.
- Animated skills tabs, project filter with layout animation, project detail dialog, hover spotlight on cards.
- Count-up stats, scroll reveal (Motion, LazyMotion), copy-email toast (sonner).
- Zero-JS scroll progress bar (CSS scroll-driven animation).

## Speed
Static export, system fonts, no images required, LazyMotion (small animation bundle), command palette and dialog code loaded on demand, `content-visibility`/`prefers-reduced-motion` respected.

## Search and AI discovery
The site URL and portfolio facts are maintained in `lib/content.ts`. The build emits a canonical URL, Open Graph and Twitter metadata, Person and project structured data, `robots.txt`, and `sitemap.xml`. Keep the public profile links, project descriptions, and `site.url` accurate; update the sitemap if additional public pages are added.

## shadcn
Components in `components/ui` follow shadcn/ui's code (new-york style). `components.json` is included, so `npx shadcn@latest add <component>` works on your machine.
