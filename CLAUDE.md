@HOUSE-STYLE.md

# Happiness Challenge website

This repo holds the rebuild of the Happiness Challenge podcast website: an
Astro static site, hosted on Netlify. Decisions and open gaps for launch are in
the launch decisions file, which Ben keeps privately. This repo is public, so
ask him for it if you need it, and never add working notes here.

## Where things live

- **`content/`**: everything Klaudia might change, as YAML/Markdown files
  (settings, one file per page's copy, talks, testimonials, venues, events,
  press, retailers, episode topics). Content updates go here, never in page code.
  Each page file records its audience at the top.
- **`src/pages/`**: page templates. `src/pages/podcast/[slug].astro` makes one
  page per episode from the Captivate feed.
- **`src/lib/feeds.mjs`**: reads the Captivate and Substack feeds at build
  time (falls back to `content/cache/` snapshots offline). **`src/lib/content.mjs`**
  loads the content files and fills `{readers}`, `{episodes}`, `{day_job}`,
  `{reply_time}`.
- **`scripts/postbuild.mjs`**: writes `dist/_redirects` from
  `content/legacy-urls.txt` and highlights/lists `[Klaudia: …]` gaps.
- **Gaps:** when a fact is missing, write `[Klaudia: what's needed]`. Never
  fill it with a guess.
- In this cloud container, Node's `fetch` needs `NODE_USE_ENV_PROXY=1` to reach
  the feeds, and Playwright is loaded with `NODE_PATH=$(npm root -g)`.

## How to work in this repo

- **Before writing code, find out what the current site is built on and
  hosted with** (domain registrar, host, podcast feed host). Don't move the
  podcast RSS feed or change its URL without asking first: if the feed URL
  breaks, listeners lose their subscription in Apple Podcasts and Spotify.
- **Audit before redesigning.** List what the current site has: pages,
  episode pages, newsletter sign-up, links, and anything search engines
  index. Keep the URLs that matter, or redirect them.
- **Skills in `.claude/skills/`:** `my-brand` for anything that carries
  Klaudia's name or the Happiness Challenge brand (voice, proof, calls to
  action, colours, fonts, logo, photos), `design-taste-frontend` for page
  layout and visual design, `ux-writing` for buttons, forms and other
  interface text, `write-concisely` when asked to tighten page copy.
- **Which rules win.** On voice and brand, `my-brand` and `HOUSE-STYLE.md`
  win over the other skills. If `my-brand` and `HOUSE-STYLE.md` disagree,
  stop and ask Klaudia. On layout, code and accessibility, the other
  skills apply as normal.
- **`my-brand` is a copy.** The master lives in Klaudia's Claude setup and
  in Dropbox (`Podcast/Claude Shared/Skills/Skill - my-brand.md`). Don't
  edit the repo copy on its own: when the brand changes, update the master
  first, then re-copy it here in the same change.
- **Explain changes in plain English.** The site owner isn't a developer.
  Say what changed and how to see it, and skip the jargon.
- **Ask before** buying anything, changing DNS, or publishing to the live
  domain.
- When the owner gives a standing instruction ("always…", "never…"), add it
  to `HOUSE-STYLE.md` with the date.
