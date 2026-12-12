import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");
const siteDir = path.join(root, "site");
const chaptersDir = path.join(siteDir, "chapters");
const templatesSource = path.join(root, "templates");
const templatesTarget = path.join(siteDir, "templates");

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const escapeAttr = (value) => escapeHtml(value).replace(/"/g, "&quot;");

function rewriteHref(href) {
  if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("#")) {
    return href;
  }
  if (href.endsWith(".md") && (href.startsWith("../templates/") || !href.includes("/"))) {
    return href.slice(0, -3) + ".html";
  }
  return href;
}

function inline(text) {
  const codeSpans = [];
  let working = text.replace(/`([^`]+)`/g, (_, code) => {
    const token = `\u0001CODE${codeSpans.length}\u0001`;
    codeSpans.push(code);
    return token;
  });

  working = escapeHtml(working);

  working = working.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    return `<a href="${escapeAttr(rewriteHref(href))}">${label}</a>`;
  });

  working = working.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  working = working.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  working = working.replace(/\u0001CODE(\d+)\u0001/g, (_, index) => {
    return `<code>${escapeHtml(codeSpans[Number(index)])}</code>`;
  });

  return working;
}

function stripInline(text) {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function isBlockStart(line) {
  return (
    /^\s*$/.test(line) ||
    /^```/.test(line) ||
    /^#{1,6}\s+/.test(line) ||
    /^---+\s*$/.test(line) ||
    /^[-*]\s+/.test(line) ||
    /^\d+\.\s+/.test(line) ||
    /^>\s?/.test(line)
  );
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (/^\s*$/.test(line)) {
      index += 1;
      continue;
    }

    const fence = line.match(/^```([A-Za-z0-9_-]*)\s*$/);
    if (fence) {
      const language = fence[1];
      const codeLines = [];
      index += 1;
      while (index < lines.length && !/^```\s*$/.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }
      index += 1;
      const className = language ? ` class="language-${escapeAttr(language)}"` : "";
      out.push(`<pre><code${className}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2].trim())}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      out.push("<hr>");
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      out.push(`<blockquote><p>${inline(quoteLines.join(" "))}</p></blockquote>`);
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.*)$/);
    if (unordered) {
      const items = [];
      while (index < lines.length) {
        const match = lines[index].match(/^[-*]\s+(.*)$/);
        if (!match) break;
        items.push(`<li>${inline(match[1].trim())}</li>`);
        index += 1;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    const ordered = line.match(/^\d+\.\s+(.*)$/);
    if (ordered) {
      const items = [];
      while (index < lines.length) {
        const match = lines[index].match(/^\d+\.\s+(.*)$/);
        if (!match) break;
        items.push(`<li>${inline(match[1].trim())}</li>`);
        index += 1;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    const paragraphLines = [];
    while (index < lines.length && !isBlockStart(lines[index])) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    out.push(`<p>${inline(paragraphLines.join(" "))}</p>`);
  }

  return out.join("\n");
}

function titleOf(markdown) {
  const line = markdown.split("\n").find((candidate) => /^#\s+/.test(candidate));
  return line ? stripInline(line.replace(/^#\s+/, "")) : "Chapter";
}

function excerptOf(markdown) {
  const lines = markdown.split("\n");
  let started = false;
  for (const line of lines) {
    if (!started) {
      if (/^#\s+/.test(line)) started = true;
      continue;
    }
    if (/^\s*$/.test(line) || /^#{1,6}\s+/.test(line)) continue;
    const text = stripInline(line);
    if (text.length > 0) {
      if (text.length <= 180) return text;
      const cut = text.slice(0, 180);
      const lastSpace = cut.lastIndexOf(" ");
      return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`;
    }
  }
  return "";
}

function page({ title, stylesheet, body, description }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeAttr(description)}">
<link rel="stylesheet" href="${stylesheet}">
</head>
<body>
<a class="skip-link" href="#main-content">Skip to content</a>
${body}
</body>
</html>
`;
}

function chapterPage({ title, content, previous, next, stylesheet }) {
  const nav = [
    `<a href="../index.html">Guide home</a>`,
    previous ? `<a href="${escapeAttr(previous.href)}">&larr; ${escapeHtml(previous.title)}</a>` : "",
    next ? `<a href="${escapeAttr(next.href)}">${escapeHtml(next.title)} &rarr;</a>` : "",
  ]
    .filter(Boolean)
    .join("");

  return page({
    title: `${title} | The Weekend Market Vendor's AI Companion`,
    stylesheet,
    description: `${title} — a plain-English chapter from The Weekend Market Vendor's AI Companion.`,
    body: `<header class="site-header">
  <nav class="chapter-nav" aria-label="Chapter navigation">${nav}</nav>
</header>
<main class="chapter" id="main-content">
${content}
</main>
<footer class="site-footer">
  <p><strong>The Weekend Market Vendor's AI Companion</strong></p>
  <p>Confirm food-safety, labeling, and market rules with your organizer and local health department. This guide is education, not legal or medical advice.</p>
  <p>Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.</p>
</footer>`,
  });
}

function indexPage(chapters) {
  const cards = chapters
    .map(
      (chapter) => `<article class="card">
  <h2><a href="${escapeAttr(chapter.href)}">${escapeHtml(chapter.title)}</a></h2>
  <p>${escapeHtml(chapter.excerpt)}</p>
</article>`,
    )
    .join("\n");

  return page({
    title: "The Weekend Market Vendor's AI Companion",
    stylesheet: "style.css",
    description:
      "A plain-English AI companion for small farmers and food makers selling at weekend markets. Signs, pricing, weather plans, applications, newsletters, and follow-ups.",
    body: `<header class="site-header home">
  <p class="kicker">A plain-English manual for small market vendors</p>
  <h1>The Weekend Market Vendor's AI Companion</h1>
  <p class="lede">You handle the tent, the cooler, the signs, the prices, the weather, and the customer emails. This guide helps with the writing and the planning without turning you into a marketing department.</p>
</header>
<main class="home" id="main-content">
  <section class="panel">
    <h2>Start here</h2>
    <p>Read in order, or jump to the problem that is keeping you up on Friday night. The core chapters include reusable AI prompts, plain-English guidance, and a reminder to confirm official rules with your market organizer and local health department.</p>
  </section>
  <section class="chapter-list" aria-label="Chapters">
${cards}
  </section>
  <section class="panel printables">
    <h2>Printables</h2>
    <ul>
      <li><a href="templates/price-sheet.html">Printable market price sheet and batch cost worksheet</a></li>
      <li><a href="templates/market-day-checklist.html">Printable market-day checklist</a></li>
      <li><a href="templates/follow-up-emails.html">Follow-up email templates</a> (<a href="templates/follow-up-emails.md">plain Markdown to copy</a>)</li>
    </ul>
    <p class="small">Open a printable in your browser and use Print. The pages are styled for letter paper, black and white, and a clipboard.</p>
  </section>
  <section class="panel note">
    <h2>A note on AI and rules</h2>
    <p>AI is a drafting helper, not an inspector. Give it your real facts and your own voice, then check every label, claim, and food-safety detail with the people who enforce the rules. The guide is education, not legal, medical, or food-safety advice.</p>
  </section>
</main>
<footer class="site-footer">
  <p><strong>The Weekend Market Vendor's AI Companion</strong></p>
  <p>Built by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.</p>
</footer>`,
  });
}

function build() {
  const files = fs
    .readdirSync(docsDir)
    .filter((name) => name.endsWith(".md"))
    .sort();

  if (files.length === 0) {
    throw new Error("No Markdown chapters found in docs/");
  }

  fs.rmSync(chaptersDir, { recursive: true, force: true });
  fs.mkdirSync(chaptersDir, { recursive: true });

  const chapters = files.map((file) => {
    const markdown = fs.readFileSync(path.join(docsDir, file), "utf8");
    return {
      file,
      slug: file.replace(/\.md$/, ""),
      title: titleOf(markdown),
      excerpt: excerptOf(markdown),
      markdown,
    };
  });

  chapters.forEach((chapter, index) => {
    const previous = index > 0
      ? { href: `${chapters[index - 1].slug}.html`, title: chapters[index - 1].title }
      : null;
    const next = index < chapters.length - 1
      ? { href: `${chapters[index + 1].slug}.html`, title: chapters[index + 1].title }
      : null;

    const html = chapterPage({
      title: chapter.title,
      content: renderMarkdown(chapter.markdown),
      previous,
      next,
      stylesheet: "../style.css",
    });
    fs.writeFileSync(path.join(chaptersDir, `${chapter.slug}.html`), html);
  });

  fs.writeFileSync(
    path.join(siteDir, "index.html"),
    indexPage(
      chapters.map((chapter) => ({
        href: `chapters/${chapter.slug}.html`,
        title: chapter.title,
        excerpt: chapter.excerpt,
      })),
    ),
  );

  fs.rmSync(templatesTarget, { recursive: true, force: true });
  fs.cpSync(templatesSource, templatesTarget, { recursive: true });

  const followUpMarkdown = fs.readFileSync(path.join(templatesSource, "follow-up-emails.md"), "utf8");
  const followUpPage = page({
    title: "Follow-Up Email Templates | The Weekend Market Vendor's AI Companion",
    stylesheet: "../style.css",
    description: "Six short follow-up email templates for market vendors, plus a plain Markdown copy for editing.",
    body: `<header class="site-header">
  <nav class="chapter-nav" aria-label="Chapter navigation"><a href="../index.html">Guide home</a><a href="follow-up-emails.md">Plain Markdown to copy</a></nav>
</header>
<main class="chapter" id="main-content">
${renderMarkdown(followUpMarkdown)}
</main>
<footer class="site-footer">
  <p><strong>The Weekend Market Vendor's AI Companion</strong></p>
  <p>Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.</p>
</footer>`,
  });
  fs.writeFileSync(path.join(templatesTarget, "follow-up-emails.html"), followUpPage);

  return chapters;
}

const chapters = build();
console.log(`Built ${chapters.length} chapters and index into site/.`);
