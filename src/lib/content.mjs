// Loads the editable content files in /content and fills in shared values.
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';
import { marked } from 'marked';
import { getPodcast } from './feeds.mjs';

const ROOT = path.join(process.cwd(), 'content');

export function readYaml(rel) {
  return load(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
}

export const settings = readYaml('settings.yaml');

export function dayJob(full = false) {
  const d = settings.day_job;
  if (d.name_employer) return full ? `${d.role}, ${d.employer}` : `the ${d.role} at the ${d.employer}`;
  return full ? `${d.role} in ${d.unnamed_description}` : `a ${d.role.toLowerCase()} in ${d.unnamed_description}`;
}

let episodeCount = null;
export async function episodeCountLabel() {
  if (episodeCount == null) {
    const { episodes } = await getPodcast();
    const max = episodes.reduce((m, e) => Math.max(m, e.number), 0);
    episodeCount = max || 236;
  }
  return `${episodeCount}`;
}

// "Over 240" style figure: the episode count rounded down to the ten below,
// so the wording stays true as new episodes come out (241–250 → "over 240").
export async function episodesOverLabel() {
  const n = Number(await episodeCountLabel());
  return `${Math.floor((n - 1) / 10) * 10}`;
}

// Replaces {readers}, {episodes}, {episodes_over}, {day_job}, {day_job_full}, {reply_time}
export async function fill(str) {
  if (typeof str !== 'string') return str;
  const eps = await episodeCountLabel();
  const over = await episodesOverLabel();
  return str
    .replaceAll('{readers}', settings.numbers.newsletter_readers)
    .replaceAll('{episodes_over}', over)
    .replaceAll('{episodes}', eps)
    .replaceAll('{day_job_full}', dayJob(true))
    .replaceAll('{day_job}', dayJob(false))
    .replaceAll('{reply_time}', settings.contact.reply_time);
}

export async function fillDeep(obj) {
  if (typeof obj === 'string') return fill(obj);
  if (Array.isArray(obj)) return Promise.all(obj.map(fillDeep));
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) out[k] = await fillDeep(v);
    return out;
  }
  return obj;
}

export async function page(name) {
  return fillDeep(readYaml(`pages/${name}.yaml`));
}

// Quotes can mark key phrases with ==double equals== (see endorsements.yaml
// and testimonials.yaml). highlight() turns them into a yellow highlighter
// mark; plainQuote() strips the marks for places that show plain text.
const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const highlight = (s) => escapeHtml(s ?? '').replace(/==(.+?)==/g, '<mark class="praise">$1</mark>');
export const plainQuote = (s) => String(s ?? '').replace(/==(.+?)==/g, '$1');

// Inline markdown (*italic*, **bold**, [link](url)) for short strings.
export const md = (s) => (s ? marked.parseInline(String(s)) : '');

export function talks() {
  const dir = path.join(ROOT, 'talks');
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .map((f) => ({ id: f.replace(/\.yaml$/, ''), ...readYaml(`talks/${f}`) }))
    .sort((a, b) => a.order - b.order);
}

export function events(now = new Date()) {
  const all = readYaml('events.yaml').map((e) => {
    const d = e.date instanceof Date ? e.date : new Date(e.date);
    return { ...e, dateObj: d, iso: d.toISOString().slice(0, 10) };
  });
  const today = new Date(now.toISOString().slice(0, 10));
  return {
    upcoming: all.filter((e) => e.dateObj >= today).sort((a, b) => a.dateObj - b.dateObj),
    past: all.filter((e) => e.dateObj < today).sort((a, b) => b.dateObj - a.dateObj),
  };
}

export const formatDate = (d, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(d).toLocaleDateString('en-GB', { timeZone: 'Europe/London', ...opts });

export function topicsData() {
  return readYaml('episode-topics.yaml');
}

export function topicSlug(name) {
  return name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Suggests one or two topics for an episode from the keywords in
// episode-topics.yaml (title words count three times as much as show notes).
// Used by "npm run topics:suggest" and, at every build, for any new episode
// that isn't in episode-topics.yaml yet, so new episodes never go untagged.
export function suggestTopics(ep, themes) {
  const hay = ` ${ep.title} ${ep.summary || ''} `.toLowerCase();
  const titleHay = ` ${ep.title} `.toLowerCase();
  const scored = themes
    .map((t) => {
      let score = 0;
      for (const kw of t.keywords) {
        const re = new RegExp('\\b' + String(kw).toLowerCase().replace(/[.*+?^${}()|[\]\\#]/g, '\\$&'));
        if (re.test(titleHay)) score += 3;
        else if (re.test(hay)) score += 1;
      }
      return { name: t.name, score };
    })
    .filter((t) => t.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((t) => t.name);
  return scored.length ? scored : ['Mindset'];
}

// Episodes with topics attached. Episodes listed in episode-topics.yaml use
// those tags; newer ones get automatic suggestions until someone runs
// "npm run topics:suggest" and approves them.
export async function episodesWithTopics() {
  const { episodes, live, show } = await getPodcast();
  const t = topicsData();
  const list = episodes.map((e) => {
    const key = e.bonus ? `bonus-${e.number}` : String(e.number);
    const topics = t.episodes?.[key]?.topics ?? suggestTopics(e, t.themes);
    return { ...e, topics };
  });
  return { episodes: list, live, show, themes: t.themes.map((x) => x.name) };
}

export function listenUrl(kind) {
  const l = settings.links;
  return l[kind] || l.captivate_listen;
}
