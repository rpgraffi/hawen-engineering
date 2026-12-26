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

`/api/contact` hands out an ALTCHA captcha, checks it and sends the message with Resend. Set these on the host:

| Name | What |
| --- | --- |
| `ALTCHA_HMAC_KEY` | any long random text |
| `RESEND_API_KEY` | key from resend.com |
| `CONTACT_FROM` | sender on a domain verified at Resend |

Without them the form shows the email address instead.

## Hosting

Vercel builds every push to `main`. Cloudflare Pages works too (`functions/`, `wrangler.jsonc`).

## Domain

DNS is at Strato. Change only the `A` record of the bare domain and the `CNAME` of `www` to the values Vercel shows. Never touch the `MX` records, they carry the email.
