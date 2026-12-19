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
import { suggestTopics } from '../src/lib/content.mjs';

const HEADER_TEXT = `# Topic tags for podcast episodes. Audience: listeners.
#
# HOW TO REVIEW (one sitting): read down the list, fix any topics that look
# wrong, then change "approved: false" to "approved: true". Approved episodes
# are never overwritten. New episodes are tagged automatically when the site
# builds, and get added to this file when someone runs "npm run topics:suggest".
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
  out[key] = { title: ep.title, topics: suggestTopics(ep, themes), approved: false };
  added++;
}
data.episodes = Object.fromEntries(
  Object.entries(out).sort((a, b) => parseInt(b[0].replace('bonus-', '')) - parseInt(a[0].replace('bonus-', '')))
);
fs.writeFileSync(FILE, HEADER_TEXT + dump(data, { lineWidth: 140, flowLevel: 3 }));
console.log(`Suggested topics for ${added} episodes. Review ${FILE} and set approved: true when happy.`);

