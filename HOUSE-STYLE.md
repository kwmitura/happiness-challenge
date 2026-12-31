# House style and standing edits

Standing decisions for the Happiness Challenge website. They apply to every
future change. `CLAUDE.md` loads this file, so each new Claude session picks
it up. When the owner gives a new standing instruction, add it here with
the date, under the right heading.

The full brand rules are in the `my-brand` skill
(`.claude/skills/my-brand/SKILL.md`, source document
`references/brand-guidelines-nov-2026.pdf`). This file records what they
mean for the website. Where this file says less, the skill applies.

## Voice

- **Who is speaking: Klaudia, in the first person ("I").** She is "a work
  psychologist who tests happiness science on herself, then reports back
  honestly". Concrete and first-person, e.g. "Here's what I did when my
  team's engagement scores dropped." (4 Nov 2026, from `my-brand`)
- **Tone: warm, curious, a little playful. Always backed by evidence.**
  Light humour from real life, only when Klaudia supplies the details.
  Hopeful, small steps: "try this this week". (4 Nov 2026, from `my-brand`)
- **Say who each page is for.** Two audiences: listeners and readers
  (lead with the story and this week's challenge) and speaking buyers (HR,
  L&D, wellbeing and people leads; lead with proof, outcomes for staff, and
  that Klaudia is an L&D manager herself). (4 Nov 2026, from `my-brand`)
- **One call to action per piece, moving the reader one step round the
  loop:** podcast → Substack newsletter → *The Alphabet of Happiness* →
  paid speaking → new listeners. Don't stack CTAs. (4 Nov 2026, from
  `my-brand`)
- **Never invent anything:** statistics, studies, quotes, testimonials,
  client names, fees or anecdotes. Leave a bracketed gap for Klaudia, e.g.
  `[Klaudia: your story about X]`. (4 Nov 2026, from `my-brand`)
- **Name the research** (study, researcher or model, with year where
  known). (4 Nov 2026, from `my-brand`)
- **Words and spellings to use:** British spelling (colour, organise,
  programme, behaviour). Spell the surname **Mitura**, never "Miutura".
  "Science-based hacks" is Klaudia's own phrase and is allowed. (4 Nov
  2026, from `my-brand`)
- **Words and framings to avoid:**
  - "studies show", "science says", "research suggests"
  - promises of transformation, cures or therapy
  - hype: "life-changing", "secret", "hack your brain"
  - spiritual or "energy" framings, toxic positivity
  - influencer trend-chasing, HR-brochure speak
  - AI filler: vague attribution, "plays a vital role", "a testament to",
    "It's not X, it's Y", lists of three for rhythm, "Overall…" / "In
    summary…", tailing "-ing" clauses, "powerful" / "profound" /
    "game-changing", bold mini-headers that repeat the next sentence,
    emoji as punctuation
  - the old name "& Happiness", anywhere, including SEO text, alt text and
    bios. It is retired.

  (4 Nov 2026, from `my-brand`)

## Brand

- **Colours** (4 Nov 2026, from `my-brand`):

  | Name | Hex | Use |
  |---|---|---|
  | Happiness Teal | `#33D6D6` | Primary background |
  | Sunshine Yellow | `#FFC700` | Primary background |
  | White | `#FFFFFF` | Logo, big bold headlines, cards |
  | Slate | `#515A5F` | Body text on white cards |
  | Deep Teal | `#1F3A40` | Text directly on teal or yellow (adopted Nov 2026) |
  | Sun Glow | `#FFD233` | The logo's sun only |

- **Readability rule:** white on teal (1.8:1) and white on yellow (1.6:1)
  fail for body text. Use white only for the logo and big bold headlines.
  Small text goes in Slate on a white card, or in Deep Teal directly on the
  background. (4 Nov 2026, from `my-brand`)
- **Fonts:** Advent Pro ExtraBold for headlines, labels and buttons; Advent
  Pro Regular / Medium for body, quotes and captions; Audrielle No 2 for
  signatures only (Klaudia's and guests' names), never sentences or
  headlines. (4 Nov 2026, from `my-brand`)
- **Logo files:** use the supplied PNGs only: `Logo - Blue Background.png`,
  `Transparent Logo.png` (3000 × 1000), and `Logo - Blue Background
  Rounded.png` for avatars and app icons (favicon). White logo on teal
  first, yellow second; never on white, pale grey or cream. Never recolour,
  outline, shadow, stretch, tilt, retype, or move or remove the sun. Clear
  space at least the height of "CHALLENGE" on every side; minimum width
  120 px on screen. (4 Nov 2026, from `my-brand`)
  - _Where the logo files live: not stated. See gaps._
- **Graphic elements:** only the five building blocks (one wave per design,
  doodle texture on yellow, rounded white cards, teal pills with white
  capitals, portrait frames). Don't invent new ones. (4 Nov 2026, from
  `my-brand`)
- **Photos:** February 2026 Speak & Shine shoot first. Stage shots for
  speaking pages; portraits for podcast, book and newsletter. Always show
  Klaudia's full face; never crop through it. No stock photos of strangers.
  Guests: the photo they send, in a white-ringed circle. (4 Nov 2026, from
  `my-brand`)

## Platform

- **The current site is on Squarespace. This repo's site replaces it.**
  Before switching over, list the Squarespace URLs worth keeping and
  redirect them. Ask before changing DNS or the domain. (4 Nov 2026)
- **Domain:** thehappinesschallenge.co.uk. Newsletter:
  thehappinesschallenge.substack.com. (4 Nov 2026, from the brand
  guidelines PDF, back page)
- **Pages the brand's calls to action rely on:** a **Speaking** page ("Book
  Klaudia for a workshop") and a **Book** page ("Order *The Alphabet of
  Happiness*"). (4 Nov 2026, from `my-brand`)
- **Fixes the brand sign-off agreed for the current site**, which the new
  site must not repeat (4 Nov 2026, from the brand guidelines PDF, page 13):
  - The search description still uses the old "& Happiness" A–Z wording.
    Replace it.
  - Image descriptions (alt text) on the homepage book banner spell the
    surname "Miutura". Correct to "Mitura".
  - Headings should use Advent Pro so the site matches the graphics.
- **Website review done (4 Nov 2026).** Pages, redirects and the reasons are
  in the launch decisions file (Ben keeps it privately). New site map: Home, Speaking, Book, Podcast
  (+ one page per episode), Podcast archive, About, Newsletter, Events, Press,
  Contact, Free resources, Flourish at Work, Privacy, 404. Every old episode
  page redirects to its new episode page; old series and campaign pages go to
  the archive; the store goes to Free resources. (4 Nov 2026, Claude's
  decision, awaiting Klaudia's sign-off) **Changed 29 Dec 2026:** the Events
  and Flourish at Work pages are gone. The next webinar shows on Home.
- **Hosting: Netlify** (forms, preview links, redirects). Analytics: Umami,
  cookie-free. Main domain without "www". (4 Nov 2026, Claude's decision,
  awaiting sign-off)
- **One home for numbers that date:** `content/settings.yaml`, each with an
  "as of" date. The episode count is worked out from the feed, never typed.
  (4 Nov 2026; closes gap 6)
- **Named research only, and never "proven" or "the latest scientific
  findings"** in talk copy. **State the award exactly:** "Runner-up, Best
  Health & Fitness Podcast, Discover Pods Awards 2020", never
  "award-winning". **No carousels or sliders.** **No star ratings beside
  endorsements.** (4 Nov 2026, from the rebuild spec)

## Podcast

- **The podcast is hosted on Captivate, which owns the RSS feed.** The
  site never hosts or republishes the feed, so moving the site can't
  break listeners' subscriptions. Episode details come from the Captivate
  feed, not copied by hand. (4 Nov 2026)
- **Feed URL: `https://feeds.captivate.fm/the-happiness-challenge/`**
  Read it; never copy, host or redirect it. Tested from a Claude session on
  4 Nov 2026: 239 episodes. (4 Nov 2026)
- **Episode numbers come from the "#239" in the title**, not Captivate's
  episode-number field, which resets between seasons and is off by one in
  places. (4 Nov 2026)
- **"& Happiness" is stripped from episode titles on the site**, and the
  "Get involved" block is cut from show notes, so each episode page has one
  next step. (4 Nov 2026)

## Approved copy

Text the owner has signed off, which Claude must not reword without asking.

- **Credential line:** "work psychologist and certified Chief Happiness
  Officer". Marked "Agreed line" in the brand sign-off. (The podcast cover
  graphic keeps "Klaudia Mitura, MCIPD" for now; that's the only
  exception.) (4 Nov 2026, from the brand guidelines PDF, page 13)

## Gaps (found 4 Nov 2026)

Not covered by the brand documents. Don't guess these; ask Klaudia.

1. ~~The website review is missing.~~ Done 4 Nov 2026: see
   the launch decisions file (Ben keeps it privately).
2. **The logo files.** The repo has the transparent white logo taken from
   the current site (`src/assets/brand/logo-white.png`, 2500 × 833). The
   original 3000 × 1000 PNG, the rounded avatar version and any SVG are
   still needed.
3. **Audrielle No 2 licence for web use.** Not stated whether it can be
   embedded on a website.
4. **Approved copy beyond the credential line.** The tagline ("Happiness is
   not the destination. Happiness is the starting point."), the calls to
   action and the podcast description appear in the brand documents but
   aren't marked final.
5. **Marketing Working Brief, gold-standard newsletter, mistakes list.**
   `my-brand` says these are still to come. Until then, the proof list in
   `my-brand` is the only approved proof.
6. ~~Proof figures will date.~~ Settled 4 Nov 2026: numbers live in
   `content/settings.yaml` with an "as of" date; episodes count from the feed.
7. **UPEACE date conflict.** `my-brand` says "Global Happiness Summit 2025";
   the current site links to Gross Global Happiness, March 2026. Ask Klaudia,
   then update the `my-brand` master first.
