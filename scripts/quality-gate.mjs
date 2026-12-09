import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const BANNED_VOCAB = [
  "leverage",
  "leveraging",
  "utilize",
  "utilizing",
  "utilization",
  "facilitate",
  "facilitating",
  "streamline",
  "streamlining",
  "robust",
  "seamless",
  "seamlessly",
  "delve",
  "delving",
  "navigate",
  "navigating",
  "unlock",
  "unlocking",
  "harness",
  "harnessing",
  "foster",
  "fostering",
  "cultivate",
  "cultivating",
  "landscape",
  "ecosystem",
  "journey",
  "game-changer",
  "game changer",
  "deep dive",
];

const BANNED_TITLES_REGEX = /\b(CTO|Chief Technology Officer|CEO|Chief Executive Officer|CMO|Chief Marketing Officer|Founder|Co-Founder)\b/i;
const FORBIDDEN_REVENUE_REGEX = /\b(revenue|sales|gmv|turnover|ticket sales|booking value|arr|mrr)\b[^.\n]{0,70}(\$|₹|INR|USD|\d+\s?(crore|lakh|cr))|(₹|INR)\s?\d+[\d,.]*/i;
const UNSUBSTANTIATED_SUPERLATIVE_REGEX = /\b(fastest|guaranteed|best in the world|unbeatable|#1 globally|100% guaranteed)\b/i;
const BANNED_DASHES_REGEX = /[\u2014\u2013]/;

export function stripCodeFences(markdown) {
  return String(markdown || "").replace(/```[\s\S]*?```/g, " ");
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

  if (BANNED_DASHES_REGEX.test(proseAll) || /\s--\s/.test(proseAll)) {
    errors.push("Contains forbidden em-dash, en-dash, or spaced double hyphen in prose.");
  }

  const titleMatch = proseAll.match(BANNED_TITLES_REGEX);
  if (titleMatch) {
    errors.push(`Contains forbidden C-suite or Founder title: "${titleMatch[0]}"`);
  }

  const revMatch = proseAll.match(FORBIDDEN_REVENUE_REGEX);
  if (revMatch) {
    errors.push(`Contains potential client revenue figure: "${revMatch[0]}"`);
  }

  const supMatch = proseAll.match(UNSUBSTANTIATED_SUPERLATIVE_REGEX);
  if (supMatch) {
    errors.push(`Contains unsubstantiated superlative claim: "${supMatch[0]}"`);
  }

  for (const banned of BANNED_VOCAB) {
    const escaped = banned.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(`\\b${escaped}\\b`, "i");
    if (rx.test(proseAll)) {
      errors.push(`Contains banned AI-slop word or phrase: "${banned}"`);
    }
  }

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

  const internalLinks = (article.bodyMarkdown || "").match(
    /\]\(\/(?:solutions|work|insights|about|evidence)(?:\/[^)]*)?\)/g
  ) || [];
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

export function validateTextClean(text, label = "output") {
  const errors = [];
  if (BANNED_DASHES_REGEX.test(text) || /\s--\s/.test(text)) {
    errors.push(`${label}: contains forbidden em/en dash or spaced double hyphen`);
  }
  const titleMatch = text.match(BANNED_TITLES_REGEX);
  if (titleMatch) {
    errors.push(`${label}: contains forbidden title "${titleMatch[0]}"`);
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const insightsDir = path.resolve(process.cwd(), "content/insights");
  const files = fs.readdirSync(insightsDir).filter((f) => f.endsWith(".json")).sort();
  const articles = files.map((f) => JSON.parse(fs.readFileSync(path.join(insightsDir, f), "utf8")));

  let failed = 0;
  for (let i = 0; i < articles.length; i += 1) {
    const res = validateArticle(articles[i], articles);
    const badge = res.ok ? "PASS" : "FAIL";
    console.log(`[${badge}] ${articles[i].slug} | words=${res.stats.wordCount} links=${res.stats.internalLinks} maxSim=${res.stats.maxTrigramOverlap}`);
    if (res.warnings.length > 0) {
      for (const w of res.warnings) console.warn(`  WARN: ${w}`);
    }
    if (!res.ok) {
      failed += 1;
      for (const e of res.errors) console.error(`  ERR: ${e}`);
    }
  }
  if (failed > 0) process.exit(1);
}
