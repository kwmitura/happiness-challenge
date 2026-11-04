// Suggests topic tags for podcast episodes from their titles and show notes.
//
// Tagging 239 episodes by hand would blow the 8-hour week, so Claude (this
// script) suggests tags and Klaudia approves them in one sitting.
//
// - Episodes already marked "approved" in content/episode-topics.yaml are never changed.
// - New or unapproved episodes get fresh suggestions.
// Run: npm run topics:suggest
import fs from 'node:fs';
import { load, dump } from 'js-yaml';
import { getPodcast } from '../src/lib/feeds.mjs';

const HEADER_TEXT = `# Topic tags for podcast episodes. Audience: listeners.
#
# HOW TO REVIEW (one sitting): read down the list, fix any topics that look
# wrong, then change "approved: false" to "approved: true". Approved episodes
# are never overwritten. New episodes get suggestions when someone runs
# "npm run topics:suggest".
#
# Each episode can have one or two topics from the list of themes below.
`;

const FILE = 'content/episode-topics.yaml';
const data = load(fs.readFileSync(FILE, 'utf8'));
const themes = data.themes;

const { episodes } = await getPodcast();
const out = { ...data.episodes };
let added = 0;
for (const ep of episodes) {
  const key = ep.bonus ? `bonus-${ep.number}` : String(ep.number);
  if (out[key]?.approved) continue;
  const hay = ` ${ep.title} ${ep.summary} `.toLowerCase();
  const titleHay = ` ${ep.title} `.toLowerCase();
  const scored = themes
    .map((t) => {
      let score = 0;
      for (const kw of t.keywords) {
        const re = new RegExp('\\b' + kw.toLowerCase().replace(/[.*+?^${}()|[\]\\#]/g, '\\$&'));
        if (re.test(titleHay)) score += 3;
        else if (re.test(hay)) score += 1;
      }
      return { name: t.name, score };
    })
    .filter((t) => t.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((t) => t.name);
  out[key] = { title: ep.title, topics: scored.length ? scored : ['Mindset'], approved: false };
  added++;
}
data.episodes = Object.fromEntries(
  Object.entries(out).sort((a, b) => parseInt(b[0].replace('bonus-', '')) - parseInt(a[0].replace('bonus-', '')))
);
fs.writeFileSync(FILE, HEADER_TEXT + dump(data, { lineWidth: 140, flowLevel: 3 }));
console.log(`Suggested topics for ${added} episodes. Review ${FILE} and set approved: true when happy.`);

