// Reads the Captivate podcast feed and the Substack feed.
//
// The site never hosts or copies the podcast RSS feed for listeners: it only
// READS it at build time to make the episode pages. Captivate stays the owner
// of the feed, so listeners' subscriptions are never affected by the website.
//
// If a feed can't be reached (for example on a laptop with no internet), the
// build falls back to the snapshot saved in content/cache/. Run
// `npm run snapshot` to refresh the snapshot. On the live host, set
// REQUIRE_LIVE_FEED=1 so a failed fetch stops the build instead of quietly
// publishing old episodes (the previous version of the site stays live).

import { XMLParser } from 'fast-xml-parser';
import sanitizeHtml from 'sanitize-html';
import fs from 'node:fs';
import path from 'node:path';

export const PODCAST_FEED_URL = 'https://feeds.captivate.fm/the-happiness-challenge/';
export const SUBSTACK_FEED_URL = 'https://thehappinesschallenge.substack.com/feed';

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, 'content', 'cache');
const PODCAST_CACHE = path.join(CACHE_DIR, 'podcast-feed.xml');
const SUBSTACK_CACHE = path.join(CACHE_DIR, 'substack-feed.xml');

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  cdataPropName: false,
  textNodeName: '#text',
});

async function fetchText(url, timeoutMs = 20000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'user-agent': 'TheHappinessChallengeSiteBuild/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

async function loadFeed(url, cacheFile, label) {
  try {
    const xml = await fetchText(url);
    return { xml, live: true };
  } catch (err) {
    if (process.env.REQUIRE_LIVE_FEED === '1') {
      throw new Error(`${label} feed could not be fetched (${err.message}). Build stopped so old data isn't published.`);
    }
    if (fs.existsSync(cacheFile)) {
      console.warn(`[feeds] ${label} feed unreachable (${err.message}); using saved snapshot.`);
      return { xml: fs.readFileSync(cacheFile, 'utf8'), live: false };
    }
    console.warn(`[feeds] ${label} feed unreachable and no snapshot saved.`);
    return { xml: '', live: false };
  }
}

export async function saveSnapshots() {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const p = await fetchText(PODCAST_FEED_URL);
  fs.writeFileSync(PODCAST_CACHE, p);
  const s = await fetchText(SUBSTACK_FEED_URL);
  fs.writeFileSync(SUBSTACK_CACHE, s);
  return { podcastBytes: p.length, substackBytes: s.length };
}

const text = (v) => {
  if (v == null) return '';
  if (typeof v === 'object') return String(v['#text'] ?? '');
  return String(v);
};

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');

export function slugify(s) {
  let out = s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  // Keep addresses readable: cut long ones at a whole word.
  if (out.length > 80) out = out.slice(0, 81).replace(/-[^-]*$/, '');
  return out;
}

// "& Happiness" is the retired show name. The early A–Z episodes carry it in
// their titles ("Kindness & Happiness: ..."). The brand rules say it appears
// nowhere on the site, so it is removed from displayed titles here.
// The real fix is to rename those episodes in Captivate (see the decisions list).
export function cleanTitle(raw) {
  let t = decode(raw).trim();
  t = t.replace(/^BONUS:\s*/i, '');
  t = t.replace(/^#\d+\s*[:\-–]?\s*/, '');
  t = t.replace(/^Episode\s+\d+\s*[:\-–]\s*/i, '');
  t = t.replace(/\s*&\s*Happiness\b/gi, '');
  t = t.replace(/\(WHAT HAVE I LEARNED\)?/i, '(What I learned)');
  t = t.replace(/\s{2,}/g, ' ').replace(/^[:\-–\s]+/, '').trim();
  return t;
}

function parseDuration(d) {
  const s = text(d).trim();
  if (!s) return { label: '', minutes: 0, iso: '' };
  let secs;
  if (/^\d+$/.test(s)) secs = Number(s);
  else {
    const parts = s.split(':').map(Number);
    secs = parts.reduce((acc, n) => acc * 60 + n, 0);
  }
  const minutes = Math.max(1, Math.round(secs / 60));
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), sec = secs % 60;
  return { label: `${minutes} min`, minutes, iso: `PT${h ? h + 'H' : ''}${m}M${sec}S` };
}

const GUEST_RE = /\bwith\s+((?:Dr\.?\s+|Prof\.?\s+|Professor\s+)?[A-Z][\p{L}'’.-]+(?:\s+[A-Z][\p{L}'’.-]+){1,3})\s*\)?\s*$/u;

function guestFrom(title) {
  const m = title.match(GUEST_RE);
  if (!m) return '';
  // ignore phrases like "with Presence" that aren't names (single capitalised word filtered by {1,3} above)
  return m[1].replace(/[.)]$/, '').replace(/^(Designer|Coach|Author|Expert|Psychologist)\s+/i, '');
}

// Show notes from Captivate end with a "Get involved" block of links to the old
// store, webinars, newsletter and book. The new episode pages have their own
// single next step, so that block is cut to avoid stacking calls to action.
function cleanNotes(html) {
  let h = decode(html);
  const cut = h.search(/<p>\s*(?:<strong>)?\s*Get involved/i);
  if (cut > 0) h = h.slice(0, cut);
  h = h.replace(/\s*&\s*Happiness\b/g, '');
  return sanitizeHtml(h, {
    allowedTags: ['p', 'a', 'strong', 'em', 'b', 'i', 'ul', 'ol', 'li', 'br', 'h3', 'h4', 'blockquote'],
    allowedAttributes: { a: ['href'] },
    transformTags: {
      a: (tagName, attribs) => ({
        tagName: 'a',
        attribs: { href: attribs.href || '#', rel: 'noopener', target: '_blank' },
      }),
      h1: 'h3',
      h2: 'h3',
    },
  });
}

const stripTags = (h) => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function tidyIntro(plain) {
  // "In Episode #239 of The Happiness Challenge, join Klaudia to discover how..." -> "Discover how..."
  const t = plain.replace(/^In (?:this |today['’]s )?Episode\s*#?\d*\s*of The Happiness Challenge\s*[,:]?\s*(?:join Klaudia (?:Mitura )?(?:to|as she)\s+)?/i, '');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function firstSentences(plain, max = 200) {
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  let dot = -1;
  const re = /(?<!\b(?:Dr|Mr|Mrs|Ms|Prof|St))\. /g;
  let m;
  while ((m = re.exec(cut))) dot = m.index;
  return (dot > 80 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, '') + '…');
}

let podcastPromise;
export function getPodcast() {
  podcastPromise ??= (async () => {
    const { xml, live } = await loadFeed(PODCAST_FEED_URL, PODCAST_CACHE, 'Podcast');
    if (!xml) return { live, show: {}, episodes: [] };
    const doc = parser.parse(xml);
    const ch = doc.rss.channel;
    const items = Array.isArray(ch.item) ? ch.item : [ch.item];
    const episodes = items.map((it, idx) => {
      const rawTitle = text(it.title);
      const bonus = /^BONUS/i.test(rawTitle.trim());
      const numMatch = decode(rawTitle).match(/#(\d+)/) || decode(rawTitle).match(/^Episode\s+(\d+)/i);
      const number = numMatch ? Number(numMatch[1]) : Number(text(it['itunes:episode'])) || items.length - idx;
      const title = cleanTitle(rawTitle);
      const notesHtml = cleanNotes(text(it['content:encoded']) || text(it.description));
      const plain = stripTags(notesHtml);
      const duration = parseDuration(it['itunes:duration']);
      const date = new Date(text(it.pubDate));
      const slug = `${bonus ? 'bonus-' : ''}${number}-${slugify(title)}`;
      return {
        number,
        bonus,
        title,
        rawTitle: decode(rawTitle),
        slug,
        url: `/podcast/${slug}/`,
        date: date.toISOString(),
        season: Number(text(it['itunes:season'])) || null,
        duration,
        audioUrl: it.enclosure?.['@url'] || '',
        image: it['itunes:image']?.['@href'] || '',
        guid: text(it.guid),
        guest: guestFrom(title),
        notesHtml,
        summary: firstSentences(tidyIntro(plain), 220),
        searchText: (title + ' ' + plain).toLowerCase(),
      };
    });
    episodes.sort((a, b) => new Date(b.date) - new Date(a.date));
    const show = {
      title: text(ch.title),
      image: ch['itunes:image']?.['@href'] || '',
      description: stripTags(text(ch.description)),
    };
    return { live, show, episodes };
  })();
  return podcastPromise;
}

let substackPromise;
export function getSubstackPosts(limit = 3) {
  substackPromise ??= (async () => {
    const { xml } = await loadFeed(SUBSTACK_FEED_URL, SUBSTACK_CACHE, 'Substack');
    if (!xml) return [];
    const doc = parser.parse(xml);
    const items = doc.rss?.channel?.item ?? [];
    return (Array.isArray(items) ? items : [items]).map((it) => ({
      title: decode(text(it.title)),
      url: text(it.link),
      date: new Date(text(it.pubDate)).toISOString(),
      summary: firstSentences(decode(text(it.description)), 180),
      image: it.enclosure?.['@url'] || '',
    }));
  })();
  return substackPromise.then((p) => p.slice(0, limit));
}
