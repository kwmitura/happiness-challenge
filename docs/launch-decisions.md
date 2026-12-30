# Launch decisions and updates

Written 4 November 2026, after the first full build of the new site. It has three parts: the decisions I made so the build wasn't held up (keep or change each one), the gaps only Klaudia can fill, and the set-up steps for going live.

Every gap on the site is a yellow highlighted `[Klaudia: …]` note. `npm run build` lists every one that's left, page by page. When the list is empty, the copy is ready for sign-off.

---

## 1. The one thing to do first

**Answer the four launch blockers in section 3A (fee, testimonial credits, formats, employer).** They all sit on the Speaking page, the page that earns money. Everything else can be done after launch.

---

## 2. Decisions I made. Keep or change each one.

Each is a one-line change in a `content/` file unless it says otherwise.

| # | Decision | Why | To change it |
|---|---|---|---|
| D1 | **Hosting: Netlify**, free plan (not Cloudflare Pages). | Forms, preview links for every change, and redirects all come built in. Cloudflare would need extra code for forms. | Structural; ask Ben. |
| D2 | **Forms: Netlify Forms** (speaking enquiry, contact, Flourish at Work), with a hidden spam trap. No Cloudflare Turnstile for now. | Netlify has its own spam filter; Turnstile needs extra server code. Add it only if spam gets through. | Structural. |
| D3 | **No automatic reply email** to enquirers yet. Instead, the thank-you page says when to expect a reply. | Netlify Forms can't send auto-replies on its own. Options: a free Zapier step, or switching to Formspree (paid). | Tell Claude which option. |
| D4 | **Analytics: Umami Cloud**, free and cookie-free, so no cookie banner. Tracks enquiries, one-pager downloads, retailer clicks (by shop), listen clicks, newsletter clicks and media-kit downloads. | Cloudflare Web Analytics is free but can't count button clicks; Plausible can, but charges a monthly fee. | Create the Umami account, paste the ID into `settings.yaml` → `analytics`. |
| D5 | **Main domain without "www"**: thehappinesschallenge.co.uk. Netlify sends www to it automatically. | Shorter, and matches the brand guidelines. | Netlify domain settings. |
| D6 | **Podcast topics: nine broad themes** (Work, Habits, Relationships, Resilience, Kindness & gratitude, Mindset, Body & rest, Purpose & meaning, Joy & play), not the 26 A–Z principles. | 26 filters would leave most with a handful of episodes. The A–Z still links book and podcast: each letter on the Book page links to its *Alphabet of Happiness Boost* episode. | `content/episode-topics.yaml`. |
| D7 | **All 239 episodes tagged** by Claude from titles and show notes, marked `approved: false`. | The spec's plan: Claude suggests, Klaudia approves in one sitting. They're live now so the filters work. | Skim `content/episode-topics.yaml`, fix any that look wrong, set `approved: true`. About 45 minutes. |
| D8 | **The Science Museum Group isn't named** yet. The site says "a learning and development manager in a large UK organisation". | Naming it may need your employer's approval. It's your strongest edge with L&D buyers, so turn it on once cleared. | `settings.yaml` → `day_job.name_employer: true`. |
| D9 | **Price signal: "Fees start from £[X] for an online session."** | Buyers shortlist on price. "Fees on request" makes it harder to put you on a shortlist. A starting fee doesn't lock you in. | `content/pages/speaking.yaml` → `price_signal`. |
| D10 | **E-books become free sign-up gifts** (a Free resources page), not a shop. | The brief says paid products sold poorly. A free gift grows the newsletter, which is the step the loop needs. | `content/resources.yaml`. |
| D11 | **Book buyer bonus: the e-book *Build One Life-Changing Habit in 10 Days***, on trust: join the newsletter, get it in the welcome email. | Turns book buyers into subscribers with no receipt checking. | `content/pages/book.yaml` → `step2`. |
| D12 | **MCIPD is listed on the About page** (as "Chartered Member of the CIPD"), but not in the credential line. | The approved credential line stays as signed off. | Delete the line in `content/pages/about.yaml`. |
| D13 | **Reply time: "within five working days"**, used on the thank-you pages and Contact. | Honest for an 8-hour week. Buyers may expect faster: three days would be better if you can do it. | `settings.yaml` → `contact.reply_time`. |
| D14 | **Book subtitle: *Create More Happiness at Work, in Relationships, and in Your Own Skin*.** | It's the wording on the cover. | `content/pages/book.yaml`. |
| D15 | **The 26 A–Z principles** are taken from the *Alphabet of Happiness Boost* episode titles (A for Acceptance … Z for Zest). The one-line descriptions are drafted from those episodes' notes. | It was the most reliable source I had for the chapter list. | Check against the book; edit `content/alphabet.yaml`. |
| D16 | **"& Happiness" is removed from episode titles on the site** (e.g. "Kindness & Happiness: …" shows as "Kindness: …"). | The old name is retired everywhere. The feed itself still has it. | Proper fix: rename those early episodes in Captivate (see 3C). |
| D17 | **Captivate's "Get involved" block is removed from episode pages.** Each episode page ends with one next step: this week's challenge and the newsletter. | The old block linked to five places at once and to the old store. | `src/lib/feeds.mjs`, ask Ben. |
| D18 | **Every old episode page redirects to its new page** (210 matched by episode number), not to the archive. Series and campaign pages go to the new archive; the store goes to Free resources; `/store/book` goes to Book; `/store/workshop` goes to Speaking. | Keeps the Google rankings those 210 pages have built up, not only the 20 section pages in the spec. | `content/legacy-urls.txt`. |
| D19 | **Episode numbers come from the title** ("#239"), not Captivate's episode-number field. | The feed's number field resets between seasons and is off by one in places (e.g. #234 is stored as 233). Titles are consistent. | Nothing to do; optional tidy in Captivate. |
| D20 | **Start here** picks for new listeners: #237 (the science of change), #219 (journaling with Madeline McQueen), #207 (Anne-Laure Le Cunff's tiny experiments). | A habit episode, an expert interview, and one of your best-known guests. | `settings.yaml` → `start_here`. |
| D21 | **A Flourish at Work interest page is live now** (spec phase 2), linked from the footer. It asks for name, email, role and "the one thing you'd want this book to help with". | It gives you evidence of demand for the proposal before January 2027. | `content/pages/flourish.yaml`. |
| D22 | **The speaker one-pager PDF is built** from the site (`/speaking/one-pager/`), so it always matches the Speaking page. | Buyers need something to forward for sign-off. | After any Speaking change, run `npm run build && npm run one-pager`. |
| D23 | **Press bios (50 and 150 words) and five story angles are drafted** from approved facts only. | The Press page needed them for launch. | `content/pages/press.yaml`, `content/press.yaml`. |
| D24 | **Talk research is drafted as suggestions marked `[Klaudia: confirm]`**: Hackman and Oldham (1976), Deci and Ryan's self-determination theory, Lally and colleagues (2010), BJ Fogg (2019), Dunn, Aknin and Norton (2008), the Harvard Study of Adult Development. | The spec bans unnamed research. These are well-known sources that fit each talk, but only you know what each talk actually uses. | `content/talks/*.yaml`. |
| D25 | **Interim images taken from the current site and brand PDF**: Speak & Shine stage shots, the patterned-jacket and light-blazer portraits, venue logos. The book cover is straightened from the homepage banner photo. | Real photos beat placeholders. | Replace with the original files (3B). |
| D26 | **Favicon** made from the white logo on a rounded teal square. | The supplied `Logo - Blue Background Rounded.png` wasn't in the repo. | Drop the real file into `public/`. |
| D27 | **Endorser photos are initials in circles** for now. | No permission-cleared photos of Achor, Raghunathan, Carey or Rozenthuler. | Add photos to `src/assets/endorsers/`. |

---

## 3. What only Klaudia can supply

### 3A. Blocks launch (Speaking page)

1. **Starting fee** for the price line, and **group-size limit** for workshops (`content/pages/speaking.yaml`).
2. **Testimonial credits.** Can Marianna, Dina and Delphine be credited with a job title or organisation? Confirm the event was Speak & Shine (`content/testimonials.yaml`).
3. **Formats and lengths.** Confirm or correct the formats table, and whether you can supply bulk book copies and at what price (`content/pages/speaking.yaml`).
4. **Employer.** Can the site name the Science Museum Group (D8)? Does paid speaking need a conflict-of-interest declaration?
5. **The research behind each talk**: one main named model per talk, then confirm or swap my suggestions (D24).
6. **Answers to the six buyer questions**: tailoring, travel, technical needs, recording, lead time (`content/pages/speaking.yaml` → `faq`).
7. **Videos.** Upload the 8-minute Speak & Shine showreel and the three testimonial videos to YouTube (unlisted is fine), with captions, and paste the IDs into `content/pages/speaking.yaml` and `content/testimonials.yaml`. Until then, the video boxes show a poster photo and a note.

### 3B. Blocks launch (other pages)

8. **Photo credit and licence** for the Speak & Shine shoot, for the Press downloads (`content/pages/press.yaml`). Please also send the original photo files; the current ones are web-sized copies.
9. **Where the hello@ email is hosted** (Google Workspace, Microsoft 365, Squarespace, or your domain registrar). This is the biggest risk in the switch-over: the email settings must be copied exactly before the domain moves.
10. **Privacy notice.** Read it once; confirm the trading name, ICO registration and the two-year retention period (`content/pages/privacy.md`).

### 3C. Doesn't block launch

11. **Your own words for the About story**: one or two lines on the sharks or the panto, and why you started the podcast (`content/pages/about.yaml`). I haven't written these for you.
12. **Approve the 239 topic tags** (D7) and the 26 A–Z lines (D15).
13. **Speaking history dates**: Mishcon de Reya, Big Retreat Cambridgeshire, UEL, Springboard. And what were "The Heat" and "The Fix" (their logos are on the current Speaking page)? (`content/venues.yaml`)
14. **Conflict to settle: UPEACE.** The brand guidelines say "Global Happiness Summit 2025"; the current site links to Gross Global Happiness, March 2026. Which is right? Then update the `my-brand` master in Dropbox too.
15. **Sarah Rozenthuler's credential** line, the **Best Magazine** headline, and the **year of the Happiful and Caterer.com** pieces.
16. **Apple Podcasts and Spotify show links** (`settings.yaml`). Until then those buttons go via podfollow, which works but is one extra step for listeners.
17. **The e-book PDFs**, exported from Squarespace into `public/downloads/` (`content/resources.yaml`). Then add the bonus link to your Substack welcome email (D11).
18. **Flourish at Work**: two or three sentences on what the book will cover (`content/pages/flourish.yaml`).
19. **January webinar**: free or paid? (`content/events.yaml`)
20. **Podfollow, Captivate, Substack, LinkedIn, Instagram, Collective Ink**: after launch, check each links to the new site.
21. **Rename the early "& Happiness" episodes in Captivate** when you have a spare hour (D16). Some older show notes also use words the brand now avoids ("transformative", "proven", "what science says"). They're your published notes, so I've left them as they are. Fix the most-listened ones first.
22. **The e-book title** *Build One Life-Changing Habit in 10 Days* uses "life-changing". It's your own wording, so it's allowed, but consider a calmer title when you next revise it.

---

## 4. Set-up steps for going live

Ben's jobs unless they say Klaudia. In this order:

1. **Klaudia:** create a Netlify account in your name, then connect it to this GitHub repository. Build command and folder are already set in `netlify.toml`.
2. In Netlify, turn on **form notifications** to hello@thehappinesschallenge.co.uk for all three forms.
3. Create a **build hook** in Netlify and save it in GitHub as the secret `NETLIFY_BUILD_HOOK`. The site then rebuilds every Thursday morning (new episodes, past events). Weekly, not daily: each rebuild costs 15 of the free plan's 300 monthly credits. (Changed 13 Nov 2026.)
4. **Klaudia:** create the free **Umami** account and paste the website ID into `settings.yaml` (D4).
5. Test every form end to end on the Netlify preview link. Test on an iPhone, an Android phone and a laptop.
6. Before touching the domain, **write down every current DNS record**, above all the email (MX) records. Then point the domain at Netlify, keeping the email records exactly as they are. Check the padlock shows.
7. Check a sample of redirects (a series page, an old episode page, `/store`, `/webinars`).
8. Submit `https://thehappinesschallenge.co.uk/sitemap-index.xml` to Google Search Console and Bing Webmaster Tools. In Search Console, look for any old addresses Google knows that aren't in `content/legacy-urls.txt`, and add them.
9. Keep Squarespace running for 30 days as a fallback, then cancel it. Export the e-book PDFs and past form submissions first.

---

## 5. Phase 2 (after launch)

- Media kit PDF (the Press page shows a download button as soon as a file is added in `settings.yaml`).
- A sample chapter, if Collective Ink allows it.
- Per-page share images in the guest-feature layout (every page uses one branded image for now).
- Turnstile spam check, if spam gets through (D2).
- An SVG version of the logo, if one exists.
- Test Advent Pro body text on a phone in week one. If it tires the eye, increase the size or weight, rather than changing the font.

---

## 4. Klaudia's website review (done 19 December 2026)

Every item in the review has been made. What changed, and what it replaces above:

- **Header:** logo and menu are bigger.
- **About:** the story is now Klaudia's own words (closes gap 11). MCIPD removed (replaces D12). Day job reads "Learning and Development Manager at the Science Museum Group in the UK". "Three ways in" is now "Three ways to learn more".
- **Footer:** © 2027 on every page. It moves on by itself in 2028.
- **Podcast:** "Since 2020 · Over 240 episodes" (worked out from the feed, rounded down to the ten below, so it stays true). "Rated 5★ on Spotify" replaces the Apple rating (`settings.yaml` → `spotify_rating`). "Find an episode" shows 6 episodes, then "Load more". "New here? Start with these" is replaced by the themed campaigns from the archive, with a "Browse past series" link (replaces D20).
- **Podcast links (closes gap 16):** the old podfollow link now just bounces to the old Squarespace homepage, which is why the buttons weren't working. The Apple Podcasts and Spotify buttons now go straight to the show, and "Other apps" goes to Captivate's listen page.
- **Episode tags:** new episodes weren't getting tags because tagging only ran when someone typed `npm run topics:suggest`. Now any episode not in `content/episode-topics.yaml` is tagged automatically at each build. #240–#244 are tagged by hand and waiting for approval with the rest (D7).
- **Book:** new one-line description; "Featured in" band (Happiful, The Sunday Mirror, Best Magazine, Chat Magazine, Kin Magazine, Hoxton Radio); Step 1/2/3 labels removed; the free-bonus section is replaced by the book description next to the photo of Klaudia holding the books (replaces D11); the flat-lay book photo sits beside "Get your copy"; the 26 entries are now the real chapter titles (closes D15); nine endorsements; 17 reader reviews from the two review tours (6 shown, the rest under "More reader reviews").

Still open from the review:

- **"Featured in" logos.** The band shows the outlet names. To show logos, drop the files into `src/assets/featured/` and add each file name in `content/pages/book.yaml`.
- **Sarah Rozenthuler's credential line** (still a gap on the Book page).
- **Three small edits to the book description** for the house style: "fulfilment" (British spelling), "award-winning" taken out, and "achieve genuine positive transformation in your life" changed to "make real, positive changes in your life". Change them back in `content/pages/book.yaml` if you'd rather keep the original.
- **One-line description:** added "a" ("and a practical habit to try").

### Second round of review changes (19 December 2026)

- **Podcast:** "Rated 5★ on Spotify and Apple Podcasts" (Apple Podcasts UK showed 5.0 from 31 ratings on 19 Dec 2026; `settings.yaml` → `podcast_rating`). Themed campaigns now open in place to list their episodes, and they've been taken off the archive page, which now holds the series only. Old Squarespace campaign addresses now redirect to the Podcast page.
- **Book:** the praise section no longer shows initials circles, or Achor and Raghunathan (they're quoted beside the cover). Sarah Rozenthuler's credential is filled in. Klaudia gave her book as "Now We Are Talking: Empowered by Purpose"; those are two separate books, *Now We're Talking* (Pearson, 2024) and *Powered by Purpose* (FT Publishing), so the line names both.
- **Highlights:** key phrases in every endorsement and testimonial are highlighted with a light Sunshine Yellow pen stroke, on the Book, Home and Speaking pages. To change one, move the `==double equals==` around the words in `content/endorsements.yaml` or `content/testimonials.yaml`.

### Speaking page update (29 December 2026)

Requested by Ben after a review of the speaking assets in Drive:

- **Testimonials:** Faye Watkins (The Richmond L&D Forum) leads, with permission. Her quote also replaces Marianna's on the Home page and the one-pager. Marianna, Dina and Delphine each have a space for their video.
- **Talks:** "The research behind it" removed (closes the research gaps, 3A item 5 and D24). Titles unchanged. The five drivers are now named: fairness, autonomy, belonging, purpose and mastery (from the Mishcon transcript).
- **Formats:** "Short talk, from 8 minutes" added, with two Richmond photos.
- **In conversation at Mishcon de Reya:** new feature. The clip needs Mishcon's permission first.
- **Interactive workshops:** new feature under Mishcon, with the Gross Global Happiness (UPEACE) video and a workshop idea based on the five-driver scoring exercise.
- **Enquiry form:** cut from twelve fields to four (name, work email, organisation, about the event). The privacy notice matches.
- **15-minute call:** new box beside the form. Paste the booking link into `settings.yaml` → `speaking_call`.
- **"Recent and upcoming talks"** is now **"Previous talks"**. Dates still to come for several (3C item 13).

Still needed: YouTube IDs for the showreel, three testimonial videos, Mishcon clip and Gross Global Happiness video; the booking link; talk dates; job titles for the three first-name testimonials.

### Website updates from Klaudia and Ben (29 December 2026, second batch)

- **Newsletter:** no longer weekly, so "Sunday" and "weekly" are gone everywhere. Standard line: "Join over 2,400 readers to receive regular insights on the science of happiness."
- **Events page removed.** The next webinar, with its Eventbrite button, is on the Home page. Old `/webinars` links go Home.
- **Flourish at Work removed:** page, form, thank-you page and footer link (replaces D21).
- **Reply time** is now two working days everywhere (replaces D13).
- **Free resources:** *Build One Life-Changing Habit in 10 Days* comes first; the 26 micro-habits are labelled "Add-on". Downloads are counted in Umami as `resource-download`, with the guide's title. PDFs still to come.
- **Press:** no photo credit needed, licence confirmed. Blazer portrait swapped for the red mug one. Best Magazine (2026), Happiful (2022 and 2023) and Caterer.com (2021) filled in.
- **Privacy:** self-employed, two-year retention confirmed. ICO registration still to check.
- **Home:** proof strip reads "The Alphabet of Happiness endorsed by Shawn Achor".
- **Speaking:** three book launch photos added. Klaudia confirmed the photographer's licence and guests' consent.
- **To do in the `my-brand` master:** it still says Best Magazine 2025; Klaudia says 2026.

### Guides and dates (30 December 2026)

- **Free guides added.** Page backgrounds were compressed so the downloads are quick (51 MB to 6.5 MB, and 3.4 MB to 0.9 MB). Text, links and pictures are unchanged. Keep the full-size originals for printing.
- **UPEACE is dated March 2026**, from the film folder, the speaker reel and the event page. The `my-brand` master still says 2025.
- **Videos added.** The speaker reel, three testimonials, the Mishcon clip and the University for Peace workshop clip play from the site itself (`public/videos/`), so there is no YouTube branding. Unlisted copies are on the Happiness Challenge YouTube channel. The reel is the version with improved sound (30 Dec). Volumes were evened out. Captions are the `.en.vtt` files, for Klaudia to check. The reel has its own subtitles in the picture. Ben confirmed permission for the Mishcon footage.
- **Press photos.** Klaudia chose two new portraits (blue jacket; book and mug) to replace the red mug and yellow armchair ones. The book and mug file is only 756 × 1134, so ask her for the original before anyone needs it in print.
- **Testimonial credits.** Marianna, Dina and Delphine attended Speak & Shine and we don't have job titles, so each is credited as "Audience member" (Ben).
- **Guide figures.** The "40% of our happiness" line stays for now (Ben). To revisit later.
- **Previous talks.** Unknown dates removed: Mishcon de Reya, Big Retreat Cambridgeshire, University of East London and Springboard show without one. The Heat and The Fix are gone from the list and the logo row (Ben).
- **15-minute call.** Klaudia's Google Calendar booking page is linked beside the enquiry form, with a short note in the privacy notice.
- **Home page boxes.** Podcast, book and newsletter boxes are now the same height, each with a picture. Faye Watkins' full quote is used on Home; the one-pager keeps the short version.
- **Talk dates from Ben.** Mishcon de Reya and University of East London, November 2026; Big Retreat Cambridgeshire, September 2026. The list is back in newest-first order. Only Springboard has no date.
- **The Heat and The Fix are back** in the talks list and the logo row, both dated September 2025 (Ben). What Klaudia did at each is still to come.
- **Home photo.** Klaudia chose the laughing portrait (February 2026 shoot, 0213) for the top of Home, so it no longer repeats the Speaking page's stage shot.
- **Free resources.** "Free bonus for book buyers" line removed.
