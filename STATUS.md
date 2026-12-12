# Status

## What was built

A complete beginner manual and local static site for small farmers and food makers selling at weekend markets.

- **Five substantive chapters** in `docs/` (about 9,000 words total):
  - `01-stall-signs.md` — sign layers, readability, AI prompts, voice, verification.
  - `02-pricing.md` — batch costs, cash vs. full cost, market positioning, price sheets, monthly review.
  - `03-weather-and-market-day.md` — Green/Yellow/Red weather plans, packing, food-safety temperatures, wind and lightning, checklists.
  - `04-applications-and-food-safety.md` — vendor applications, honest AI drafting, permits and labels, questions for organizers, verification log.
  - `05-newsletters-and-followups.md` — consent-based lists, short newsletters, social posts, follow-up templates, privacy.
- **Three practical resources** in `templates/`:
  - A printable market price sheet with a second-page batch cost worksheet.
  - A printable market-day checklist covering the night before through the day after.
  - Six follow-up email templates for thank-yous, restocks, special orders, weather changes, missed regulars, and newsletter welcomes.
- **A generated static site** in `site/`: home page, styled chapter pages with previous/next navigation, and copies of the printables so local links work offline.
- **A zero-dependency build script** in `tools/build-site.mjs` that turns the Markdown chapters into the static site.
- **Offline automated tests** in `test/site.test.mjs` that check content length, required files, the LICENSE line, README usage, unfinished-section patterns, and every local link in both the Markdown and generated HTML.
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

- `node tools/build-site.mjs` — succeeds; reports five chapters built.
- `npm test` — passes all tests with no network access required.
- Content checks — five chapters, each over 1,200 words, with more than 9,000 words total.
- Link checks — every local Markdown link and every generated HTML `href` resolves to an existing file.
- File checks — README Usage section and credit present; LICENSE has the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`; no workflow files; no unfinished-section markers.
- Manual check — the generated home page, chapter navigation, stylesheet, printables, and follow-up file all resolve correctly.

## Known gaps

- Food-safety, labeling, and market rules vary by state and market. The guide deliberately tells readers to verify with their organizer and local health department instead of giving national rules as settled fact.
- The follow-up templates are available as a formatted site page and as a plain Markdown file for copying. There is no email-service integration; the notes are meant to be pasted into whatever email tool the vendor already uses.
- There are no photos or illustrations. The design relies on typography, print-friendly layouts, and plain language so the project stays small, fast, and easy to maintain.
- The AI prompts are written for general assistants, not tied to any one product, and no API integration is included.
- The static site is generated but not deployed. Publishing and hosting are intentionally out of scope.

Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.
