# The Weekend Market Vendor's AI Companion

A calm, plain-English manual for small farmers and food makers who sell at weekend markets and handle signs, prices, weather, and customer messages alone.

This is not a book about "10x growth" or becoming a brand. It is a small, practical guide for the person who packs the cooler at 6 a.m., writes the sign on Friday night, and answers customer emails after washing the dishes. It shows how to use AI for the writing that eats your evening while keeping your own voice and checking food-safety and market rules with the people who actually enforce them.

## Who it is for

- One-person vegetable, fruit, egg, and flower farms selling at one or two weekend markets.
- Cottage bakers, jam makers, honey sellers, and other small food producers.
- Beginner vendors who have a product they love and a paperwork pile they do not.
- Anyone who wants a repeatable system for signage, pricing, weather plans, applications, newsletters, and follow-ups without hiring a marketer.

## What is inside

Five short chapters, written to be read in order or grabbed as needed:

1. [Stall signs that sell before you say a word](docs/01-stall-signs.md)
2. [Pricing with confidence (without guessing from the next table)](docs/02-pricing.md)
3. [Weather plans and the market-day checklist](docs/03-weather-and-market-day.md)
4. [Vendor applications, food-safety rules, and the questions to ask](docs/04-applications-and-food-safety.md)
5. [Newsletters, social posts, and follow-ups that sound like you](docs/05-newsletters-and-followups.md)

Three printable or copy-paste resources:

- [Printable market price sheet and batch cost worksheet](templates/price-sheet.html)
- [Printable market-day checklist](templates/market-day-checklist.html)
- [Follow-up email templates](templates/follow-up-emails.md)

The manual is about 9,000 words of practical guidance, plus prompts you can reuse every week. It does not require an AI subscription, a specific app, or an internet connection to read.

## Usage

You need Node.js 18 or newer to build the static site and run the tests. There are no third-party dependencies, no API keys, and no network calls.

From this project folder:

```bash
# Build the static HTML site from the Markdown chapters
node tools/build-site.mjs

# Run the offline checks (docs, links, required files, generated site)
npm test

# Preview the site in a browser
python3 -m http.server 8000
# then open http://localhost:8000/site/
```

You can also open `site/index.html` directly in a browser without a server. The generated site includes the chapters, a home page, and copies of the printables so the local links work.

To read the source, open the files in `docs/` with any Markdown viewer. To print a price sheet or checklist, open the file in `templates/` in a browser and use the browser's Print command; the pages include print-friendly styling.

## Using the AI prompts

The prompts in the chapters are written to be pasted into a general AI assistant. They are deliberately plain. Two rules matter more than any prompt:

1. Give the AI your facts and your voice, not just a request.
2. Check every rule, label, and food-safety claim with your market organizer and local health department.

AI is a drafting helper. It does not know your costs, your customers, or your local regulations. The chapters show where to draw that line.

## Verification

The project has offline automated tests:

```bash
npm test
```

The tests check that the guide has at least three substantive chapters and more than 3,000 words, that the required templates exist, that the README has a Usage section, that the LICENSE carries the required copyright line, that there are no unfinished sections, and that every local link in the Markdown and generated HTML resolves. The site build runs as part of the check.

## Safety, rules, and privacy

This guide is education, not legal, medical, or food-safety advice. Cottage food rules, labeling requirements, market policies, and insurance requirements vary by state, locality, and market. Confirm the specifics with your market organizer and the appropriate health department before printing a claim or selling a product.

The templates are designed to be filled in by hand. Do not store customer lists, payment details, or other personal information in this repository.

## License and credit

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by Asdale Dynamics, LLC. The manual is designed to be useful, tested, and local-first.
