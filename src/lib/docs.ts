import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { marked, type Tokens } from 'marked';

/**
 * The guides under Docs come from the app's repository (docs/site), read when the site is built,
 * so the people who change Fanimate keep its guides in the same place. A copy in src/content/docs
 * is used if GitHub can't be reached, so a build never fails for it.
 */
const REPO = 'toonittmedia/fanimate';
const REF = process.env.DOCS_REF || 'main';
const RAW = `https://raw.githubusercontent.com/${REPO}/${REF}/docs/site`;
const LOCAL = path.join(process.cwd(), 'src/content/docs');

export const EDIT_BASE = `https://github.com/${REPO}/edit/main/docs/site`;

export type Guide = { slug: string; title: string; summary: string };

const SLUG = /^[a-z0-9-]{1,60}$/;

async function read(name: string): Promise<string> {
  try {
    const res = await fetch(`${RAW}/${name}`, { cache: 'force-cache' });
    if (res.ok) return await res.text();
  } catch {
    // Offline or GitHub is down: use the copy below.
  }
  return readFile(path.join(LOCAL, name), 'utf8');
}

export async function guides(): Promise<Guide[]> {
  let list: unknown;
  try {
    list = JSON.parse(await read('guides.json'));
  } catch {
    list = JSON.parse(await readFile(path.join(LOCAL, 'guides.json'), 'utf8'));
  }
  if (!Array.isArray(list)) return [];
  return list.filter(
    (g): g is Guide =>
      g && typeof g.slug === 'string' && SLUG.test(g.slug) && typeof g.title === 'string' && typeof g.summary === 'string',
  );
}

/** Guides are written by people we trust, but anyone can send a change, so raw HTML is shown as text. */
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
marked.use({
  renderer: {
    html({ text }: Tokens.HTML | Tokens.Tag) {
      return escape(text);
    },
    link({ href, title, tokens }: Tokens.Link) {
      const inner = this.parser.parseInline(tokens);
      const safe = /^(https?:|mailto:|#|\/)/i.test(href) || /^[a-z0-9-]+(#[\w-]+)?$/i.test(href) ? href : '#';
      const external = /^https?:/i.test(safe);
      const t = title ? ` title="${escape(title)}"` : '';
      return `<a href="${escape(safe)}"${t}${external ? ' rel="noopener"' : ''}>${inner}</a>`;
    },
  },
});

export async function guide(slug: string): Promise<{ html: string; title: string } | null> {
  if (!SLUG.test(slug)) return null;
  let md: string;
  try {
    md = await read(`${slug}.md`);
  } catch {
    return null;
  }
  // The page shows the title itself, so drop the file's first heading.
  const title = md.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? slug;
  const body = md.replace(/^#\s+.+\n+/, '');
  return { html: await marked.parse(body), title };
}
