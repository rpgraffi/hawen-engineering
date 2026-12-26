import test from 'node:test';
import assert from 'node:assert/strict';
import { toMarkdown } from '../agents.js';

test('a page becomes clean markdown', () => {
  const md = toMarkdown(`<title>T</title><link rel="canonical" href="https://a.b/c"><main>
    <h1><span>Hello</span> <span>you</span></h1><p>One &amp; <strong>two</strong></p>
    <ul><li>First</li><li>Second</li><li>Third</li></ul><a href="/x"><span>Go</span></a>
    <form><input>secret</form><div class="done" hidden><div>Sent</div>Bye</div><img src="/i.jpg" alt="Pic"><img src="/j.jpg" alt=""></main>`);
  assert.equal(md, '# Hello you\n\nOne & **two**\n\n- First\n- Second\n- Third\n\n[Go](https://a.b/x) ![Pic](https://a.b/i.jpg)\n\nSource: https://a.b/c\n');
});
