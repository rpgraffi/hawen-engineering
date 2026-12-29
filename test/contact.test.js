import assert from 'node:assert/strict';
import test from 'node:test';
import { solveChallenge } from 'altcha-lib';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';
import { handleChallenge, handleContact } from '../lib/contact.js';

const env = { RESEND_API_KEY: 'test' };
const valid = { name: 'Ada', email: 'ada@example.com', company: 'ACME', message: 'Hallo' };

async function captcha(vars = env) {
  const challenge = await (await handleChallenge(vars)).json();
  return btoa(JSON.stringify({ challenge, solution: await solveChallenge({ challenge, deriveKey }) }));
}

async function post(fields, { sendOk = true, vars = env, headers = {} } = {}) {
  const sent = [];
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  const request = new Request('https://site.test/api/contact', { method: 'POST', body, headers });
  const response = await handleContact(request, vars, async (_url, init) => {
    sent.push(JSON.parse(init.body));
    return new Response('{}', { status: sendOk ? 200 : 500 });
  });
  return { status: response.status, sent };
}

test('sends a valid message with the visitor as reply address', async () => {
  const { status, sent } = await post({ ...valid, altcha: await captcha() });
  assert.equal(status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].reply_to, valid.email);
});

test('accepts a message without a company', async () => {
  const { status, sent } = await post({ ...valid, company: '', altcha: await captcha() });
  assert.equal(status, 200);
  assert.equal(sent[0].subject, 'Website: Ada');
});

test('rejects missing, too long and malformed fields', async () => {
  for (const bad of [{ name: ' ' }, { message: 'x'.repeat(5001) }, { email: 'a@b' }, { email: 'a@b.de, c@d.de' }]) {
    const { status, sent } = await post({ ...valid, ...bad });
    assert.equal(status, 400);
    assert.equal(sent.length, 0);
  }
});

test('drops spam silently and blocks other sites', async () => {
  assert.deepEqual(await post({ ...valid, website: 'spam' }), { status: 200, sent: [] });
  assert.equal((await post(valid, { headers: { origin: 'https://evil.test' } })).status, 403);
});

test('reports failure when mail is not set up or not accepted', async () => {
  assert.equal((await post(valid, { vars: {} })).status, 503);
  assert.equal((await handleChallenge({})).status, 503);
  assert.equal((await post({ ...valid, altcha: await captcha() }, { sendOk: false })).status, 502);
});

test('needs a real captcha answer and takes each one only once', async () => {
  const altcha = await captcha();
  assert.equal((await post({ ...valid, altcha })).status, 200);
  for (const bad of [altcha, undefined, 'x', await captcha({ RESEND_API_KEY: 'other' })]) {
    const { status, sent } = await post(bad ? { ...valid, altcha: bad } : valid);
    assert.equal(status, 400);
    assert.equal(sent.length, 0);
  }
});
