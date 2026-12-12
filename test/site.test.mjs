import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");
const siteDir = path.join(root, "site");
const templatesDir = path.join(root, "templates");

const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const exists = (relative) => fs.existsSync(path.join(root, relative));
const words = (text) => (text.match(/\S+/g) || []).length;

let buildOutput = null;
function ensureBuilt() {
  if (buildOutput === null) {
    buildOutput = execFileSync(process.execPath, ["tools/build-site.mjs"], {
      cwd: root,
      encoding: "utf8",
    });
  }
  return buildOutput;
}

function markdownFiles() {
  const files = [path.join(root, "README.md")];
  for (const name of fs.readdirSync(docsDir)) {
    if (name.endsWith(".md")) files.push(path.join(docsDir, name));
  }
  for (const name of fs.readdirSync(templatesDir)) {
    if (name.endsWith(".md")) files.push(path.join(templatesDir, name));
  }
  return files;
}

function localMarkdownLinks(file) {
  const text = fs.readFileSync(file, "utf8");
  const targets = [];
  const pattern = /\[[^\]]*\]\(([^)\s]+)\)/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const target = match[1];
    if (
      target.startsWith("http://") ||
      target.startsWith("https://") ||
      target.startsWith("mailto:") ||
      target.startsWith("#")
    ) {
      continue;
    }
    targets.push(target.split("#")[0]);
  }
  return targets;
}

function htmlFiles(directory) {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...htmlFiles(full));
    else if (entry.name.endsWith(".html")) found.push(full);
  }
  return found;
}

test("required project files exist", () => {
  for (const file of [
    "README.md",
    "LICENSE",
    "idea.md",
    "STATUS.md",
    "package.json",
    "docs/00-start-here.md",
    "tools/build-site.mjs",
    "templates/price-sheet.html",
    "templates/market-day-checklist.html",
    "templates/follow-up-emails.md",
    "site/style.css",
  ]) {
    assert.ok(exists(file), `missing ${file}`);
  }
});

test("the idea gate passed with a concrete build verdict", () => {
  const idea = read("idea.md");
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:", "VERDICT: BUILD"]) {
    assert.ok(idea.includes(label), `idea.md missing ${label}`);
  }
});

test("the guide has six substantive chapters and more than 10,000 words", () => {
  const files = fs.readdirSync(docsDir).filter((name) => name.endsWith(".md"));
  assert.ok(files.length >= 6, "expected the start-here chapter plus five core chapters");

  let total = 0;
  for (const file of files) {
    const text = fs.readFileSync(path.join(docsDir, file), "utf8");
    const count = words(text);
    total += count;
    assert.ok(count >= 1200, `${file} is too short (${count} words)`);
    assert.match(text, /^# \S/m, `${file} needs a level-one title`);
  }
  assert.ok(total >= 10000, `guide has only ${total} words`);
});

test("the guide covers every promised beginner topic", () => {
  const corpus = fs
    .readdirSync(docsDir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => fs.readFileSync(path.join(docsDir, name), "utf8"))
    .join("\n")
    .toLowerCase();

  for (const topic of [
    "stall sign",
    "price",
    "weather",
    "application",
    "newsletter",
    "social",
    "voice",
    "organizer",
    "health department",
    "allergen",
    "follow-up",
    "privacy",
  ]) {
    assert.ok(corpus.includes(topic), `guide does not cover: ${topic}`);
  }
});

test("README has vendor guidance, Usage commands, privacy rules, and credit", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.ok(readme.includes("node tools/build-site.mjs"));
  assert.ok(readme.includes("npm test"));
  assert.ok(readme.includes("docs/00-start-here.md"));
  assert.ok(readme.includes("## If you are a vendor, start here"));
  assert.ok(readme.includes("## What you need"));
  assert.ok(readme.includes("## Project layout"));
  assert.ok(readme.includes("## Troubleshooting"));
  assert.ok(readme.includes("Never paste customer names"));
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
});

test("LICENSE is MIT with the exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.startsWith("MIT License"));
  assert.ok(
    license.split("\n").some((line) => line.trim() === "Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line",
  );
});

test("templates are present and contain real, printable content", () => {
  const followUps = read("templates/follow-up-emails.md");
  assert.ok(words(followUps) >= 400, "follow-up templates look too short");
  assert.ok((followUps.match(/^\*\*Subject:\*\*/gm) || []).length >= 5, "expected at least five follow-up subjects");
  assert.ok(followUps.includes("Special-order confirmation"));
  assert.ok(followUps.includes("Weather or schedule change"));

  const priceSheet = read("templates/price-sheet.html");
  assert.ok(priceSheet.includes("Batch Cost Worksheet"));
  assert.ok(priceSheet.includes("@media print"));
  assert.ok(priceSheet.includes("Items and prices"));

  const checklist = read("templates/market-day-checklist.html");
  assert.ok(checklist.includes("Night before"));
  assert.ok(checklist.includes("During the market"));
  assert.ok(checklist.includes("@media print"));
});

test("content files contain no unfinished sections", () => {
  const banned = [
    /\bTODO\b/i,
    /\bTBD\b/i,
    /lorem ipsum/i,
    /coming soon/i,
    /under construction/i,
    /insert here/i,
    /placeholder/i,
  ];
  const files = [
    "README.md",
    "idea.md",
    "STATUS.md",
    "LICENSE",
    ...fs.readdirSync(docsDir).filter((name) => name.endsWith(".md")).map((name) => `docs/${name}`),
    ...fs.readdirSync(templatesDir).map((name) => `templates/${name}`),
  ];
  for (const file of files) {
    const text = read(file);
    for (const pattern of banned) {
      assert.doesNotMatch(text, pattern, `${file} contains unfinished content (${pattern})`);
    }
  }
});

test("content files contain no customer data, secrets, or API keys", () => {
  const files = [
    "README.md",
    "idea.md",
    "STATUS.md",
    ...fs.readdirSync(docsDir).filter((name) => name.endsWith(".md")).map((name) => `docs/${name}`),
    ...fs.readdirSync(templatesDir).map((name) => `templates/${name}`),
  ];
  const emailAddress = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
  const apiKey = /sk-[A-Za-z0-9]{20,}/;
  const privateKey = /BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY/;
  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, emailAddress, `${file} contains an email address`);
    assert.doesNotMatch(text, apiKey, `${file} looks like it contains an API key`);
    assert.doesNotMatch(text, privateKey, `${file} looks like it contains a private key`);
  }
});

test("no GitHub workflow files are present", () => {
  assert.equal(fs.existsSync(path.join(root, ".github", "workflows")), false);
});

test("build succeeds, produces a page per chapter, and keeps local links working", () => {
  const output = ensureBuilt();
  assert.match(output, /Built \d+ chapters/);

  const docs = fs.readdirSync(docsDir).filter((name) => name.endsWith(".md"));
  const chapters = fs.readdirSync(path.join(siteDir, "chapters")).filter((name) => name.endsWith(".html"));
  assert.equal(chapters.length, docs.length);

  const index = read("site/index.html");
  assert.ok(index.includes("Asdale Dynamics, LLC"));
  for (const name of docs) {
    assert.ok(index.includes(`chapters/${name.replace(/\.md$/, ".html")}`), `index missing ${name}`);
  }
  assert.ok(index.includes("templates/price-sheet.html"));
  assert.ok(index.includes("templates/market-day-checklist.html"));
  assert.ok(index.includes("templates/follow-up-emails.html"));
  assert.ok(exists("site/templates/follow-up-emails.html"));

  for (const file of markdownFiles()) {
    for (const target of localMarkdownLinks(file)) {
      const resolved = path.resolve(path.dirname(file), target);
      assert.ok(fs.existsSync(resolved), `${path.relative(root, file)} links to missing ${target}`);
    }
  }

  for (const file of htmlFiles(siteDir)) {
    const html = fs.readFileSync(file, "utf8");
    const pattern = /href="([^"]+)"/g;
    let match;
    while ((match = pattern.exec(html)) !== null) {
      const href = match[1];
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("//") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#") ||
        href.startsWith("javascript:")
      ) {
        continue;
      }
      const clean = href.split("#")[0].split("?")[0];
      if (clean.length === 0) continue;
      let resolved = path.resolve(path.dirname(file), clean);
      if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
        resolved = path.join(resolved, "index.html");
      }
      assert.ok(fs.existsSync(resolved), `${path.relative(root, file)} links to missing ${href}`);
    }
  }
});

test("generated site is accessible and free of raw Markdown", () => {
  ensureBuilt();
  const files = htmlFiles(siteDir);
  assert.ok(files.length >= 8, "expected index, six chapters, and the follow-up page");

  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    const relative = path.relative(root, file);
    assert.equal((html.match(/<body\b/g) || []).length, 1, `${relative} has multiple body elements`);
    assert.equal((html.match(/<\/body>/g) || []).length, 1, `${relative} has multiple body closings`);
    assert.ok(!html.includes("**"), `${relative} contains raw bold Markdown`);
    assert.ok(!html.includes("]("), `${relative} contains raw link Markdown`);
    assert.ok(!html.includes("```"), `${relative} contains raw code fences`);
  }

  const generatedPages = [
    path.join(siteDir, "index.html"),
    path.join(siteDir, "templates", "follow-up-emails.html"),
    ...fs.readdirSync(path.join(siteDir, "chapters")).map((name) => path.join(siteDir, "chapters", name)),
  ];
  for (const page of generatedPages) {
    const html = fs.readFileSync(page, "utf8");
    const relative = path.relative(root, page);
    assert.ok(html.includes('class="skip-link"'), `${relative} is missing the skip link`);
    assert.ok(html.includes('id="main-content"'), `${relative} is missing the main landmark id`);
  }

  const index = read("site/index.html");
  assert.ok(index.includes('aria-label="Chapters"'), "index needs a labeled chapter list");
  assert.ok(index.includes("chapters/00-start-here.html"), "index needs the Start Here chapter");

  const startHere = read("site/chapters/00-start-here.html");
  assert.ok(startHere.includes("<h1>Start Here: A Calm Week at the Market</h1>"));
  assert.ok(startHere.includes('aria-label="Chapter navigation"'));
  assert.ok(startHere.includes('href="00-start-here.html"'), "chapter links should be rewritten to HTML");
});
