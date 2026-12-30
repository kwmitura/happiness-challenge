# The Happiness Challenge website

The new website for Klaudia Mitura's podcast, book and speaking, replacing the Squarespace site at thehappinesschallenge.co.uk.

**Status (4 Nov 2026):** built and working, not yet live. Gaps for Klaudia are highlighted in yellow on the preview. The full list of decisions and next steps is in [`docs/launch-decisions.md`](docs/launch-decisions.md).

## How to change something

Almost everything you'd want to change is in the `content/` folder, in plain text files. You never need to touch the page code for a content update.

| To change… | Edit this file |
|---|---|
| Numbers (newsletter readers, ratings), email, social links, reply time | `content/settings.yaml` |
| Words on a page | `content/pages/<page>.yaml` (e.g. `speaking.yaml`) |
| A talk | `content/talks/` (one file per talk) |
| Testimonials and reader reviews | `content/testimonials.yaml` |
| Book endorsements | `content/endorsements.yaml` |
| Where Klaudia has spoken | `content/venues.yaml` |
| Webinars and events | `content/events.yaml` (the next one shows on the Home page, and goes once it has passed) |
| Press coverage and story angles | `content/press.yaml` |
| Where to buy the book | `content/retailers.yaml` |
| Podcast topic tags | `content/episode-topics.yaml` |
| Extra details on one episode page | `content/episode-extras.yaml` |
| Privacy notice | `content/pages/privacy.md` |

Or ask Claude: "Add this testimonial from the L&D Forum", and it will update the right file and open a proposed change with a preview link.

**Gaps:** write `[Klaudia: what's needed]` anywhere a fact is missing. It shows highlighted on the site, and the build lists every gap left.

## What happens automatically

- **Podcast episodes** come from the Captivate feed each time the site builds. Each episode gets its own page. The site only reads the feed; Captivate still owns it, so listeners' subscriptions are never affected.
- **The site rebuilds every Thursday morning**, so new episodes appear and past webinars disappear. It's weekly because each rebuild uses 15 of the 300 free Netlify credits a month. To publish a new episode sooner, press "Trigger deploy" in Netlify.
- **Old Squarespace addresses** redirect to their new pages, including every old episode page.
- **Newsletter posts** on the Newsletter page come from Substack.

## For Ben: running it on a computer

Needs Node.js 20 or later.

```bash
npm install
```

```bash
npm run dev
```

Opens a preview at http://localhost:4321 that updates as you edit.

```bash
npm run build
```

Builds the full site into `dist/`, writes the redirects, and lists any gaps left.

Other commands:

- `npm run snapshot`: saves a fresh copy of the podcast and Substack feeds into `content/cache/`, used only if the live feeds can't be reached during a build.
- `npm run topics:suggest`: suggests topic tags for any new or unapproved episodes.
- `npm run one-pager`: after a build, turns `/speaking/one-pager/` into the speaker PDF in `public/downloads/`. Run it whenever the Speaking page changes.

## How it's built

- [Astro](https://astro.build), making a fast static site. Hosted on Netlify (settings in `netlify.toml`).
- Forms use Netlify Forms. Analytics use Umami (cookie-free) once its ID is added to `settings.yaml`.
- Advent Pro is served from the site's own files, not Google's.
- Page code is in `src/pages/`, shared pieces in `src/components/`, styles in `src/styles/global.css`, photos in `src/assets/`.

## Working with Claude

- `CLAUDE.md` holds the instructions Claude reads at the start of every session.
- `HOUSE-STYLE.md` holds the standing decisions (voice, brand, podcast details).
- `.claude/skills/` holds the brand skill (`my-brand`, which wins on voice and brand) and the design and writing skills.
