TODO

Sitemap
SEO
Documentation
Github description

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/[lang]/page.tsx`. The page auto-updates as you edit the file.

## Languages and deployment

The public URLs start with `/pl`, `/en` or `/de`. The language switcher remembers a manual choice in `notbyte_locale` for 180 days. A link with an explicit language always opens in that language. Use `localize(lang, path)` from `src/lib/i18n.ts` for internal links and add translated slugs there.

For URLs without a language, the server first checks the saved choice, then the visitor's country. Poland gets Polish. Germany, Austria, Switzerland and Liechtenstein get German. All other visitors, including requests without country data and local development, get English.

Forward a two-letter country code from the CDN or reverse proxy. The server checks `CF-IPCountry`, `X-Vercel-IP-Country`, `CloudFront-Viewer-Country` and `X-Country-Code` in order. To read only a specific header, set the runtime environment variable `NOTBYTE_COUNTRY_HEADER` to its name. Configure the proxy to overwrite or strip client-supplied country headers and respect the private, uncached redirects. The app does not contact an IP lookup service.

To check the redirect locally, run `curl -I -H "CF-IPCountry: PL" http://localhost:3000/` and look for a 307 response pointing to `/pl`.

nextjs
framer

Landing
Offer
About
Projects
Newsletter
Contact
- form
- socials
Footer
