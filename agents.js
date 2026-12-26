import { readFile, writeFile } from 'node:fs/promises';

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'", '#34': '"', shy: '' };
const decode = (text) => text.replace(/&(#?\w+);/g, (all, name) => entities[name] ?? all);
const pick = (html, pattern) => decode(html.match(pattern)?.[1] ?? '');

export function readPage(html) {
  return {
    title: pick(html, /<title>(.*?)<\/title>/s),
    description: pick(html, /<meta name="description" content="([^"]*)"/),
    url: pick(html, /<link rel="canonical" href="([^"]*)"/),
  };
}

function dropHidden(html) {
  const open = /<(\w+)\b[^>]*\s(?:hidden(?=[\s>=])|aria-hidden="true"|role="(?:status|alert)")[^>]*>/.exec(html);
  if (!open) return html;
  const tags = new RegExp(`<(/?)${open[1]}\\b[^>]*>`, 'g');
  tags.lastIndex = open.index;
  let depth = 0;
  let end = open.index + open[0].length;
  if (!/^(img|input|br|hr)$/.test(open[1])) for (let tag; (tag = tags.exec(html));) {
    depth += tag[1] ? -1 : 1;
    if (!depth) { end = tags.lastIndex; break; }
  }
  return dropHidden(html.slice(0, open.index) + html.slice(end));
}

export function toMarkdown(html) {
  const { url, title } = readPage(html);
  const link = (href) => new URL(decode(href), url).href;
  const main = (html.match(/<main[^>]*>(.*)<\/main>/s)?.[1] ?? '')
    .replace(/<!--.*?-->/gs, '')
    .replace(/<(script|style|svg|nav|form|dialog|video|canvas|button)\b.*?<\/\1>/gs, '');
  const body = dropHidden(main)
    .replace(/\s+/g, ' ')
    .replace(/<h1\b.*?<\/h1>/g, (h1) => h1.replace(/<br\s*\/?>/g, ''))
    .replace(/<img\b[^>]*>/g, (img) => {
      const alt = img.match(/\salt="([^"]+)"/)?.[1];
      return alt ? `![${alt}](${link(img.match(/\ssrc="([^"]+)"/)[1])})\n` : '';
    })
    .replace(/<\/(span|small)>(?=[^\s<.,])/g, '</$1> ')
    .replace(/([^\s>])<span\b/g, '$1 <span')
    .replace(/<a\b[^>]*?\shref="([^"]+)"[^>]*>(.*?)<\/a>/gs, (all, href, inner) => {
      if (/<(h\d)\b/.test(inner)) return inner.replace(/(<h(\d)\b[^>]*>)(.*?)(<\/h\2>)/, (whole, open, level, text, close) => `${open}[${text}](${link(href)})${close}`);
      if (/!\[|<(p|div)\b/.test(inner)) return inner;
      const text = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return text ? `[${text}](${link(href)}) ` : '';
    })
    .replace(/<(strong|b)\b[^>]*>(.*?)<\/\1>/g, '**$2**')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<tr\b[^>]*>(.*?)<\/tr>/g, (all, row) => `\n| ${[...row.matchAll(/<t[hd]\b[^>]*>(.*?)<\/t[hd]>/g)].map(([, cell]) => cell.trim()).join(' | ')} |`)
    .replace(/<\/thead>/g, '\n|---|---|---|')
    .replace(/<h([1-6])\b[^>]*>(.*?)<\/h\1>/g, (all, level, text) => `\n\n${'#'.repeat(level)} ${text.replace(/\s+/g, ' ').trim()}\n\n`)
    .replace(/<li\b[^>]*>\s*(?!<)/g, '\n- ')
    .replace(/<dt\b[^>]*>(.*?)<\/dt>/g, '\n\n**$1**\n')
    .replace(/<dd\b[^>]*>/g, '\n- ')
    .replace(/<blockquote\b[^>]*>/g, '\n\n> ')
    .replace(/<\/?(p|div|section|article|figure|figcaption|address|ul|ol|li|dl|blockquote|header|aside|details|summary|table)\b[^>]*>/g, '\n\n')
    .replace(/<[^>]+>/g, '');
  const text = decode(body)
    .split('\n').map((line) => line.replace(/ +/g, ' ').trim()).join('\n')
    .replace(/\n- (?=#)/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/(?<=\n- [^\n]*)\n\n(?=- )/g, '\n')
    .trim();
  return `${/^# /m.test(text) ? '' : `# ${title}\n\n`}${text}\n\nSource: ${url}\n`;
}

export const markdownPath = (path) => (path === '/' ? '/index.md' : `${path}.md`);

export default function agents({ intro, title = 'Pages' }) {
  return {
    name: 'agents',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const list = [];
        for (const { pathname } of pages) {
          const name = pathname.replace(/\/$/, '') || 'index';
          const html = await readFile(new URL(`${name}.html`, dir), 'utf8');
          const page = readPage(html);
          if (!page.url) continue;
          if (process.env.VERCEL_ENV === 'production' && /\sdata-check[\s=>]/.test(html)) throw new Error(`Open assumption on /${name}: confirm it and remove the [[ ]] first`);
          await writeFile(new URL(`${name}.md`, dir), toMarkdown(html));
          list.push([page.url, `- [${page.title}](${new URL(`/${name}.md`, page.url).href}): ${page.description}`]);
        }
        list.sort(([a], [b]) => a.length - b.length || a.localeCompare(b));
        await writeFile(new URL('llms.txt', dir), `${intro.trim()}\n\n## ${title}\n\n${list.map(([, line]) => line).join('\n')}\n`);
      },
    },
  };
}
