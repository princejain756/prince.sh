import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { validateArticle } from "../scripts/quality-gate.mjs";

const rootDir = process.cwd();

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile("/opt/prince-sh-seo/secrets/seo.env");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const topicIdx = args.indexOf("--topic");
const forcedTopicId = topicIdx >= 0 ? args[topicIdx + 1] : null;

const queuePath = path.join(rootDir, "content/editorial_queue.json");
const factsPath = path.join(rootDir, "content/facts/verified_claims.json");
const insightsDir = path.join(rootDir, "content/insights");

const queueData = JSON.parse(fs.readFileSync(queuePath, "utf8"));
const factsData = JSON.parse(fs.readFileSync(factsPath, "utf8"));
const existingArticles = fs
  .readdirSync(insightsDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(insightsDir, f), "utf8")));

const PRIORITY_ORDER = { P0: 0, P1: 1, P2: 2, P3: 3 };
const planned = (queueData.topics || [])
  .filter((t) => (forcedTopicId ? t.id === forcedTopicId : t.status === "planned"))
  .sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 9) - (PRIORITY_ORDER[b.priority] ?? 9));

if (planned.length === 0) {
  console.log("NO_PLANNED_TOPICS_REMAINING");
  process.exit(0);
}

const topic = planned[0];
const relevantFacts = (factsData.claims || []).filter((c) => (topic.factIds || []).includes(c.id));
const factsToProvide = relevantFacts.length > 0 ? relevantFacts : (factsData.claims || []).slice(0, 5);

async function fetchSerpResearch(query) {
  const baseUrl = process.env.SEARXNG_URL || "http://127.0.0.1:8888/search";
  try {
    const url = `${baseUrl}?q=${encodeURIComponent(query)}&format=json`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return [];
    const json = await res.json();
    return (json.results || []).slice(0, 6).map((r) => ({
      title: String(r.title || "").slice(0, 120),
      url: String(r.url || ""),
      snippet: String(r.content || "").replace(/\s+/g, " ").slice(0, 220),
    }));
  } catch {
    return [];
  }
}

async function callLlm(messages) {
  const primaryUrl = process.env.SEO_LLM_URL || "http://127.0.0.1:4210/v1/chat/completions";
  const primaryModel = process.env.SEO_MODEL || "deepseek-v4.1-flash";
  const headers = { "Content-Type": "application/json" };
  if (process.env.SEO_LLM_API_KEY) {
    headers.Authorization = `Bearer ${process.env.SEO_LLM_API_KEY}`;
  }

  try {
    const res = await fetch(primaryUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: primaryModel,
        messages,
        temperature: 0.35,
        max_tokens: 12000,
      }),
      signal: AbortSignal.timeout(180_000),
    });
    if (!res.ok) {
      throw new Error(`Primary LLM HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content || !content.trim()) {
      throw new Error("Primary LLM returned empty message content");
    }
    return content;
  } catch (err) {
    const gwKey = process.env.AI_GATEWAY_API_KEY;
    if (!gwKey) throw err;
    console.warn(`Primary LLM failed (${err.message}); trying https://ai.prince.sh fallback...`);
    const res = await fetch("https://ai.prince.sh/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${gwKey}`,
      },
      body: JSON.stringify({
        model: "auto",
        messages,
        temperature: 0.35,
        max_tokens: 8000,
      }),
      signal: AbortSignal.timeout(120_000),
    });
    if (!res.ok) {
      throw new Error(`Fallback LLM HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content || !content.trim()) throw new Error("Fallback LLM returned empty content");
    return content;
  }
}

function extractJsonObject(raw) {
  let text = String(raw || "").trim();
  if (text.startsWith("```")) {
    text = text.replace(/^```(?:json)?\s*\n?/i, "").replace(/\n?```\s*$/, "").trim();
  }
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(text.slice(start, end + 1));
    }
    throw new Error("Could not locate valid JSON object in model output");
  }
}

const today = new Date().toISOString().slice(0, 10);
const targetWorkMap = {
  S1: "/work/open-source",
  S2: "/work/open-source",
  S3: "/work/venue-os",
  S4: "/work/venue-os",
  S5: "/work/reachline",
  S6: "/work/open-source",
  S7: "/work/venue-os",
  S8: "/work/open-source",
  S9: "/work/venue-os",
  S10: "/work/venue-os",
};

const targetWork = targetWorkMap[topic.pillar] || "/work/open-source";
const serpResults = await fetchSerpResearch(topic.query);
console.log(`Selected topic ${topic.id} (${topic.slug}) | SERP snippets: ${serpResults.length}`);

const systemPrompt = `You are a Principal Technical Writer helping Prince Jain write deeply authoritative engineering articles for https://www.prince.sh.
You must return ONE valid raw JSON object matching the exact schema below and NOTHING else (no prose before or after JSON).

STRICT NON-NEGOTIABLE RULES:
1. Author identity: "Prince Jain" is strictly a "Full-Stack & AI Systems Engineer" at Adelev8 in Bengaluru, India. NEVER write CTO, Chief Technology Officer, CEO, Chief Executive Officer, CMO, Founder, or Co-Founder anywhere.
2. NEVER invent metrics or fabricate client outcomes. Use ONLY exact numbers from the Verified Ground-Truth Facts provided below or well-known open specification documentation.
3. NEVER mention client revenue figures (no INR/USD/dollar/rupee/crore/lakh figures tied to sales, revenue, or bookings).
4. Punctuation: NEVER use em-dash (\u2014), en-dash (\u2013), or spaced double hyphen (" -- ") anywhere in prose, headings, FAQ, or tables. Use colons, parentheses, or commas instead.
5. Banned AI-slop words (NEVER use any of these, including derivatives): leverage, utilize, facilitate, streamline, robust, seamless, delve, navigate, unlock, harness, foster, cultivate, landscape, ecosystem, journey, game-changer, deep dive.
6. Article depth: bodyMarkdown MUST be between 950 and 1300 words, written like an experienced systems engineer sharing concrete implementation details, failure modes, and bounded measurements. Include:
   - At least 3 H2 sections (## ...)
   - At least 1 fenced code or architecture block (\`\`\`bash, \`\`\`ts, \`\`\`python, \`\`\`sql, or \`\`\`text)
   - At least 3 internal Markdown links using exact paths such as [Solution Page](${topic.targetSolution}), [Case Study](${targetWork}), and [Evidence Registry](/evidence).
7. Also populate:
   - "tldr": crisp 45 to 75 word summary directly answering the search query.
   - "table": { "caption": "...", "headers": ["...", "...", "..."], "rows": [[...], [...], [...]] } with concrete verified specs or architecture comparisons.
   - "faqs": 4 concise question/answer pairs matching real buyer/engineer questions.
   - "citations": 2 to 4 valid https:// URLs (official documentation, GitHub repos/PRs, npm/specs, or SERP sources below).

JSON SCHEMA:
{
  "schemaVersion": 1,
  "slug": "${topic.slug}",
  "title": "${topic.title}",
  "seoTitle": "<= 65 chars | Prince Jain",
  "description": "135 to 158 chars meta description",
  "primaryKeyword": "${topic.query}",
  "pillar": "${topic.pillar}",
  "targetSolution": "${topic.targetSolution}",
  "targetWork": "${targetWork}",
  "datePublished": "${today}",
  "dateModified": "${today}",
  "readingMinutes": 7,
  "status": "published",
  "tldr": "...",
  "table": { "caption": "...", "headers": ["..."], "rows": [["..."]] },
  "bodyMarkdown": "...",
  "faqs": [{ "question": "...", "answer": "..." }],
  "citations": [{ "title": "...", "url": "https://..." }]
}`;

const userPrompt = `Write the complete verified article JSON for topic ${topic.id}:
- Slug: ${topic.slug}
- Working Title: ${topic.title}
- Primary Query to Rank For: ${topic.query}
- Target Solution Link: ${topic.targetSolution}
- Target Case Study Link: ${targetWork}

Verified Ground-Truth Facts (stay 100% inside these exact boundaries):
${JSON.stringify(factsToProvide, null, 2)}

Live SERP Context (for structural & citation context only; never fabricate numbers):
${JSON.stringify(serpResults, null, 2)}

Author Identity Summary:
${JSON.stringify(factsData.identity, null, 2)}`;

const messages = [
  { role: "system", content: systemPrompt },
  { role: "user", content: userPrompt },
];

let finalArticle = null;
let lastErrors = [];

for (let attempt = 1; attempt <= 3; attempt += 1) {
  console.log(`Generating article JSON (attempt ${attempt}/3)...`);
  const raw = await callLlm(messages);
  let parsed;
  try {
    parsed = extractJsonObject(raw);
    parsed.slug = topic.slug;
    parsed.pillar = topic.pillar;
    parsed.targetSolution = topic.targetSolution;
    parsed.targetWork = targetWork;
    parsed.datePublished = today;
    parsed.dateModified = today;
    parsed.status = "published";
    parsed.schemaVersion = 1;
  } catch (parseErr) {
    lastErrors = [`JSON parse failed: ${parseErr.message}`];
    console.warn(`Attempt ${attempt} parse error: ${parseErr.message}`);
    messages.push({ role: "assistant", content: raw.slice(0, 2000) });
    messages.push({ role: "user", content: `Your previous output was not valid JSON (${parseErr.message}). Return ONLY one valid JSON object matching the schema.` });
    continue;
  }

  const check = validateArticle(parsed, existingArticles, { minWords: 900 });
  if (check.ok) {
    finalArticle = parsed;
    console.log(`Quality gate PASSED on attempt ${attempt}: words=${check.stats.wordCount}, links=${check.stats.internalLinks}, maxSim=${check.stats.maxTrigramOverlap}`);
    break;
  }

  lastErrors = check.errors;
  console.warn(`Quality gate failed attempt ${attempt}: ${check.errors.join(" | ")}`);
  messages.push({ role: "assistant", content: JSON.stringify(parsed) });
  messages.push({
    role: "user",
    content: `Fix ALL of these quality-gate errors and return the complete corrected JSON object only:\n- ${check.errors.join("\n- ")}`,
  });
}

if (!finalArticle) {
  console.error(`FAILED after 3 attempts for ${topic.slug}:\n- ${lastErrors.join("\n- ")}`);
  process.exit(1);
}

if (dryRun) {
  console.log("DRY_RUN_OK", {
    topicId: topic.id,
    slug: finalArticle.slug,
    seoTitle: finalArticle.seoTitle,
    faqs: finalArticle.faqs.length,
    citations: finalArticle.citations.length,
  });
  process.exit(0);
}

const outArticlePath = path.join(insightsDir, `${finalArticle.slug}.json`);
fs.writeFileSync(outArticlePath, JSON.stringify(finalArticle, null, 2) + "\n", "utf8");

for (const item of queueData.topics) {
  if (item.id === topic.id) {
    item.status = "published";
    item.publishedAt = today;
  }
}
fs.writeFileSync(queuePath, JSON.stringify(queueData, null, 2) + "\n", "utf8");

console.log(`Wrote ${outArticlePath}; rebuilding verified insights index & dist/...`);
execSync("node scripts/sync-insights-data.mjs && npm run typecheck && npm run build", {
  cwd: rootDir,
  stdio: "inherit",
});
console.log(`GENERATED_INSIGHT_SLUG=${finalArticle.slug}`);
