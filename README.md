# The Weekend Market Vendor's AI Companion

A calm, plain-English manual for small farmers and food makers who sell at weekend markets and handle signs, prices, weather, and customer messages alone.

This is not a book about "10x growth" or becoming a brand. It is a small, practical guide for the person who packs the cooler at 6 a.m., writes the sign on Friday night, and answers customer emails after washing the dishes. It shows how to use AI for the writing that eats your evening while keeping your own voice and checking food-safety and market rules with the people who actually enforce them.

**New here? Read [Start Here: A Calm Week at the Market](docs/00-start-here.md).** It gives you the weekly rhythm, the AI privacy rules, and the five small tasks to do first.

## If you are a vendor, start here

You do not need an AI subscription, a website, or a marketing background to use this guide.

1. Read the [Start Here chapter](docs/00-start-here.md) and write your facts sheet and voice bank.
2. Pick the chapter that matches this week's problem: signs, pricing, weather, applications, or customer messages.
3. Print the [price sheet](templates/price-sheet.html), the [market-day checklist](templates/market-day-checklist.html), and the [follow-up templates](templates/follow-up-emails.md).
4. Use one AI prompt, edit the draft until it sounds like you, and confirm any rule or label with your organizer or health department.

That is enough for the first week. The rest of the guide waits until you need it.

## Who it is for

- One-person vegetable, fruit, egg, and flower farms selling at one or two weekend markets.
- Cottage bakers, jam makers, honey sellers, and other small food producers.
- Beginner vendors who have a product they love and a paperwork pile they do not.
- Anyone who wants a repeatable system for signage, pricing, weather plans, applications, newsletters, and follow-ups without hiring a marketer.

## What is inside

A short start-here chapter plus five core chapters, written to be read in order or grabbed as needed:

0. [Start Here: A Calm Week at the Market](docs/00-start-here.md)
1. [Stall signs that sell before you say a word](docs/01-stall-signs.md)
2. [Pricing with confidence (without guessing from the next table)](docs/02-pricing.md)
3. [Weather plans and the market-day checklist](docs/03-weather-and-market-day.md)
4. [Vendor applications, food-safety rules, and the questions to ask](docs/04-applications-and-food-safety.md)
5. [Newsletters, social posts, and follow-ups that sound like you](docs/05-newsletters-and-followups.md)

Three printable or copy-paste resources:

- [Printable market price sheet and batch cost worksheet](templates/price-sheet.html)
- [Printable market-day checklist](templates/market-day-checklist.html)
- [Follow-up email templates](templates/follow-up-emails.md)

The manual is more than 12,000 words of practical guidance, plus reusable prompts. It does not require an AI subscription, a specific app, or an internet connection to read.

## What you need

- A notebook or a note on your phone.
- Your market rules packet and the name of your organizer, if you have one.
- The name of your local health department.
- A way to print or hand-letter a sign.
- About ninety minutes this week, split into small pieces.
- Optional: a general AI assistant. The prompts also work with a blank page and your own editing.

## Usage

### Read and print

Open any chapter in `docs/` with a Markdown viewer, or use the generated site:

```bash
# From this project folder
python3 -m http.server 8000
# then open http://localhost:8000/site/
```

You can also open `site/index.html` directly in a browser without a server. To print a resource, open the HTML file in `templates/` in a browser and use the browser's Print command. The price sheet and checklist include print-friendly letter-paper styling.

### Build and test

You need Node.js 18 or newer. There are no third-party dependencies, no API keys, and no network calls during the build or tests.

```bash
# Build the static HTML site from the Markdown chapters
node tools/build-site.mjs

# Run the offline checks (content, links, templates, privacy, generated site)
npm test

# Preview the generated site
python3 -m http.server 8000
# then open http://localhost:8000/site/
```

The build writes `site/index.html`, `site/chapters/*.html`, and copies the printables into `site/templates/` so every local link works offline.

### Project layout

```text
docs/                  Markdown chapters (source of truth)
templates/             Printable price sheet, checklist, and follow-ups
site/                  Generated static site, committed for easy viewing
tools/build-site.mjs   Zero-dependency Markdown-to-HTML builder
test/site.test.mjs     Offline node:test checks
idea.md                Quality-gate problem statement
README.md              This file
STATUS.md              Build, verification, and known gaps
LICENSE                MIT License
.gitignore             Local logs, environment files, and editor clutter
```

### Troubleshooting

- **`node: command not found`**: install Node.js 18 or newer, then reopen the terminal.
- **`npm test` fails on Node 16 or older**: upgrade Node. The project uses modern Node APIs.
- **Port 8000 is busy**: run `python3 -m http.server 8001` and open `http://localhost:8001/site/`.
- **A template opens as a download**: open the file directly from the `templates/` folder in your browser, or use the copy in `site/templates/`.
- **The site looks unstyled**: make sure `site/style.css` is present and open `site/index.html`, not a chapter file copied out of the folder.

## Using the AI prompts safely

The prompts in the chapters are written to be pasted into a general AI assistant. They are deliberately plain. Three rules matter more than any prompt:

1. Give the AI your facts and your voice, not just a request.
2. Never paste customer names, emails, phone numbers, addresses, payment details, or full customer lists into an AI tool.
3. Check every rule, label, allergen, and food-safety claim with your market organizer and local health department.

AI is a drafting helper. It does not know your costs, your customers, your kitchen, or your local regulations. It can sound confident and still be wrong. The chapters show where to draw that line.

## Verification

The project has offline automated tests:

```bash
npm test
```

The tests check that:

- The guide has a start-here chapter and five core chapters, each substantive, with more than 12,000 words total.
- The required printables and follow-up templates exist and contain real content.
- The README has a Usage section and the required credit.
- The LICENSE carries the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- There are no unfinished sections, customer email addresses, API keys, or workflow files.
- Every local link in the Markdown and generated HTML resolves.
- The static site builds, includes one page per chapter, and links to every chapter from the home page.
- Generated pages contain no raw Markdown artifacts and exactly one `<body>` element.

The site build runs as part of the test suite.

## Safety, rules, and privacy

This guide is education, not legal, medical, or food-safety advice. Cottage food rules, labeling requirements, market policies, and insurance requirements vary by state, locality, and market. Confirm the specifics with your market organizer and the appropriate health department before printing a claim or selling a product.

The templates are designed to be filled in by hand or in your own private notes. This repository contains no customer lists, secrets, API keys, or personal data, and it should stay that way. Keep customer information in a private tool, not in a public project.

## License and credit

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by Asdale Dynamics, LLC. The manual is designed to be useful, tested, and local-first.
