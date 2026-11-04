// Saves a copy of the podcast and Substack feeds into content/cache/.
// The build uses these only if the live feeds can't be reached.
// Run: npm run snapshot
import { saveSnapshots } from '../src/lib/feeds.mjs';
const r = await saveSnapshots();
console.log(`Saved podcast feed (${Math.round(r.podcastBytes / 1024)} KB) and Substack feed (${Math.round(r.substackBytes / 1024)} KB) to content/cache/.`);
