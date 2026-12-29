import { createChallenge, randomInt, verifySolution } from 'altcha-lib';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';

const FROM = 'Website <website@hawen-engineering.com>';
const TO = 'hariet.wennmacher@hawen-engineering.com';
const LIMITS = { name: 256, email: 256, company: 256, message: 5000 };

const reply = (status, body) => Response.json(body, { status });

const used = new Map();

export async function handleChallenge(env) {
  if (!env.RESEND_API_KEY) return reply(503, { error: 'not configured' });
  const challenge = await createChallenge({
    algorithm: 'PBKDF2/SHA-256',
    cost: 5000,
    counter: randomInt(1000, 3000),
    deriveKey,
    expiresAt: Math.floor(Date.now() / 1000) + 1200,
    hmacSignatureSecret: env.RESEND_API_KEY,
  });
  return Response.json(challenge, { headers: { 'Cache-Control': 'no-store' } });
}

async function solved(payload, env) {
  try {
    const { challenge, solution } = JSON.parse(atob(payload));
    const now = Date.now();
    for (const [key, until] of used) if (until < now) used.delete(key);
    if (used.has(challenge.signature)) return false;
    const { verified } = await verifySolution({ challenge, solution, deriveKey, hmacSignatureSecret: env.RESEND_API_KEY });
    if (verified) used.set(challenge.signature, now + 1200_000);
    return verified;
  } catch {
    return false;
  }
}

export async function handleContact(request, env, send = fetch) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, { error: 'origin' });

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { error: 'form' });
  }
  if (form.get('website')) return reply(200, { ok: true });

  const data = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = String(form.get(field) ?? '').trim();
    if ((!value && field !== 'company') || value.length > max) return reply(400, { error: field });
    data[field] = value;
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)) return reply(400, { error: 'email' });
  if (!env.RESEND_API_KEY) return reply(503, { error: 'not configured' });
  if (!(await solved(form.get('altcha'), env))) return reply(400, { error: 'captcha' });

  const response = await send('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      reply_to: data.email,
      subject: `Website: ${data.name}${data.company && ` (${data.company})`}`.replace(/\s+/g, ' '),
      text: `Name: ${data.name}\nE-Mail: ${data.email}\nFirma: ${data.company || '-'}\n\n${data.message}`,
    }),
  }).catch(() => null);
  return response?.ok ? reply(200, { ok: true }) : reply(502, { error: 'send' });
}
