#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "_site");
const SITE_SRC = path.join(ROOT, "site");

const SOURCE_SLUGS = [
  "benyamin-2005-scottish-mht",
  "boomsma-2002-classical-twin",
  "bouchard-1981-familial-iq",
  "bouchard-1990-mistra",
  "bouchard-1990-special-abilities",
  "bouchard-2009-spearman-g",
  "bouchard-2013-wilson-effect",
  "bouchard-2023-mistra-reply",
  "briley-tucker-drob-2013",
  "brosnan-de-waal-2003",
  "chabris-2015-fourth-law",
  "dalmaijer-2020-twin-simulation",
  "davis-2009-teds-g",
  "devlin-1997-heritability-iq",
  "figlio-2017-florida-ses",
  "hanscombe-2012-teds-ses",
  "hare-2000-seeing",
  "haworth-2010-g-age",
  "herrmann-2007-pctb",
  "johnson-2005-school-grades",
  "johnson-2007-vpr-mistra",
  "johnson-2011-mistra-data",
  "joseph-2022-mistra-reevaluation",
  "lee-2018-edu-years",
  "mcclearn-1997-age-80",
  "polderman-2015-twin-meta",
  "povinelli-eddy-1996-seeing",
  "savage-2018-intelligence",
  "spengler-2018-german-pe",
  "sundet-1988-secular",
  "sundet-2005-height-iq",
  "tucker-drob-bates-2016",
  "turkheimer-2000-three-laws",
  "turkheimer-2003-ses-iq",
  "turkheimer-2017-norway",
  "vinkhuyzen-2012-assortative-iq",
  "wynne-2004-capuchin-comment",
];

const ENTITY_SLUGS = [
  "anna-vinkhuyzen",
  "beben-benyamin",
  "bernie-devlin",
  "brian-hare",
  "claire-haworth",
  "clive-wynne",
  "daniel-briley",
  "daniel-povinelli",
  "danielle-posthuma",
  "david-figlio",
  "dorret-boomsma",
  "elliot-tucker-drob",
  "eric-turkheimer",
  "esther-herrmann",
  "frans-de-waal",
  "gerald-mcclearn",
  "james-lee",
  "jeanne-savage",
  "jon-martin-sundet",
  "ken-hanscombe",
  "marion-spengler",
  "michael-tomasello",
  "oliver-davis",
  "sarah-brosnan",
  "thomas-bouchard",
  "tinca-polderman",
  "wendy-johnson",
];

const CONCEPT_SLUGS = [
  "chimpanzee-seeing",
  "cultural-intelligence",
  "gene-environment-interaction",
  "heritability",
  "inequity-aversion",
  "nature-nurture-split",
  "polygenic-score",
  "snp-heritability",
  "three-laws-of-behavior-genetics",
  "twin-design",
];

const SYNTHESIS_SLUGS = [
  "brief-questions",
  "legacy-claim-inventory",
  "next-hypotheses",
];

const ALLOWLIST = [
  { rel: "research/findings.tsv", kind: "tsv" },
  { rel: "research/research-brief.md", kind: "brief", slug: "research-brief", route: "/briefs/research-brief" },
  { rel: "research/findings-log.md", kind: "brief", slug: "findings-log", route: "/briefs/findings-log" },
  { rel: "research/wiki/index.md", kind: "index", slug: "index", route: "/index" },
  { rel: "research/wiki/log.md", kind: "brief", slug: "wiki-log", route: "/briefs/wiki-log" },
  ...SYNTHESIS_SLUGS.map((slug) => ({
    rel: `research/wiki/syntheses/${slug}.md`,
    kind: "synthesis",
    slug,
    route: `/syntheses/${slug}`,
  })),
  ...SOURCE_SLUGS.map((slug) => ({
    rel: `research/wiki/sources/${slug}.md`,
    kind: "source",
    slug,
    route: `/sources/${slug}`,
  })),
  ...ENTITY_SLUGS.map((slug) => ({
    rel: `research/wiki/entities/${slug}.md`,
    kind: "entity",
    slug,
    route: `/entities/${slug}`,
  })),
  ...CONCEPT_SLUGS.map((slug) => ({
    rel: `research/wiki/concepts/${slug}.md`,
    kind: "concept",
    slug,
    route: `/concepts/${slug}`,
  })),
];

const CATALOG = {
  synthesis: { route: "/syntheses", label: "Syntheses" },
  source: { route: "/sources", label: "Sources" },
  entity: { route: "/entities", label: "Entities" },
  concept: { route: "/concepts", label: "Concepts" },
  brief: { route: "/briefs", label: "Briefs" },
  index: { route: "/index", label: "Index" },
};

function fail(message) {
  console.error("build failed: " + message);
  process.exit(1);
}

function readUtf8(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) fail("missing allowlisted file " + rel);
  return fs.readFileSync(abs, "utf8");
}

function ensureEmptyDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(fromRel, toRel) {
  const from = path.join(ROOT, fromRel);
  const to = path.join(OUT, toRel);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function firstHeading(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "Untitled";
}

function excerptFrom(markdown) {
  const text = markdown
    .replace(/^#.*$/gm, "")
    .replace(/^\|?\s*:?-{3,}.*$/gm, " ")
    .replace(/^\|.*\|$/gm, " ")
    .replace(/^[-*+]\s+/gm, "")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => label || slug)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.slice(0, 220) + (text.length > 220 ? "…" : "");
}

function stripLeadingTitle(html) {
  return html.replace(/^<h1\b[^>]*>[\s\S]*?<\/h1>\n?/, "");
}

function shortenClaim(claim) {
  const text = String(claim).trim();
  if (text.length <= 240) return text;
  const cut = text.slice(0, 240);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 160 ? cut.slice(0, lastSpace) : cut) + "…";
}

function parseTsv(raw) {
  const lines = raw.replace(/\r\n/g, "\n").split("\n").filter((line) => line.length);
  if (!lines.length) fail("findings.tsv is empty");
  const headers = lines[0].split("\t");
  const expected = ["id", "cycle", "question_n", "status", "claim", "source_url", "locator", "source_tier", "note"];
  if (headers.join("\t") !== expected.join("\t")) {
    fail("findings.tsv headers do not match the ledger schema");
  }
  return lines.slice(1).map((line, index) => {
    const cols = line.split("\t");
    if (cols.length !== headers.length) {
      fail("findings.tsv row " + (index + 2) + " has " + cols.length + " columns");
    }
    const row = {};
    headers.forEach((header, i) => {
      row[header] = cols[i];
    });
    return row;
  });
}

function parseInventory(markdown) {
  const gates = new Map();
  const pages = new Map();
  const lines = markdown.split("\n");
  for (const line of lines) {
    const match = line.match(/^\|\s*(F\d{3})\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*\[\[([^\]]+)\]\]/);
    if (!match) continue;
    gates.set(match[1], match[3].trim());
    pages.set(match[1], match[5].trim());
  }
  return { gates, pages };
}

function isBlockStart(line) {
  return (
    /^#{1,6}\s/.test(line) ||
    /^>\s?/.test(line) ||
    /^```/.test(line) ||
    /^(-{3,}|\*{3,}|_{3,})\s*$/.test(line) ||
    /^\s*([-*+]|\d+\.)\s+/.test(line) ||
    /^\|.+\|/.test(line)
  );
}

function renderMarkdown(markdown, ctx) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (/^```/.test(line)) {
      const fence = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) {
        fence.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      html.push("<pre><code>" + escapeHtml(fence.join("\n")) + "</code></pre>");
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugifyHeading(text);
      html.push("<h" + level + ' id="' + id + '">' + renderInline(text, ctx) + "</h" + level + ">");
      i += 1;
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      html.push("<hr>");
      i += 1;
      continue;
    }

    if (/^\|.+\|/.test(line) && i + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[i + 1])) {
      const table = [];
      while (i < lines.length && /^\|.+\|/.test(lines[i])) {
        table.push(lines[i]);
        i += 1;
      }
      html.push(renderTable(table, ctx));
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      html.push("<blockquote>" + renderMarkdown(quote.join("\n"), ctx) + "</blockquote>");
      continue;
    }

    const listMatch = line.match(/^\s*([-*+]|\d+\.)\s+/);
    if (listMatch) {
      const ordered = /\d+\./.test(listMatch[1]);
      const items = [];
      while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/, ""));
        i += 1;
      }
      const tag = ordered ? "ol" : "ul";
      html.push(
        "<" +
          tag +
          ">" +
          items.map((item) => "<li>" + renderInline(item, ctx) + "</li>").join("") +
          "</" +
          tag +
          ">"
      );
      continue;
    }

    const para = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      para.push(lines[i]);
      i += 1;
    }
    html.push("<p>" + renderInline(para.join(" "), ctx) + "</p>");
  }

  return html.join("\n");
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function renderTable(lines, ctx) {
  const rows = lines.filter((line) => !/^\|?\s*:?-{3,}/.test(line.replace(/\|/g, "|")));
  const header = splitTableRow(rows[0] || "");
  const body = rows.slice(1).map(splitTableRow);
  const thead =
    "<thead><tr>" + header.map((cell) => "<th>" + renderInline(cell, ctx) + "</th>").join("") + "</tr></thead>";
  const tbody =
    "<tbody>" +
    body
      .map((row) => "<tr>" + row.map((cell) => "<td>" + renderInline(cell, ctx) + "</td>").join("") + "</tr>")
      .join("") +
    "</tbody>";
  return '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";
}

function renderInline(text, ctx) {
  const slots = [];
  function stash(html) {
    const token = "@@SLOT" + slots.length + "@@";
    slots.push(html);
    return token;
  }

  let out = String(text);

  out = out.replace(/`([^`]+)`/g, (_, code) => stash("<code>" + escapeHtml(code) + "</code>"));

  out = out.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
    const target = ctx.slugRoutes.get(slug.trim());
    const textLabel = (label || slug).trim();
    if (!target) {
      return stash('<span class="wiki-link missing">' + escapeHtml(textLabel) + "</span>");
    }
    return stash('<a class="wiki-link" href="#' + target + '">' + escapeHtml(textLabel) + "</a>");
  });

  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = href.trim();
    const external = /^https?:\/\//i.test(safeHref);
    const attrs = external ? ' rel="noopener noreferrer"' : "";
    return stash('<a href="' + escapeHtml(safeHref) + '"' + attrs + ">" + escapeHtml(label) + "</a>");
  });

  out = escapeHtml(out);

  out = out.replace(/https?:\/\/[^\s<]+/g, (url) => {
    const clean = url.replace(/[),.;]+$/, "");
    const trail = url.slice(clean.length);
    return stash('<a href="' + clean + '" rel="noopener noreferrer">' + clean + "</a>") + trail;
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^\*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
  out = out.replace(/(^|[^_])_([^_]+)_/g, "$1<em>$2</em>");

  out = out.replace(/\b(F\d{3})\b/g, (_, id) => {
    if (!ctx.findingIds.has(id)) return id;
    return '<a class="cite-id" href="#/findings/' + id + '">' + id + "</a>";
  });

  out = out.replace(/@@SLOT(\d+)@@/g, (_, index) => slots[Number(index)]);
  return out;
}

function findingCard(row, kicker, title) {
  return {
    kicker,
    title,
    body: shortenClaim(row.claim),
    cite: row.id + " · " + row.locator,
    route: "/findings/" + row.id,
  };
}

function buildFeatured(findingsById) {
  function row(id) {
    const found = findingsById.get(id);
    if (!found) fail("featured finding missing: " + id);
    return found;
  }

  return {
    snapshot: [
      { value: "0.488", label: "All-trait reported h², Polderman 2015", route: "/findings/F003" },
      { value: "0.468", label: "Cognitive-domain twin h²", route: "/findings/F009" },
      { value: "0.19", label: "Intelligence SNP h², Savage 2018", route: "/findings/F036" },
      { value: "0.74", label: "Child social-domain score, Herrmann 2007", route: "/findings/F042" },
    ],
    heritability: [
      findingCard(row("F001"), "Polderman 2015", "Meta-analysis sample"),
      findingCard(row("F003"), "Polderman 2015", "Reported h² and c²"),
      findingCard(row("F009"), "Cognitive domain", "Twin heritability 0.468"),
      findingCard(row("F015"), "Minnesota 1990", "MZA WAIS correlation"),
      findingCard(row("F016"), "Minnesota 1990", "About 70% under a stated assumption"),
      findingCard(row("F047"), "Turkheimer 2003", "SES changes the modeled shares"),
    ],
    gap: [
      { label: "Twin cognitive h²", value: "0.468", width: 100, tone: "" },
      { label: "SNP h² intelligence", value: "0.19", width: 41, tone: "alt" },
      { label: "SNP h² EduYears", value: "0.147", width: 31, tone: "gold" },
    ],
    gapNote:
      'F037 records the arithmetic gaps 0.278 and 0.321. The wiki keeps that row unverified because no source prints those gaps, and EduYears is not the cognitive phenotype. See <a href="#/findings/F037">F037</a>, <a href="#/concepts/snp-heritability">SNP heritability</a>, and <a href="#/findings/F039">F039</a>.',
    primates: [
      findingCard(row("F040"), "Herrmann 2007", "Children, chimpanzees, orangutans"),
      findingCard(row("F041"), "Physical domain", "Children match chimpanzees"),
      findingCard(row("F042"), "Social domain", "Children score higher"),
      findingCard(row("F043"), "Task reversal", "Tool use favors chimpanzees"),
      findingCard(row("F056"), "Povinelli & Eddy 1996", "Front versus back"),
      findingCard(row("F058"), "Hare et al. 2000", "Food only the subordinate can see"),
    ],
  };
}

function htmlDocument() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Human nature, animal nature, and nature vs nurture</title>
  <meta name="description" content="A static reading room for sourced findings on heritability, the twin-versus-DNA gap, and primate comparison experiments.">
  <link rel="icon" href="./assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="./assets/site.css">
</head>
<body>
  <a class="skip" href="#/" id="skip-link">Skip to content</a>
  <header class="masthead">
    <div class="masthead-inner">
      <a class="brand" href="#/">
        <p class="kicker">Journal of sourced claims</p>
        <h1>Nature vs nurture</h1>
      </a>
      <div class="toolbar">
        <form id="header-search" role="search">
          <label class="field">Search
            <input id="header-q" type="search" name="q" placeholder="Search wiki and ledger" autocomplete="off">
          </label>
        </form>
        <button class="icon-btn" id="theme-toggle" type="button">Dark mode</button>
        <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      </div>
      <nav class="nav" id="site-nav" aria-label="Primary">
        <a href="#/">Overview</a>
        <a href="#/explorer">Explorer</a>
        <a href="#/search">Search</a>
        <a href="#/syntheses">Syntheses</a>
        <a href="#/sources">Sources</a>
        <a href="#/entities">Entities</a>
        <a href="#/concepts">Concepts</a>
        <a href="#/briefs">Briefs</a>
        <a href="#/index">Index</a>
      </nav>
    </div>
  </header>
  <main id="app" tabindex="-1">
    <p>Loading the compiled research corpus…</p>
  </main>
  <footer class="footer">
    Compiled from the repository research wiki and <code>research/findings.tsv</code>. Hash routes keep this project site working under a GitHub Pages subdirectory.
  </footer>
  <script src="./assets/site.js"></script>
</body>
</html>
`;
}

function assertAllowlistCoverage() {
  const wikiRoot = path.join(ROOT, "research/wiki");
  const expected = new Set(
    ALLOWLIST.filter((item) => item.rel.startsWith("research/wiki/")).map((item) => item.rel)
  );
  function walk(dir, prefix) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = prefix + "/" + entry.name;
      if (entry.isDirectory()) walk(path.join(dir, entry.name), rel);
      else if (entry.name.endsWith(".md") && !expected.has(rel)) {
        fail("wiki file is not on the explicit allowlist: " + rel);
      }
    }
  }
  walk(wikiRoot, "research/wiki");
}

function verifyOutput(corpus) {
  const required = [
    "index.html",
    ".nojekyll",
    "assets/site.css",
    "assets/site.js",
    "assets/favicon.svg",
    "data/corpus.json",
  ];
  for (const rel of required) {
    if (!fs.existsSync(path.join(OUT, rel))) fail("missing output " + rel);
  }
  const html = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
  if (!html.includes('href="./assets/site.css"') || !html.includes('src="./assets/site.js"')) {
    fail("index.html must use relative ./ asset paths");
  }
  if (/href="\//.test(html) || /src="\//.test(html)) {
    fail("index.html contains an absolute asset path");
  }
  if (corpus.meta.counts.syntheses !== 3) fail("expected 3 syntheses");
  if (corpus.meta.counts.sources !== 37) fail("expected 37 sources");
  if (corpus.meta.counts.entities !== 27) fail("expected 27 entities");
  if (corpus.meta.counts.concepts !== 10) fail("expected 10 concepts");
  if (corpus.meta.counts.findings !== 60) fail("expected 60 findings");
}

function build() {
  if (SOURCE_SLUGS.length !== 37) fail("source allowlist must contain 37 slugs");
  if (ENTITY_SLUGS.length !== 27) fail("entity allowlist must contain 27 slugs");
  if (CONCEPT_SLUGS.length !== 10) fail("concept allowlist must contain 10 slugs");
  if (SYNTHESIS_SLUGS.length !== 3) fail("synthesis allowlist must contain 3 slugs");

  assertAllowlistCoverage();

  const findings = parseTsv(readUtf8("research/findings.tsv"));
  if (findings.length !== 60) fail("expected 60 findings.tsv rows, found " + findings.length);

  const inventoryMd = readUtf8("research/wiki/syntheses/legacy-claim-inventory.md");
  const inventory = parseInventory(inventoryMd);

  const slugRoutes = new Map();
  const findingIds = new Set(findings.map((row) => row.id));
  const pages = [];

  for (const item of ALLOWLIST) {
    if (item.kind === "tsv") continue;
    slugRoutes.set(item.slug, item.route);
  }
  slugRoutes.set("wiki-log", "/briefs/wiki-log");

  const ctx = { slugRoutes, findingIds };

  for (const item of ALLOWLIST) {
    if (item.kind === "tsv") continue;
    const markdown = readUtf8(item.rel);
    const catalog = CATALOG[item.kind];
    pages.push({
      type: item.kind,
      slug: item.slug,
      title: firstHeading(markdown),
      route: item.route,
      sourcePath: item.rel,
      excerpt: excerptFrom(markdown),
      html: stripLeadingTitle(renderMarkdown(markdown, ctx)),
      catalogRoute: catalog.route,
      catalogLabel: catalog.label,
      text: markdown,
    });
  }

  const pagesBySlug = new Map(pages.map((page) => [page.slug, page]));
  const enrichedFindings = findings.map((row) => {
    const pageSlug = inventory.pages.get(row.id) || null;
    const page = pageSlug ? pagesBySlug.get(pageSlug) : null;
    return {
      ...row,
      gate: inventory.gates.get(row.id) || "",
      pageSlug,
      pageRoute: page ? page.route : "",
      pageTitle: page ? page.title : "",
    };
  });

  const findingsById = new Map(enrichedFindings.map((row) => [row.id, row]));

  const searchDocs = [];
  for (const page of pages) {
    searchDocs.push({
      type: page.type,
      title: page.title,
      route: page.route,
      excerpt: page.excerpt,
      haystack: (page.title + " " + page.text).toLowerCase(),
    });
  }
  for (const row of enrichedFindings) {
    searchDocs.push({
      type: "finding",
      title: row.id + " · " + row.status,
      route: "/findings/" + row.id,
      excerpt: row.claim,
      haystack: [row.id, row.status, row.claim, row.locator, row.note, row.source_url, row.gate, row.pageTitle, row.pageSlug].join(" ").toLowerCase(),
    });
  }

  const publicPages = pages.map((page) => {
    const copy = { ...page };
    delete copy.text;
    return copy;
  });

  const corpus = {
    meta: {
      title: "Human nature, animal nature, and nature vs nurture",
      generatedAt: new Date().toISOString(),
      counts: {
        syntheses: pages.filter((page) => page.type === "synthesis").length,
        sources: pages.filter((page) => page.type === "source").length,
        entities: pages.filter((page) => page.type === "entity").length,
        concepts: pages.filter((page) => page.type === "concept").length,
        briefs: pages.filter((page) => page.type === "brief").length,
        findings: enrichedFindings.length,
        pages: pages.length,
      },
    },
    pages: publicPages,
    findings: enrichedFindings,
    searchDocs,
    featured: buildFeatured(findingsById),
  };

  ensureEmptyDir(OUT);
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
  fs.writeFileSync(path.join(OUT, "index.html"), htmlDocument());
  copyFile("site/assets/site.css", "assets/site.css");
  copyFile("site/assets/site.js", "assets/site.js");
  copyFile("site/assets/favicon.svg", "assets/favicon.svg");
  fs.mkdirSync(path.join(OUT, "data"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "data/corpus.json"), JSON.stringify(corpus));

  verifyOutput(corpus);
  console.log(
    "Built _site with " +
      corpus.meta.counts.pages +
      " pages and " +
      corpus.meta.counts.findings +
      " findings."
  );
}

build();
