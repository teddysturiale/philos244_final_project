# Final Project Outline: *Inevitable, Inc.* (working title)
PHILOS 244 · Public Philosophy Final Project · **Solo** · Format: satirical website
*Due: Monday, Dec 7, 2026*

---

## 0. Current Status & Handoff
*This section is kept up to date after every commit and every finished build step, so a new Claude session can pick up from here. Read it first.*

**Last updated:** Mon Dec 7, 2026 (about 4:50 pm)
**Current step:** Site content complete (`cc31368`); zip backup and grader instructions made (`454de64`). Site is live at https://teddysturiale.github.io/philos244_final_project/ and verified. Left: Teddy uploads the zip and HOW_TO_VIEW.txt to Canvas with the live link in the comment. **Due today (Mon Dec 7).**
**Completed:** steps 1–3; step 4 done (Days 1–6); step 5 done; step 6 done (real quotes verified); step 7 done

### Where everything lives
| What | Where |
|---|---|
| Project folder (on Teddy's Mac) | `~/Documents/PHILOS244/philos244_final_project/` (in a device shell: `$HOME/mnt/PHILOS244/philos244_final_project`) |
| Git repo | Same folder, branch `main`. Remote `origin` = `github.com/teddysturiale/philos244_final_project` (public since Dec 7) |
| Live site | https://teddysturiale.github.io/philos244_final_project/ (GitHub Pages from `main` / root) |
| Copy deck (all site text) | `copy/copy-deck.md`. Teddy writes here, using `[[buzzword\|translation]]` for the translator and `^1` + a numbered **Fine print** list for footnotes |
| This outline | Two copies, kept identical: `planning/Final Project Outline.md` in the repo **and** `claude/Final Project Outline.md` in the Claude Project |
| Site files | `index.html`, `css/styles.css`, `js/main.js` in the project folder. All seven days have layouts. All seven days have copy, and the Day 7 colophon has the sources, AI-use disclosure, contribution statement and author line. No placeholders left |

### Working rules
- **Update this outline** (both copies) after every commit and every finished step: status block, Build Plan table and Progress Log.
- **Commit messages:** no Claude session links ever; no "Co-Authored-By: Claude" line unless Teddy explicitly asks in that request.
- **Commit identity:** Teddy Sturiale <tedsturialejr@gmail.com> (set in the repo's local git config).
- **Pushing:** Claude commits locally; Teddy pushes from his Mac (the device shell can't sign in to GitHub). Pushed through `74e2d68` or later as of Dec 7 (Teddy to confirm).
- **Getting Teddy's copy:** Teddy drafts in a Google Doc on his **wisc.edu** Drive, which is *not* the Drive connected to Claude. He pastes the text into chat (or downloads it as .txt into `PHILOS244`). Text copied from the rendered site arrives without translations and with line breaks after each buzzword; keep the existing translations unless he says otherwise.
- **Deleting files:** the device shell needs Teddy's approval to delete files in PHILOS244 (git needs it for lock files); it's granted per session. **Ask for it before the first commit of a session.** Without it, a commit succeeds but leaves `.git/HEAD.lock` and `.git/objects/maintenance.lock` behind, which break Teddy's next git command until they're removed.
- **Division of labor:** Teddy writes all copy, jokes, translations and design calls; Claude builds layout, mechanics and drops the copy in. Don't write the satire for him. *Exception (Dec 2):* at Teddy's request, Claude drafted a stand-in Day 1 letter and site-wide lines so the prototype shows the tone. They're marked "DRAFT (Claude stand-in, replace)" in the copy deck. If any of that wording survives, the AI-use disclosure has to say so.
- **Copy goes in by hand (decided Dec 2):** Claude places the copy deck's text into `index.html` by hand, converting `[[buzzword|translation]]` to `<span class="hype" data-tr="translation">buzzword</span>` and `^1` to a fine-print footnote. No converter script, because the site must open by double-clicking `index.html` (browsers block a page from loading a separate local file). **The copy deck is the master:** Teddy edits there first, and Claude carries every change over so the two never disagree.
- **Swap test for translations:** the Translate switch drops each translation straight into its sentence, so the sentence must still read correctly with the translation in place. Bracket the neighboring word if needed (`[[the event horizon|…]]`). The script capitalizes a translation automatically when the buzzword starts with a capital.
- **Dropping copy into Days 2–6:** replace each bracketed `.ph` placeholder with Teddy's text **and remove the `ph` class** (it makes text gray and italic). Delete unused optional slots (4th Fear → Fix pair, 4th tier). Move `is-featured` + the "Most popular" badge to the tier Teddy picks. Status pills use `pill--shipped`, `pill--delayed`, `pill--review`. Real-or-Satire cards set `data-answer="real|satire"`; real ones keep the `.rs-source` line with speaker, source, date and link, satire ones don't. Score messages go in the `.game` element's `data-msg-high/mid/low` attributes (thresholds 80% and 50%). Add a footnote ref (`<sup class="fn-ref"><a href="#dN-fn-1" id="dN-ref-1">1</a></sup>`) for each fine-print note. UI microcopy that is Claude's default and Teddy can change: "How it works," "Choose plan," "Most popular," "Internal" stamp, "Status & changelog," "Real"/"Satire," "Correct./Not quite. This one is…," "You scored X/N.," "Play again."
- **Checking the page:** before committing, Claude screenshots the site in the cloud workspace (Playwright + Chrome) at desktop and phone sizes, with Translate on and off, plus a print-to-PDF. Fonts differ there; on Teddy's Mac headlines render in Didot.
- **Verify file copies:** when copying a file from the cloud workspace to the Mac, check the checksum (`md5sum`) on both sides before committing. Re-uploading an edited file under the same name once delivered a stale older version; uploading under a fresh filename fixed it.

### Next actions
1. **Teddy:** push the latest commits. Say whether to keep or replace the site-wide stand-ins (tagline, waitlist button, footer boilerplate, legal line). Optionally: trim Day 7 toward 300–400 words (now ~510), and either use Browne & Watzl in the text or drop it from Sources.
2. **Claude:** as each day arrives, put it in the copy deck, drop it into `index.html` (see "Dropping copy into Days 2–6"), run the swap test, check desktop/phone/print, commit, update this outline.
3. **Then:** build the Day 7 page from Teddy's text, final test (step 8), decide hosting and publish, zip backup (step 9).

### Design calls for Teddy to confirm
- **Company footer placement:** the in-character footer (boilerplate, legal line, disclaimer, "About this project") sits between Day 6 and Day 7, as the end of the "company site." That keeps the closing question as the last thing on the page.
- **Translate switch look:** buzzwords flip to the translation in a gold highlight. With Translate on, hovering a highlight shows what the company originally said ("They said").
- **Fine print style:** numbered asterisks (`*1`) on the claim, tiny gray notes at the bottom of each day.
- **Phones:** the "Join the waitlist" button hides below 400px wide (Day 7 is still in the menu).

---

## 1. The Project at a Glance

| | |
|---|---|
| **What** | A fake AI startup's "Launch Week" website that sells you on not thinking, then pulls back the curtain |
| **Topic** | The hype rhetoric of AI startups and frontier labs, and how it sells cognitive outsourcing |
| **Medium** | A single-page interactive website with a hype translator, fine print, a Real-or-Satire game and a final unmasking |
| **Audience** | General public, no philosophy background needed |
| **Deliverable** | Live link (GitHub Pages or Netlify, decided later) + zipped site folder as a backup + AI-use disclosure |
| **Who** | Teddy (solo). Claude helps with code. |

**The pitch in one paragraph.** Visitors land on the polished launch site of *Inevitable, Inc.*, a startup announcing its flagship product, *Mindless™*. Across six "days" of launch content, the company does what real AI companies do. It describes a superhuman future that is coming whether you like it or not, then sells you the product that saves you the effort of thinking your way through it. A "Translate" switch turns every buzzword into plain English, and the fine print quietly admits what the ads won't. A Real-or-Satire game shows how hard it is to tell the parody apart from what real companies have actually said. On Day 7, the site drops the act and asks the visitor the question the whole site has been circling.

### How it meets the rubric

| Criterion | How the project meets it |
|---|---|
| **Philosophical substance** | One clear target (hype rhetoric that sells cognitive outsourcing) and one clear question left with the audience (Section 2). The unmasking ties it to course ideas on offloading, dependence and autonomy. |
| **Accessibility** | Humor pulls people in. The translator explains every buzzword in plain English. The unmasking is short and jargon-free. |
| **Effort, creativity & aesthetics** | A complete fictional brand, original satire copy, interactive mechanics that *do* the critique (the translator toggle), and a real-quote game. Nothing a single prompt could produce. |
| **Individual contributions** | Solo project. The disclosure states that the concept, copy, jokes, translations and design decisions are Teddy's, and that AI assisted with coding (and anything else it helps with). |

---

## 2. The Topic We're Attacking

### The target
The rhetoric AI startups and frontier labs use to talk about their products: blog posts about superintelligence, "new frontiers," "the takeoff has started," launch videos promising a transformed world. The project goes after the *pitch*, not the technology itself.

### Thread 1: The Prophecy
Companies speak in hyperbole about an AI-filled future that is arriving, that is inevitable, and that we all must prepare for. The message underneath is that the world is about to outgrow your mind.

### Thread 2: The Product
The same companies sell tools that save us the effort thinking requires: reading, writing, planning, imagining and deciding, done *for* you.

### How the threads connect
The prophecy creates the problem, and the product sells the fix. First you're told the future is superhuman and you won't keep up. Then you're offered a subscription so you don't have to try. The site's structure follows that funnel, from manifesto to product to "fear → fix" to pricing.

**Overpromise, underdeliver.** The pitch promises superintelligence. What arrives is often less impressive, sometimes literally people behind a curtain (Builder.ai). Meanwhile the habit of handing off your thinking stays with you.

### The salvation pitch (Teddy's framing)
AI startups sell their product as protection from an inevitable future, the way a cult sells its beliefs as the only way to snatch salvation from the jaws of damnation. The structure is the same. First comes the prophecy (the end times are coming, and they can't be stopped). Then comes the fear of being left behind. Then comes the offer of salvation, available only through what the prophet happens to be selling. "Prepare for what's coming" does the same work as "repent before it's too late."

- **Where it can show up in the campaign:**
  - **Day 1 Manifesto:** write the founder's letter in a quasi-scriptural cadence (prophecy, the faithful, those who will be left behind).
  - **Day 3 Fear → Fix:** each pair works as a tiny sermon, damnation on the left and salvation on the right.
  - **Day 4 Pricing:** tiers as levels of salvation, with the top tier for the truly devoted.
  - **"Day 7" unmasking:** the creation-week joke becomes deliberate ("on the seventh day…").
  - **Unmasking:** one plain line naming the parallel.
- **Keep it fair:** the comparison is about the *structure of the pitch* (prophecy → fear → salvation through the product), not a claim that AI companies are literally cults.
- **Supporting material:** commentators have made a similar observation about real posts. Nieman Lab and Mashable coverage of Altman's "The Gentle Singularity" (June 2025) both described it as almost religious. Worth citing in the unmasking if you use the parallel (verify the exact wording first).

### The question the audience leaves with ✅
> **"When a company tells you the future won't need your thinking, ask who's selling the replacement."**

It goes on the Day 7 unmasking page, set large, as the last thing the visitor reads. *(Alternates considered: "If the future is so inevitable, why do they need to sell it this hard?" and "What do you lose when you're convinced your own mind isn't enough?" Either could work as a secondary line.)*

### What the project is *not* saying (keeps it fair)
- Not "AI is useless" or "never use AI."
- Not "all offloading is bad." Writing, calculators and search all offload cognition, and Socrates worried that writing would ruin memory.
- The target is the *rhetoric* that pushes people from using a tool to depending on it. The honest alternative is **cognitive sustainability**: use tools in ways that still keep your own abilities working.

### Course connections (for the unmasking, kept light)
- **Cognitive Outsourcing slides**
  - What can be outsourced: reading, writing, planning, imagining, thinking. These are literally Mindless™'s feature list.
  - Social and economic pressure raises cognitive demand, and higher demand drives offloading. Hype manufactures that pressure.
  - Assistance → substitution → dependence.
  - Evidence on memory and ownership: users struggled to recall or quote their own AI-assisted essays.
  - Cognitive debt vs. cognitive sustainability.
- **Risko & Gilbert (2016):** our judgments of our own abilities can be wrong, and they shape how much we offload. Hype targets exactly those self-judgments.
- **Browne & Watzl (2026):** a market can undermine the autonomy that is supposed to justify it.
- **Socrates on writing** (*Phaedrus*): the classic "new technology will rot our minds" worry, which the unmasking should acknowledge.

### Real-world material bank
*Use in the Real-or-Satire game. Re-check every quote word for word against the primary source before publishing, and keep each one short.*

| Material | Source | Notes |
|---|---|---|
| "We are past the event horizon; the takeoff has started." | Sam Altman, "The Gentle Singularity," blog.samaltman.com, June 10, 2025 | Opening line. The same post also claims ChatGPT is already more powerful than any human who has ever lived (pull the exact wording when verifying). |
| "Developing superintelligence is now in sight." | Mark Zuckerberg, "Personal Superintelligence," Meta, July 30, 2025 | The letter's framing is "personal superintelligence for everyone." |
| "a country of geniuses in a datacenter" | Dario Amodei, "Machines of Loving Grace," Oct. 2024 | **Fairness note:** he also says this could be 1–2 years away *or considerably further out*. If you use the quote, don't present it as a firm prediction. |
| Builder.ai marketed its AI as able to build software "as easily as ordering pizza" | Reported by TechSpot / Bloomberg, May 2025 | The work was largely done by roughly 700 human engineers. A 2022 internal memo reportedly told staff to keep human labor out of the story. Great for the "behind the curtain" fine print. |
| Friend's $1M+ NYC subway campaign for an AI companion pendant, widely defaced by riders | NYT, TechCrunch, Business Insider, Sept.–Oct. 2025 | A real precedent for an AI ad campaign colliding with public backlash. Optional mention in the unmasking. |

**Rules:** no invented quotes attributed to real people anywhere on the site. Real quotes appear *only* in the Real-or-Satire game, with sources shown.

---

## 3. The Medium

### Concept
The site *is* the company. Everything stays in character (copy, design, legal footer) until the unmasking. Visitors should be half-convinced for the first scroll.

### Brand ✅
- **Company:** *Inevitable, Inc.* (the name is Thread 1)
- **Product:** *Mindless™* (the name is Thread 2)
- **Name overlap:** real AI companies use similar names (Inevitable AI Group, and several AI apps called "Mindless"). Since only the professor will see the site, a disclaimer in the footer and on Day 7 covers it: *"Inevitable, Inc. and Mindless™ are fictional. This site is satire and is not affiliated with any real company or product."*

### Structure ✅
- One scrolling page laid out as **Launch Week**: Days 1–6 are the campaign, and **Day 7 is the unmasking**, a deliberate creation-week joke that fits the salvation framing ("and on the seventh day…").
- Everything is visible from the moment the site loads. Nothing is time-locked.
- A sticky day menu (Day 1 … Day 7) lets a grader jump around or read straight through.

### Signature mechanics
1. **The hype translator (main layer)**
   - Buzzwords get a subtle dotted underline. Hovering (or tapping on mobile) shows a plain-English translation.
   - A global **"Translate"** switch flips every buzzword on the page at once, turning the whole campaign from pitch into plain English. This is the centerpiece moment, and it lets a grader see every translation without hovering.
2. **Fine print (secondary layer)**
   - Small asterisks on selected claims, with tiny gray disclaimers at the bottom of the ad. They're a little too long and a little too honest.
   - Use on a few ads, where a footnote is funnier than a translation.
3. **Real or Satire?** Interactive cards. Visitors guess, then the answer, source and date are revealed. A running score adds to the fun.
4. **The unmasking.** The brand styling falls away into a plain, sincere page.

### Site-wide elements
- Header: logo, tagline, "Join the waitlist" button (it goes nowhere, or to the unmasking).
- Sticky Launch Week menu and the Translate switch.
- Footer: fake company boilerplate, "© Inevitable, Inc. All futures reserved," a fake legal line, the fictional-company disclaimer, plus a small "About this project" link for anyone who wants it early.

### Visual identity ✅ "Sunrise over the event horizon"
The frontier-lab aesthetic is the thing being satirized, and this version doubles as heavenly imagery for the salvation framing.
- **Palette:** near-black night sky fading into an amber and rose dawn glow, with faint stars.
- **Type:** huge, thin, elegant serif headlines; a clean sans-serif for body text.
- **Mood:** reverent, calm, cosmic. Lots of empty space, slow fades, light breaking over a horizon line.
- **Day 7 contrast:** the unmasking drops all of it for a plain white page with ordinary type, so the shift itself feels like the lights coming on.

### Technical plan
- Plain HTML, CSS and JavaScript with no libraries, built in `PHILOS244/philos244_final_project/` on Teddy's Mac.
- All copy lives in `copy/copy-deck.md`, so you write without touching layout code. Claude places it into `index.html` by hand (see Working rules).
- No web fonts, so it works offline. Headlines use Didot on Macs and fall back to Palatino or Georgia elsewhere.
- Works on phones, works offline, and has a print layout that shows translations inline (so you can export a PDF backup).
- **Git from day one:** the repo is created when the project folder is set up (Build Plan step 2), and changes are committed as each piece lands (template, prototype, each day's copy, revisions). The history shows the project developing over the week no matter where it's hosted. Hosting (GitHub Pages or Netlify) is decided at the end, plus a zipped folder as a backup.

### Who does what

| Teddy | Claude |
|---|---|
| Concept, brand names, question wording | Page layout and styling to Teddy's direction |
| All ad copy, jokes, testimonials, pricing tiers | Translator, toggle and fine-print mechanics |
| Every buzzword → translation pair | Real-or-Satire game logic |
| Fine print | Dropping the copy into place, testing, print layout |
| Real-or-Satire selection (and verifying quotes) | Help setting up git and hosting |
| Unmasking text, AI-use disclosure, final design calls | |

---

## 4. Campaign Outline: Launch Week

*For each day: what it pokes at, what's on the page, where the translator and fine print go, and what you write. These are directions, not finished copy.*

### Day 1: The Manifesto
- **Pokes at:** the visionary founder's blog post (Thread 1)
- **On the page:**
  - A long-form letter from the founder in sweeping, sunrise language: the dawn of a new age, the world isn't ready, history will remember who prepared.
  - An embedded "slide from our Series A deck" that mocks startup culture: market size of every human brain, a hockey-stick chart, "Why now? Because it's inevitable."
- **Translator:** heavy. This is where most of the grand buzzwords live (abundance, frontier, event horizon, takeoff, humanity's next chapter).
- **Fine print:** on the timeline claim ("superintelligence by next year*").
- **You write:** the letter (~200–300 words), the deck slide, 6–10 translation pairs.
- **Direction:** play it completely straight. The joke is how close it sounds to the real thing.

### Day 2: Meet Mindless™
- **Pokes at:** the product launch (Thread 2)
- **On the page:**
  - Product hero section: "Mindless™ reads, writes, plans, imagines and decides, so you don't have to."
  - Feature cards built from the course's list of what can be outsourced, each sold as a convenience.
  - A "How it works" section that is three steps, all of them "relax."
- **Translator:** medium, on feature language ("frictionless," "cognitive overhead," "unlock your time").
- **Fine print:** on the features (e.g. a quiet note that users may have trouble remembering work Mindless™ did for them).
- **You write:** the hero line, 5 feature cards, the how-it-works steps, 4–6 translations, 2–3 footnotes.

### Day 3: The Future Is Coming
- **Pokes at:** the funnel itself, where fear sells the fix (both threads)
- **On the page:** three or four **Fear → Fix** pairs, side by side.
  - Left panel: a prophecy ("By 2030, the world will move faster than any human mind").
  - Right panel: the product's answer ("Mindless™ moves for you").
- **Translator:** light, so the structure does the work.
- **Fine print:** one footnote on the source of a prophecy ("*Source: our CEO, who sells Mindless™").
- **You write:** 3–4 prophecy/fix pairs.
- **Direction:** this is where the audience should first *feel* the pattern. Keep each pair punchy.

### Day 4: Plans, Pricing & Happy Customers
- **Pokes at:** monetizing dependence
- **On the page:**
  - **Pricing tiers** that think more for you as you pay more (e.g. Free / Plus / Pro / "Inevitable"). The top tier's feature list should be absurd, and can read like levels of salvation.
  - **Testimonials** from clearly fictional customers who are thrilled and can't remember their own work.
- **Translator:** on pricing language ("seamless," "enterprise-grade," "AI-native").
- **Fine print:** heavy here, since pricing pages are where fine print naturally lives (auto-renewal of your dependence, etc.).
- **You write:** 3–4 tiers, 3–4 testimonials, 4–6 footnotes.
- **Direction:** testimonials must be obviously fictional (invented names and situations), never styled to look like real reviews.

### Day 5: Behind the Curtain
- **Pokes at:** overpromise, underdeliver
- **On the page:**
  - A **"leaked" internal memo** (email screenshot or sticky-note style) where the company admits the product is less than promised, a nod to Builder.ai.
  - A cheerful **status page / changelog** where "superintelligence" keeps getting pushed back ("ETA: next quarter") while minor fixes are announced as breakthroughs.
- **Translator:** on corporate damage-control language ("temporary capability gap," "human-in-the-loop," "we're just getting started").
- **Fine print:** on the status page's delivery dates.
- **You write:** the memo (~100–150 words), 4–6 status/changelog entries, 3–5 translations.
- **Direction:** the first crack in the facade. The company is still in character; it just doesn't realize how bad this looks.

### Day 6: Real or Satire?
- **Pokes at:** how indistinguishable real hype has become (Thread 1)
- **On the page:**
  - 8–10 cards, about half real quotes from the material bank and half your own fake Inevitable, Inc. copy.
  - The visitor clicks "Real" or "Satire," then the card flips to show the answer, plus the source and date for real ones.
  - A score appears at the end ("You scored 5/10. That's the problem.").
- **You write:** 4–5 fake quotes that sound as real as possible, and you pick and verify the real ones.
- **Direction:** fairness matters. Use real quotes accurately and in context, and include the Amodei caveat if you use his line.

### Day 7: The Unmasking
- **Pokes at:** nothing. This is the sincere turn ("and on the seventh day…").
- **On the page:**
  - The sunrise styling falls away into a plain white page (the translator switch locks on, or the page visually "peels" to plain text).
  - The fictional-company disclaimer.
  - **What this was:** a short explanation of the satire.
  - **The two threads in plain language:** the prophecy and the product, and how one sells the other.
  - **Why it matters:** offloading → dependence, lost memory and ownership, and pressure manufactured by hype. Brief, citing the course ideas.
  - **The fair point:** offloading isn't new or always bad (Socrates and writing). The alternative is cognitive sustainability, not rejecting AI.
  - **The question** (from Section 2), set large, as the last thing the visitor reads.
  - Sources, the AI-use disclosure, and your name.
- **You write:** all of it, kept to about 300–400 words so it stays public-facing and not an essay.

---

## 5. Writing Kit

### Hype vocabulary (genre words to parody, not real quotes)
frontier · event horizon · takeoff · abundance · inevitable · superintelligence · a new era · humanity's next chapter · democratize · unlock human potential · frictionless · AI-native · 10x · agentic · for the benefit of all humanity · the world isn't ready · the last ___ you'll ever need · we're just getting started

### Translator guidelines
- 3–10 translations per section. Concentrate them where the hype is thickest.
- Keep translations short (under ~12 words), plain and dry. Honest rather than mean.
- Vary the jokes so not every translation is "they want your money."
- The translations together should quietly tell the real story (dependence, pressure, overpromising).

### Fine print guidelines
- 1–3 footnotes per ad, max. A few great ones beat many okay ones.
- Write them like real disclaimers: passive voice, oddly specific, slightly too long.

### Tone
Deadpan. Never wink at the audience before the unmasking. The site should feel like it was made by a company that believes every word.

---

## 6. Build Plan

*Commit to git after each step.*

| # | Target date | Step | Owner |
|---|---|---|---|
| 1 | Tue Dec 1 | ~~Pick visual identity, brand names, question, day count~~ ✅ | Teddy |
| 2 | Tue Dec 1 | ~~Set up project folder + git repo; build the copy template~~ ✅ (commit `a0e5e1f`, pushed) | Claude |
| 3 | Wed Dec 2 | ~~Prototype the Manifesto section (look, translator, toggle)~~ ✅ built (commit `e2fa005`); Teddy reviewing | Claude, Teddy reviews |
| 4 | Wed Dec 2 – Fri Dec 4 | Write copy for Days 1–6 in the template (about two days per evening). *In progress: Day 1 letter revised (`f40a5d5`); Day 2 done (`19c60a3`); Day 3 done (`87538e4`); Day 4 done (`d3838ec`); Day 5 done (`58e36cb`); Day 6 done (`5b6046b`). ✅* | Teddy |
| 5 | Thu Dec 3 – Sat Dec 5 | Build the full site and drop the copy in as each day is written. *Layouts for Days 2–6 built with placeholders (`a1084ba`); copy goes in as it arrives.* | Claude |
| 6 | Fri Dec 4 | ~~Pick and verify Real-or-Satire quotes against primary sources~~ ✅ (`5b6046b`; Claude pulled and verified, Teddy chose) | Teddy |
| 7 | Sat Dec 5 | Write the Day 7 unmasking and AI-use disclosure. *Unmasking done (`9b9d1ec`); disclosure done (`cc31368`).* ✅ | Teddy |
| 8 | Sun Dec 6 | Test on desktop, phone and print-to-PDF; revise | Both |
| 9 | Sun Dec 6 | Decide hosting, publish, make zip backup. *Hosting: GitHub Pages (Teddy's choice). Zip done: `PHILOS244/Sturiale_PHILOS244_Final_Inevitable_Inc.zip`.* | Teddy (Claude helps) |
| 10 | Mon Dec 7 | Buffer for last fixes; submit link + zip + disclosure | Teddy |

---

## 7. Open Decisions
- [x] Brand names: keep *Inevitable, Inc.* / *Mindless™*, with a fictional-company disclaimer in the footer and on Day 7
- [x] Audience question: "When a company tells you the future won't need your thinking, ask who's selling the replacement."
- [x] Visual identity: "Sunrise over the event horizon"
- [x] Day count: Days 1–6 campaign + Day 7 unmasking (Day 5 "Behind the Curtain" added to fill the week)
- [x] Hosting: GitHub Pages (decided Dec 7). Before going public: 2FA on the GitHub account, check collaborators, ruleset on `main` blocking force pushes and deletion, optional features off, leave Actions on. Teddy knows commits show his gmail and that planning/copy files become public.
- [x] Due date: Monday, Dec 7

---

## 8. Progress Log
*Newest at the bottom. One line per commit or finished step.*

- **Tue Dec 1:** Concept, topic and format settled; all open decisions made except hosting (step 1 ✅).
- **Tue Dec 1:** Created `philos244_final_project` with the copy deck template, README, .gitignore and this outline; git repo initialized and pushed to GitHub (`a0e5e1f`). Step 2 ✅.
- **Tue Dec 1:** Added the Current Status & Handoff section and this log; synced the repo's outline with the Project copy.
- **Wed Dec 2:** Decided to place copy into the site by hand instead of using a converter script; the copy deck stays the master.
- **Wed Dec 2:** Built the Manifesto prototype (`e2fa005`). Sunrise hero, sticky Launch Week menu, Translate switch, hover/tap translator, fine print, Series A slide with a hockey-stick chart, Days 2–6 placeholders, plain-white Day 7 with the closing question, in-character footer, phone layout and a print layout that shows translations inline. Day 1 uses a marked Claude stand-in draft at Teddy's request. Checked at desktop, phone and print. Step 3 ✅ (pending Teddy's review).
- **Sun Dec 6:** Teddy pushed `e2fa005` and `ed1e68b`.
- **Sun Dec 6:** Swapped in Teddy's revised founder letter (`f40a5d5`). New lines in paragraphs 2 and 5 and a new "People dislike what they don't understand…" paragraph; buzzwords, translations, benediction, signature and slide unchanged. Copy deck note updated to say which Day 1 copy is still Claude's stand-in. Step 4 started.
- **Sun Dec 6:** Teddy pushed through `ee8187c` and confirmed he'll finish all of Days 2–7. Sent him the copy checklist for Days 2–6.
- **Sun Dec 6:** Built the Days 2–6 layouts with bracketed placeholders (`a1084ba`). Day 2 product hero, feature cards and how-it-works steps; Day 3 Fear → Fix pairs; Day 4 pricing tiers (featured tier with badge) and testimonials with initial avatars; Day 5 leaked memo as an email card and a status page with colored pills; Day 6 Real-or-Satire game with live score, verdicts, sources, final score message and Play again. Checked desktop, phone (no sideways overflow) and the game logic end to end.
- **Sun Dec 6:** Teddy pushed through `f112718`. Added Teddy's Day 2 copy (`19c60a3`): "Meet Mindless™," hero "Thinking, Thought.," five feature cards (ReadLess, MouthFull, etc.), steps Install / Open / Absolve, 4 translations, 2 fine-print notes. All translations pass the swap test except the "your true voice" one, flagged to Teddy. Earlier in chat Claude gave Teddy example Day 2 lines at his request, and a few phrasings in his copy match them; Teddy decided those are small and reworked enough to count as his own and don't need to be in the AI-use disclosure (his call).
- **Sun Dec 6:** Applied Teddy's approved Day 2 fixes: "your true voice" translation now "a slight deviation from the mean that we believe suits you" (passes the swap test); card 1 title "State-of-the-Art Literary Digestion."; fine print 1 parenthetical "(Internal weights are not available for public review.)"
- **Sun Dec 6:** Gave Teddy example Day 3 lines in chat at his request.
- **Mon Dec 7:** Teddy pushed through `c86f777`. Added Teddy's Day 3 copy (`87538e4`): title "A Fortress from the Fears of the Future," three Fear → Fix pairs (4th optional pair removed), 1 translation ("left behind"), fine print 1 attached to the first fear (Teddy's note had no marker). Fixed the typo "will replacing" → "will replace." Flagged to Teddy: pair 2's fix "sharper than yours" no longer has a noun to refer to now that the fear says "your job."
- **Mon Dec 7:** At Teddy's request, changed pair 2's fix to "Mindless™ is sharper than you."
- **Mon Dec 7:** Gave Teddy a polished example set for Day 4 at his request; Teddy kept most of it and revised several lines. Added Day 4 (`d3838ec`): "Tiers of Devotion," four tiers (Seeker / Believer / Devoted, most popular / Inevitable, priced "Your undivided attention, billed in perpetuity"), four fictional testimonials with initial avatars, 3 translations, 4 fine-print notes. Added `.tier-price--text` for the long text price. Flagged to Teddy: the "Combats Alzheimer's" line may read as making light of dementia (his call).
- **Mon Dec 7:** At Teddy's request, changed that Inevitable-tier line to "Never forget a thing: Mindless™ remembers your life so you don't have to!"
- **Mon Dec 7:** Gave Teddy a polished example set for Day 5 at his request; Teddy kept the structure and revised translations, two status entries and the title. Added Day 5 (`58e36cb`): title "Eating Where We Build" (Teddy's play on "don't shit where you eat"; Claude said the reference may not read and suggested "We Eat Our Own Dog Food" as an alternative, later replaced, see next entry), leaked memo from Julian Vale with 4 translations, six-entry status page (Delayed / Shipped / Under review pills), 1 fine-print note. Memo styling: room for the "Internal" stamp, fixed label column, translator highlight colors adjusted for the light card.
- **Mon Dec 7:** Brainstormed Day 5 titles with Teddy; he picked "Move Fast and Break Promises" (a twist on Facebook's "move fast and break things"). Swapped it in for "Eating Where We Build."
- **Mon Dec 7:** Claude pulled and verified real quotes from primary sources (Altman "The Gentle Singularity" and "Reflections," Zuckerberg "Personal Superintelligence," Amodei "Machines of Loving Grace," Builder.ai "under the hood" page) and drafted Day 6 at Teddy's request; Teddy asked for full sentences rather than fragments, so every real card is a complete sentence. Teddy rewrote three satire lines. Added Day 6 (`5b6046b`): "Prophet or Parody?", 10 cards (5 real with source links, 5 satire), Amodei timeline caveat and Builder.ai bankruptcy context (with founder's dispute) as reveal notes, score messages. Fixed "bodys'" → "bodies'", added a missing period on card 2, matched Amodei's single quotes to the source. Tested the full game (10/10 answered, score message, links).
- **Note:** builder.ai/under-the-hood is a defunct company's page and may go offline; if it does, swap in an archive.org link.
- **Mon Dec 7:** At Teddy's request, reordered the Day 6 cards (`e9e3afe`) so real quotes aren't all in the left column. Fixed hand-mixed order R R S R S S R S R S: each column has a mix, never more than two of a kind in a row, and the game ends on the satire line "We're delivering the end." Same order on every visit.
- **Mon Dec 7:** Gave Teddy a Day 7 build (claims, premises, course evidence from the Cognitive Outsourcing slides, one model line per part, sources) instead of finished prose, since Day 7 is the graded philosophical core. Teddy wrote Day 7. Added it (`9b9d1ec`) with mechanical edits only: removed a leftover outline line, fixed grammar and typos ("expectation rise" → "expectations rise," "obscolecence" → "obsolescence," "paint… in a corner" → "into a corner," "Firstly" → "First"), "This was evidenced in lecture" → "Studies covered in lecture found," "qualifies" → "validates" (flagged), and replaced Claude's own unverified scaffold claim "Most visitors can't reliably tell…" with "It is hard to reliably tell…". Formatted the sources list with full citations and links. Page layout: opening lede, small section headings, disclaimer, the question set large, then a small colophon (sources, disclosure, author line) below it.
- **Mon Dec 7:** Did **not** put Teddy's AI-use disclosure or contribution statement on the page. His draft said "Every line of text on this landing page was written by me, with proofreading done by Claude," and described the founder letter as only proofread and the founder quotes as pulled by him. That isn't accurate: Claude drafted the Day 1 stand-in (title, founder name, slide, translations, fine print, much of the letter), the site-wide lines, the example sets for Days 2–5 that Teddy largely kept, the Day 6 title/intro/score messages/reveal notes and two satire lines, and found and verified the real quotes. Told Teddy plainly and asked for a corrected version; a dashed placeholder holds the spot.
- **Mon Dec 7:** Teddy added his disclosure to the copy deck himself, without the "every line was written by me" statement, and asked Claude to commit it (`42bfd31`). Two lines still don't match what happened (the founding letter described as only proofread; founder quotes described as pulled by Teddy). Claude proposed minimal corrections. The site page still shows the pending placeholder; the disclosure goes on the page once Teddy settles the wording.
- **Mon Dec 7:** Teddy revised the disclosure: removed the founding-letter-only-proofread and "every line written by me" claims, rewrote the help sentence as "I used Claude to draft example copy, iterate on my work, maintain consistent tonality, and check my grammar," dropped the founder-quotes self-credit, and added "Claude also found and verified the real founder quotes used on Day 6." Put the disclosure and contribution statement (typo "ahve" fixed) on the page under the sources (`cc31368`). No placeholders left anywhere on the site.
- **Mon Dec 7:** Made the submission backup `PHILOS244/Sturiale_PHILOS244_Final_Inevitable_Inc.zip` (outside the repo; `*.zip` is gitignored) with `git archive` from `cc31368`: `Inevitable_Inc_Site/` with index.html, css/, js/, README.md. Checksums match the repo; the unzipped copy opens offline with styles, starfield, Translate and all seven days working. Rebuild it if any site file changes.
- **Mon Dec 7:** Added `HOW_TO_VIEW.txt` for the grader (`454de64`): the live link (expected https://teddysturiale.github.io/philos244_final_project/, to confirm once Pages is on), unzip steps for Mac and Windows, how to open index.html offline, a troubleshooting note, and how to read the site (day menu, Translate switch, hover translations, fine print, Day 6 game, Day 7). Rebuilt the zip with it inside (checksums match), and put a standalone copy next to the zip as `PHILOS244/Sturiale_PHILOS244_HOW_TO_VIEW.txt` so it can be uploaded alongside. **To rebuild the zip:** from the repo, `git archive --format=zip --prefix=Inevitable_Inc_Site/ -o ../Sturiale_PHILOS244_Final_Inevitable_Inc.zip HEAD index.html css js README.md HOW_TO_VIEW.txt`.
- **Mon Dec 7:** Teddy made the repo public and turned on GitHub Pages. The site is live at https://teddysturiale.github.io/philos244_final_project/ (the address in HOW_TO_VIEW.txt, so the zip needs no rebuild). Friends opened it on an iPhone and a MacBook. Claude fetched the live page and confirmed the final version: all seven day titles, the Day 7 AI-use disclosure and contribution statement, no placeholder text. Steps 8–9 ✅. Remaining: Canvas submission (zip + HOW_TO_VIEW.txt + link).
