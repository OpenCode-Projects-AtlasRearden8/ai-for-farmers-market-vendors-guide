# Status

## What was built

A complete beginner manual and local static site for small farmers and food makers selling at weekend markets.

- **Six substantive chapters** in `docs/` (12,227 words total):
  - `00-start-here.md` — weekly rhythm, facts sheet, voice bank, AI privacy rules, the rules-check habit, and five first tasks.
  - `01-stall-signs.md` — sign layers, readability, AI prompts, voice, verification.
  - `02-pricing.md` — batch costs, cash vs. full cost, market positioning, price sheets, monthly review.
  - `03-weather-and-market-day.md` — Green/Yellow/Red weather plans, packing, food-safety temperatures, wind and lightning, checklists.
  - `04-applications-and-food-safety.md` — vendor applications, honest AI drafting, a sample answer, permits and labels, questions for organizers, verification log.
  - `05-newsletters-and-followups.md` — consent-based lists, short newsletters, social posts, product questions, customer concerns, and follow-up templates.
- **Eight follow-up email templates** in `templates/follow-up-emails.md`: thank-you, restock, special order, weather change, missed regular, newsletter welcome, product question, and concern/complaint.
- **Printable resources** in `templates/`:
  - A market price sheet with a second-page batch cost worksheet.
  - A market-day checklist covering the night before through the day after.
- **A generated static site** in `site/`: home page, eight page-style views including six chapter pages and a formatted follow-up page, previous/next navigation, skip links, labeled landmarks, and copies of the printables so local links work offline.
- **A zero-dependency build script** in `tools/build-site.mjs` that turns the Markdown chapters into the static site and adds accessibility features.
- **Offline automated tests** in `test/site.test.mjs` (12 tests) that check content length, topic coverage, required files, the exact LICENSE line, README quality, customer-data and secret scanning, unfinished-section patterns, link resolution, clean HTML rendering, and generated-site accessibility.
- **Project governance files**: `idea.md` quality gate, `README.md`, MIT `LICENSE` with the required copyright line, and this status file.

## How to run it

Requires Node.js 18 or newer. No dependencies, network calls, accounts, keys, or personal data.

```bash
node tools/build-site.mjs
npm test
python3 -m http.server 8000
# open http://localhost:8000/site/
```

You can also open `site/index.html` directly in a browser. To print a resource, open the HTML file in `templates/` and use the browser's Print command.

## Verification results

- `node tools/build-site.mjs` — succeeds; reports six chapters built.
- `npm test` — passes all 12 tests with no network access required.
- Content checks — six chapters, each over 1,200 words, with 12,227 words total across the guide.
- Topic checks — signage, pricing, weather, vendor applications, newsletters, social posts, voice, organizer rules, health-department rules, allergens, follow-ups, and privacy all appear in the guide.
- Link checks — every local Markdown link and every generated HTML `href` resolves to an existing file.
- Privacy checks — no customer email addresses, API-key patterns, or private-key blocks in the content files.
- File checks — README vendor guidance/Usage/credit present; LICENSE has the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`; no workflow files; no unfinished-section markers.
- Rendering checks — generated pages have one body, no raw bold/link/code-fence Markdown, skip links, a main landmark, and labeled navigation.
- Local server check — `python3 -m http.server` returned HTTP 200 for the home page, a start-here chapter, a core chapter, both printables, the follow-up page, and the stylesheet.
- Manual spot-check — home page, chapter navigation, stylesheet, printables, and follow-up page all resolve and display correctly.

## Known gaps

- Food-safety, labeling, and market rules vary by state and market. The guide deliberately tells readers to verify with their organizer and local health department instead of presenting national rules as settled fact.
- The follow-up templates are available as a formatted site page and as a plain Markdown file for copying. There is no email-service integration; the notes are meant to be pasted into whatever email tool the vendor already uses.
- There are no photos or illustrations. The design relies on typography, print-friendly layouts, and plain language so the project stays small, fast, and easy to maintain.
- The AI prompts are written for general assistants, not tied to any one product, and no API integration is included.
- Social-media guidance is platform-neutral because platform rules and features change frequently.
- The project avoids external links on purpose, so readers must find their own local health department and market organizer. The guide gives them the questions to ask.
- The printables are print-first and have not been tested on every printer or paper size. The layout targets US letter paper and standard browser print settings.
- The site includes skip links, labeled landmarks, and responsive styling, but it has not had a formal assistive-technology audit.
- The static site is generated and committed but not deployed. Publishing and hosting are intentionally out of scope.

Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.
