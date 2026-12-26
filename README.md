# HAWENengineering

Website for hawen-engineering.com. Static Astro site, German at `/`, English at `/en`.

```bash
npm install
npm run dev
npm test
npm run build
```

Texts live in `src/content`, contact data in `src/i18n.ts`.

## Contact form

`/api/contact` hands out an ALTCHA captcha, checks it and sends the message with Resend. Set `RESEND_API_KEY` (from resend.com) on the host, and verify the domain at Resend so it may send as `website@hawen-engineering.com`.

Without the key the form shows the email address instead.

## Hosting

Vercel builds every push to `main`. Cloudflare Pages works too (`functions/`, `wrangler.jsonc`).

## Domain

DNS is at Strato. Change only the `A` record of the bare domain and the `CNAME` of `www` to the values Vercel shows. Never touch the `MX` records, they carry the email.

## Search and AI helpers

- `agents.js` runs after each build. It writes a Markdown copy of every page (`/page.md`) and `/llms.txt`. The intro text of `llms.txt` is in `astro.config.mjs`.
- `vercel.json` sends the Markdown copy to clients that ask for `text/markdown`.
- Titles, descriptions and company facts (JSON-LD) are set in `src/layouts/Base.astro` and `src/schema.ts`.

## Assumptions

- Text in `[[double brackets]]` and case studies with `status: 'draft'` are assumptions. On the preview, a button shows them.
- A production build stops while any `[[ ]]` is left. Draft case studies are left out in production.
- Hariet's open questions are in `docs/fragen-an-hariet.md`.
