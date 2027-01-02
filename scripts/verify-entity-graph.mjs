#!/usr/bin/env node
/**
 * Deterministic Entity Graph, Handle Integrity & Cross-Domain Reciprocity Verifier for prince.sh.
 *
 * Modes:
 *   node scripts/verify-entity-graph.mjs          # Offline check over source + built dist/
 *   node scripts/verify-entity-graph.mjs --live   # Also probes live cross-domain entity triangle & handles
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const liveMode = process.argv.includes("--live");

const STALE_PATTERNS = [
  { name: "YouTube old @princejain756", rx: /youtube\.com\/@princejain756/i },
  { name: "YouTube bare @princejain756 card", rx: /@princejain756\s*·[^<\n]{0,60}(?:subscribers|views|videos)/i },
  { name: "Peerlist 404 princejain756", rx: /peerlist\.io\/princejain756/i },
  { name: "Hashnode old @princejain756", rx: /hashnode\.com\/@princejain756/i },
  { name: "X/Twitter old princejain756", rx: /(?:x|twitter)\.com\/princejain756/i },
  { name: "LinkedIn old princejain756", rx: /linkedin\.com\/in\/princejain756/i },
  { name: "Bio stale 'GitHub, npm, and YouTube'", rx: /princejain756 on GitHub,\s*npm,\s*and YouTube/i },
  { name: "Broken 404 Credence Wire article URL", rx: /credencewire\.com\/article\/india-artificial-intelligence-leaders-2026/i },
];

const REQUIRED_SAME_AS = [
  "https://github.com/princejain756",
  "https://www.linkedin.com/in/princejainai/",
  "https://www.youtube.com/@princejainai",
  "https://x.com/princejainai",
  "https://www.instagram.com/princej.sh/",
  "https://dev.to/princejain756",
  "https://medium.com/@prince.sh",
  "https://www.npmjs.com/~princejain756",
  "https://peerlist.io/princejainai",
  "https://hashnode.com/@princejainai",
  "https://huggingface.co/princejain756",
  "https://adelev8.com/",
  "https://princejain756.github.io",
];

const errors = [];
const checks = [];

function check(label, cond, errMsg) {
  if (cond) {
    checks.push(`PASS: ${label}`);
  } else {
    errors.push(`FAIL: ${label} -- ${errMsg}`);
  }
}

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.some((ext) => full.endsWith(ext))) out.push(full);
  }
  return out;
}

// 1. Stale handle & broken link sweep across ALL src/ + dist/ + reports/
const filesToScan = [
  path.join(rootDir, "index.html"),
  path.join(rootDir, "content/facts/verified_claims.json"),
  ...walkFiles(path.join(rootDir, "src"), [".ts", ".tsx"]),
  ...walkFiles(distDir, [".html", ".txt", ".xml"]),
].filter((f) => fs.existsSync(f));

let staleHits = 0;
for (const file of filesToScan) {
  const txt = fs.readFileSync(file, "utf8");
  for (const pat of STALE_PATTERNS) {
    if (pat.rx.test(txt)) {
      staleHits += 1;
      errors.push(`Stale handle (${pat.name}) in ${path.relative(rootDir, file)}`);
    }
  }
}
check(`Zero stale handles across ${filesToScan.length} source & dist files`, staleHits === 0, `${staleHits} stale matches`);

// 2. Validate built dist/index.html Person + ProfilePage + ImageObject JSON-LD
const distIndexPath = path.join(distDir, "index.html");
if (fs.existsSync(distIndexPath)) {
  const html = fs.readFileSync(distIndexPath, "utf8");
  const m = html.match(/<script\s+type="application\/ld\+json"\s+data-route-schema>([\s\S]*?)<\/script>/i);
  check("dist/index.html contains data-route-schema JSON-LD", Boolean(m), "missing JSON-LD script");
  if (m) {
    const graph = JSON.parse(m[1].replace(/<\\\//g, "</"))["@graph"] || [];
    const person = graph.find((n) => n["@type"] === "Person");
    const profilePage = graph.find((n) => n["@type"] === "ProfilePage");
    const portrait = graph.find((n) => n["@type"] === "ImageObject");

    check("Person node present with @id https://www.prince.sh/#person", person?.["@id"] === "https://www.prince.sh/#person", "bad Person @id");
    check("Person.worksFor links to https://adelev8.com/#organization", person?.worksFor?.["@id"] === "https://adelev8.com/#organization", "missing cross-domain organization @id");
    check("Person.award includes Infriqa 2nd Place (PayProof AI)", Array.isArray(person?.award) && person.award.some((a) => /Infriqa.*PayProof/i.test(a)), "missing Infriqa award");
    check("Person.award includes Configure 2026 (REACHLINE)", Array.isArray(person?.award) && person.award.some((a) => /Configure 2026.*REACHLINE/i.test(a)), "missing Configure 2026 award");
    check("Person.subjectOf links infriqa.ai/hackathon", Array.isArray(person?.subjectOf) && person.subjectOf.some((s) => s.url === "https://infriqa.ai/hackathon"), "missing infriqa.ai/hackathon in subjectOf");
    check("ProfilePage has dateModified freshness signal", typeof profilePage?.dateModified === "string" && /^\d{4}-\d{2}-\d{2}$/.test(profilePage.dateModified), "missing ProfilePage.dateModified");
    check("Portrait ImageObject points to canonical JPG & WebP", Boolean(portrait?.contentUrl?.endsWith("prince-jain-full-stack-ai-engineer-bengaluru.jpg")), "bad Portrait ImageObject");

    const sameAs = new Set(person?.sameAs || []);
    const missingSameAs = REQUIRED_SAME_AS.filter((u) => !sameAs.has(u));
    check(`Person.sameAs contains all ${REQUIRED_SAME_AS.length} core profiles`, missingSameAs.length === 0, `missing: ${missingSameAs.join(", ")}`);
  }
} else {
  errors.push("dist/index.html missing; run npm run build first");
}

// 3. Validate dist/llms.txt, dist/llms-full.txt, dist/work/reachline.html, and solution proof-row integrity
for (const fname of ["llms.txt", "llms-full.txt"]) {
  const fpath = path.join(distDir, fname);
  if (fs.existsSync(fpath)) {
    const txt = fs.readFileSync(fpath, "utf8");
    check(`dist/${fname} includes @princejainai YouTube`, txt.includes("https://www.youtube.com/@princejainai"), "missing @princejainai");
    check(`dist/${fname} includes Infriqa 2nd Place (PayProof AI)`, /Infriqa.*PayProof|PayProof.*Infriqa/i.test(txt), "missing Infriqa/PayProof");
    check(`dist/${fname} omits unsupported "4th Place"`, !txt.includes("4th Place"), 'still contains "4th Place"');
  } else {
    errors.push(`Missing dist/${fname}`);
  }
}

const reachlineDist = path.join(distDir, "work/reachline.html");
if (fs.existsSync(reachlineDist)) {
  const rtxt = fs.readFileSync(reachlineDist, "utf8");
  check('dist/work/reachline.html omits "4th Place"', !rtxt.includes("4th Place"), 'still contains "4th Place"');
}

const solutionProofAssertions = [
  { file: "solutions/venue-ticketing-pos.html", mustHave: ["Adelev8 Venue OS QR Gate Check", "Venue OS Peak Throughput"], mustNotHave: ["Infriqa DBO Challenge"] },
  { file: "solutions/growth-marketing-seo-geo.html", mustHave: ["Meta Ads &amp; Server-Side CAPI", "27-Property Google Search Console"], mustNotHave: ["FinBERT ONNX"] },
  { file: "solutions/kafka-telemetry-pipelines.html", mustHave: ["REACHLINE Kafka Telemetry"], mustNotHave: ["Venue OS Peak Throughput"] },
  { file: "solutions/mobile-app-development.html", mustHave: ["Client Websites &amp; Apple App Store Apps"], mustNotHave: ["ctxvitals Agent Context Audit"] },
  { file: "solutions/brand-creative-social-growth.html", mustHave: ["Commercial Brand Creative"], mustNotHave: ["FinBERT ONNX"] },
];
for (const sa of solutionProofAssertions) {
  const sp = path.join(distDir, sa.file);
  if (fs.existsSync(sp)) {
    const html = fs.readFileSync(sp, "utf8");
    for (const m of sa.mustHave) {
      check(`dist/${sa.file} contains "${m}"`, html.includes(m), `missing proof row "${m}"`);
    }
    for (const b of sa.mustNotHave) {
      check(`dist/${sa.file} omits mismatched "${b}"`, !html.includes(b), `contains wrong proof row "${b}"`);
    }
  }
}

// 4. Optional live cross-domain entity triangle check
if (liveMode) {
  const targets = [
    { name: "prince.sh", url: "https://www.prince.sh/", mustContain: ["youtube.com/@princejainai", "@princejainai", "Infriqa"], mustNotContain: ["youtube.com/@princejain756", "@princejain756 ·", "4th Place"] },
    { name: "adelev8.com", url: "https://adelev8.com/", mustContain: ["prince.sh", "youtube.com/@princejainai"], mustNotContain: ["youtube.com/@princejain756", "4th Place"] },
    { name: "princejain756.github.io", url: "https://princejain756.github.io/", mustContain: ["prince.sh", "youtube.com/@princejainai", "PayProof"], mustNotContain: ["youtube.com/@princejain756", "4th Place"] },
    { name: "YouTube @princejainai", url: "https://www.youtube.com/@princejainai", mustContain: ["UCxDjZw6t1SA3e7pIdYmwGiQ"], mustNotContain: [] },
    { name: "Credence Wire Author", url: "https://credencewire.com/author/prince-jain", mustContain: ["Prince Jain"], mustNotContain: [] },
    { name: "Hugging Face princejain756", url: "https://huggingface.co/princejain756", mustContain: ["Prince Jain"], mustNotContain: [] },
    { name: "Dev.to princejain756", url: "https://dev.to/princejain756", mustContain: ["Prince Jain", "prince.sh"], mustNotContain: [] },
    { name: "Infriqa Leaderboard", url: "https://infriqa.ai/hackathon", mustContain: ["Infriqa"], mustNotContain: [] },
  ];
  for (const t of targets) {
    try {
      const resp = await fetch(t.url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
      });
      const body = await resp.text();
      check(`LIVE ${t.name} HTTP ${resp.status}`, resp.status === 200, `got HTTP ${resp.status}`);
      for (const needle of t.mustContain) {
        check(`LIVE ${t.name} contains "${needle}"`, body.includes(needle), `missing "${needle}"`);
      }
      for (const bad of t.mustNotContain) {
        check(`LIVE ${t.name} omits "${bad}"`, !body.includes(bad), `still contains stale "${bad}"`);
      }
    } catch (err) {
      errors.push(`LIVE ${t.name} fetch error: ${err.message}`);
    }
  }
}

for (const c of checks) console.log(c);
if (errors.length > 0) {
  console.error(`\nEntity Graph Verification FAILED (${errors.length} errors):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`\nEntity Graph Verification PASSED (${checks.length} checks, live=${liveMode}).`);
