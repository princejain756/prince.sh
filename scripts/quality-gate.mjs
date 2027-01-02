import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const BANNED_VOCAB = [
  "leverage",
  "leveraging",
  "leveraged",
  "leverages",
  "utilize",
  "utilizing",
  "utilized",
  "utilizes",
  "utilization",
  "facilitate",
  "facilitating",
  "facilitated",
  "facilitates",
  "streamline",
  "streamlining",
  "streamlined",
  "streamlines",
  "robust",
  "robustly",
  "robustness",
  "seamless",
  "seamlessly",
  "delve",
  "delving",
  "delved",
  "delves",
  "navigate",
  "navigating",
  "navigated",
  "navigates",
  "unlock",
  "unlocking",
  "unlocked",
  "unlocks",
  "harness",
  "harnessing",
  "harnessed",
  "harnesses",
  "foster",
  "fostering",
  "fostered",
  "fosters",
  "cultivate",
  "cultivating",
  "cultivated",
  "cultivates",
  "landscape",
  "landscapes",
  "ecosystem",
  "ecosystems",
  "journey",
  "journeys",
  "game-changer",
  "game changer",
  "game-changers",
  "game changers",
  "deep dive",
  "deep-dive",
  "deep dives",
  "deep-dives",
];

export const BANNED_TITLES_REGEX =
  /\b(CTO|Chief Technology Officer|CEO|Chief Executive Officer|CMO|Chief Marketing Officer|Founder|Co-Founder)\b/i;

export const FORBIDDEN_REVENUE_REGEX =
  /\b(revenue|sales|gmv|turnover|ticket sales|booking value|booking revenue|arr|mrr)\b[^.\n]{0,70}(\$|₹|INR|USD|\d+\s?(crore|lakh|cr))|(₹|INR)\s?\d+[\d,.]*/i;

const PUBLIC_FILING_ALLOWLIST_REGEX =
  /\b(?:OpenAI|Oracle)\b[^.\n]{0,140}(?:10-Q|10-K|annualized revenue|remaining performance obligations)/i;

export const UNSUBSTANTIATED_SUPERLATIVE_REGEX =
  /\b(fastest|guaranteed|best in the world|unbeatable|#1 globally|100% guaranteed)\b/i;

export const BANNED_TOOL_REGEX = /\b(?:opencode|opendesign)\b|substack\.com/i;

export const BANNED_DASHES_REGEX = /[\u2014\u2013]/;

const BANNED_VOCAB_REGEXES = BANNED_VOCAB.map((word) => ({
  word,
  rx: new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"),
}));

export function stripCodeFences(markdown) {
  return String(markdown || "").replace(/```[\s\S]*?```/g, " ");
}

export function stripHtmlNonProse(html) {
  let out = String(html || "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, " ")
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");

  out = out
    .replace(/&mdash;|&#8212;|&#x2014;/gi, "\u2014")
    .replace(/&ndash;|&#8211;|&#x2013;/gi, "\u2013")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");

  return out;
}

export function stripXmlTags(xml) {
  return String(xml || "")
    .replace(/<\?[\s\S]*?\?>/g, " ")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, " $1 ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&mdash;|&#8212;|&#x2014;/gi, "\u2014")
    .replace(/&ndash;|&#8211;|&#x2013;/gi, "\u2013")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function findForbiddenRevenueMatch(text) {
  const lines = String(text || "").split(/\r?\n/);
  for (const line of lines) {
    const sentences = line.split(/(?<=[.!?])\s+/);
    for (const sentence of sentences) {
      if (PUBLIC_FILING_ALLOWLIST_REGEX.test(sentence)) continue;
      const match = sentence.match(FORBIDDEN_REVENUE_REGEX);
      if (match) return match[0];
    }
  }
  return null;
}

export function extractTextFields(article) {
  const parts = [
    article.title || "",
    article.seoTitle || "",
    article.description || "",
    article.tldr || "",
    stripCodeFences(article.bodyMarkdown || ""),
  ];
  if (Array.isArray(article.faqs)) {
    for (const faq of article.faqs) {
      parts.push(faq.question || "", faq.answer || "");
    }
  }
  if (article.table && Array.isArray(article.table.rows)) {
    parts.push(article.table.caption || "");
    for (const row of article.table.rows) {
      parts.push(...row.map((c) => String(c || "")));
    }
  }
  return parts.join("\n");
}

function tokenizeForSimilarity(text) {
  return stripCodeFences(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function buildTrigrams(tokens) {
  const set = new Set();
  for (let i = 0; i <= tokens.length - 3; i += 1) {
    set.add(`${tokens[i]} ${tokens[i + 1]} ${tokens[i + 2]}`);
  }
  return set;
}

export function trigramContainment(textA, textB) {
  const trigramsA = buildTrigrams(tokenizeForSimilarity(textA));
  const trigramsB = buildTrigrams(tokenizeForSimilarity(textB));
  if (trigramsA.size === 0 || trigramsB.size === 0) return 0;
  let overlap = 0;
  for (const t of trigramsA) {
    if (trigramsB.has(t)) overlap += 1;
  }
  return overlap / Math.min(trigramsA.size, trigramsB.size);
}

export function validateTextClean(text, label = "output", options = {}) {
  const mode = options.mode || "plain";
  let prose = String(text || "");
  if (mode === "html") {
    prose = stripHtmlNonProse(prose);
  } else if (mode === "markdown") {
    prose = stripCodeFences(prose);
  } else if (mode === "xml") {
    prose = stripXmlTags(prose);
  }

  const errors = [];

  if (BANNED_DASHES_REGEX.test(prose) || /\s--\s/.test(prose)) {
    errors.push(`${label}: contains forbidden em/en dash or spaced double hyphen`);
  }

  const titleMatch = prose.match(BANNED_TITLES_REGEX);
  if (titleMatch) {
    errors.push(`${label}: contains forbidden C-suite or Founder title "${titleMatch[0]}"`);
  }

  const revMatch = findForbiddenRevenueMatch(prose);
  if (revMatch) {
    errors.push(`${label}: contains potential client revenue figure "${revMatch}"`);
  }

  const supMatch = prose.match(UNSUBSTANTIATED_SUPERLATIVE_REGEX);
  if (supMatch) {
    errors.push(`${label}: contains unsubstantiated superlative "${supMatch[0]}"`);
  }

  const toolMatch = prose.match(BANNED_TOOL_REGEX);
  if (toolMatch) {
    errors.push(`${label}: contains banned tool or retired mirror reference "${toolMatch[0]}"`);
  }

  for (const { word, rx } of BANNED_VOCAB_REGEXES) {
    if (rx.test(prose)) {
      errors.push(`${label}: contains banned AI-slop word or phrase "${word}"`);
    }
  }

  return errors;
}

export function validateArticle(article, existingArticles = [], options = {}) {
  const minWords = options.minWords ?? 850;
  const maxOverlap = options.maxOverlap ?? 0.35;
  const errors = [];
  const warnings = [];

  const requiredStrings = [
    "slug",
    "title",
    "seoTitle",
    "description",
    "primaryKeyword",
    "pillar",
    "targetSolution",
    "targetWork",
    "datePublished",
    "dateModified",
    "tldr",
    "bodyMarkdown",
  ];

  for (const key of requiredStrings) {
    if (typeof article[key] !== "string" || !article[key].trim()) {
      errors.push(`Missing or empty string field: ${key}`);
    }
  }

  if (!/^[a-z0-9-]+$/.test(article.slug || "")) {
    errors.push(`Invalid slug format: ${article.slug}`);
  }

  const proseAll = extractTextFields(article);
  errors.push(...validateTextClean(proseAll, `article(${article.slug || "unknown"})`, { mode: "plain" }));

  const bodyWords = String(article.bodyMarkdown || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  if (bodyWords < minWords) {
    errors.push(`bodyMarkdown word count ${bodyWords} is below minimum ${minWords}.`);
  }

  const tldrWords = String(article.tldr || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  if (tldrWords < 25 || tldrWords > 105) {
    errors.push(`tldr word count ${tldrWords} should be between 25 and 105 words.`);
  }

  if (!Array.isArray(article.faqs) || article.faqs.length < 3) {
    errors.push("Article must contain at least 3 FAQs.");
  }

  if (!Array.isArray(article.citations) || article.citations.length < 2) {
    errors.push("Article must contain at least 2 external or canonical citations.");
  } else {
    for (const cite of article.citations) {
      if (!cite?.title || !/^https:\/\//.test(cite?.url || "")) {
        errors.push(`Invalid citation URL or title: ${JSON.stringify(cite)}`);
      }
    }
  }

  if (
    !article.table ||
    !Array.isArray(article.table.headers) ||
    article.table.headers.length < 2 ||
    !Array.isArray(article.table.rows) ||
    article.table.rows.length < 2
  ) {
    errors.push("Article must include a structured comparison/benchmark table with >= 2 rows.");
  }

  if (!/```[\s\S]+?```/.test(article.bodyMarkdown || "")) {
    errors.push("Article bodyMarkdown must include at least one fenced code or architecture block.");
  }

  const internalLinks =
    (article.bodyMarkdown || "").match(/\]\(\/(?:solutions|work|insights|about|evidence|contact)(?:\/[^)]*)?\)/g) || [];
  if (internalLinks.length < 2) {
    errors.push(`Article must include at least 2 internal links (found ${internalLinks.length}).`);
  }

  if (article.targetSolution && !String(article.bodyMarkdown || "").includes(article.targetSolution)) {
    warnings.push(`bodyMarkdown does not explicitly link to targetSolution ${article.targetSolution}`);
  }

  let maxTrigramOverlap = 0;
  for (const other of existingArticles) {
    if (!other || other.slug === article.slug) continue;
    const overlap = trigramContainment(article.bodyMarkdown || "", other.bodyMarkdown || "");
    if (overlap > maxTrigramOverlap) maxTrigramOverlap = overlap;
    if (overlap >= maxOverlap) {
      errors.push(`Trigram similarity ${overlap.toFixed(3)} with "${other.slug}" meets/exceeds ${maxOverlap}`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      wordCount: bodyWords,
      tldrWords,
      internalLinks: internalLinks.length,
      maxTrigramOverlap: Number(maxTrigramOverlap.toFixed(3)),
    },
  };
}

function walkFiles(dir, extFilter) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extFilter));
    } else if (!extFilter || extFilter(full)) {
      results.push(full);
    }
  }
  return results.sort();
}

function extractTsProse(tsSource) {
  const chunks = [];
  // Extract single-line and multi-line comments
  const commentMatches = tsSource.match(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g) || [];
  for (const c of commentMatches) chunks.push(c);

  // Extract string literals (double-quoted, single-quoted, template literals)
  const stringRegex = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/g;
  const strings = tsSource.match(stringRegex) || [];
  for (const raw of strings) {
    let val = raw.slice(1, -1);
    if (raw.startsWith('"')) {
      try {
        val = JSON.parse(raw);
      } catch {
        // fallback to sliced raw
      }
    }
    chunks.push(stripCodeFences(val));
  }
  return chunks.join("\n");
}

export function runDistComplianceCheck(rootDir = process.cwd()) {
  const errors = [];
  const distDir = path.join(rootDir, "dist");

  if (!fs.existsSync(distDir)) {
    errors.push("dist/ directory does not exist; run npm run build first.");
    return { ok: false, errors, scannedFiles: 0 };
  }

  let scannedFiles = 0;

  // 1. dist/**/*.html
  const htmlFiles = walkFiles(distDir, (f) => f.endsWith(".html"));
  for (const file of htmlFiles) {
    scannedFiles += 1;
    const rel = path.relative(rootDir, file);
    const html = fs.readFileSync(file, "utf8");
    errors.push(...validateTextClean(html, rel, { mode: "html" }));
  }

  // 2. dist/llms.txt and dist/llms-full.txt
  for (const name of ["llms.txt", "llms-full.txt"]) {
    const file = path.join(distDir, name);
    if (!fs.existsSync(file)) {
      errors.push(`Missing dist/${name}`);
      continue;
    }
    scannedFiles += 1;
    errors.push(...validateTextClean(fs.readFileSync(file, "utf8"), `dist/${name}`, { mode: "markdown" }));
  }

  // 3. dist/*.xml
  const xmlFiles = walkFiles(distDir, (f) => f.endsWith(".xml"));
  for (const file of xmlFiles) {
    scannedFiles += 1;
    const rel = path.relative(rootDir, file);
    errors.push(...validateTextClean(fs.readFileSync(file, "utf8"), rel, { mode: "xml" }));
  }

  // 4. src/data/*.ts prose strings and comments
  const srcDataDir = path.join(rootDir, "src/data");
  const tsFiles = walkFiles(srcDataDir, (f) => f.endsWith(".ts"));
  for (const file of tsFiles) {
    scannedFiles += 1;
    const rel = path.relative(rootDir, file);
    const prose = extractTsProse(fs.readFileSync(file, "utf8"));
    errors.push(...validateTextClean(prose, rel, { mode: "plain" }));
  }

  // 5. reports/offsite-entity-reach-pack.md (if present)
  const reachPackPath = path.join(rootDir, "reports/offsite-entity-reach-pack.md");
  if (fs.existsSync(reachPackPath)) {
    scannedFiles += 1;
    errors.push(
      ...validateTextClean(fs.readFileSync(reachPackPath, "utf8"), "reports/offsite-entity-reach-pack.md", {
        mode: "markdown",
      })
    );
  }

  return { ok: errors.length === 0, errors, scannedFiles };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const checkDist = args.includes("--check-dist");

  const insightsDir = path.resolve(REPO_ROOT, "content/insights");
  const files = fs.readdirSync(insightsDir).filter((f) => f.endsWith(".json")).sort();
  const articles = files.map((f) => JSON.parse(fs.readFileSync(path.join(insightsDir, f), "utf8")));

  let failed = 0;
  for (let i = 0; i < articles.length; i += 1) {
    const res = validateArticle(articles[i], articles);
    const badge = res.ok ? "PASS" : "FAIL";
    console.log(
      `[${badge}] ${articles[i].slug} | words=${res.stats.wordCount} links=${res.stats.internalLinks} maxSim=${res.stats.maxTrigramOverlap}`
    );
    if (res.warnings.length > 0) {
      for (const w of res.warnings) console.warn(`  WARN: ${w}`);
    }
    if (!res.ok) {
      failed += 1;
      for (const e of res.errors) console.error(`  ERR: ${e}`);
    }
  }

  if (checkDist) {
    const distCheck = runDistComplianceCheck(REPO_ROOT);
    if (!distCheck.ok) {
      failed += distCheck.errors.length;
      console.error(`Dist & prose compliance check FAILED (${distCheck.errors.length} issues across ${distCheck.scannedFiles} files):`);
      for (const err of distCheck.errors) console.error(`  ERR: ${err}`);
    } else {
      console.log(`[PASS] Dist & prose compliance check passed across ${distCheck.scannedFiles} files.`);
    }
  }

  if (failed > 0) process.exit(1);
}
