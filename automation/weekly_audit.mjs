import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const BASE_URL = "https://www.prince.sh";
const rootDir = process.cwd();

async function checkUrl(url, expectedStatus, follow = false) {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: follow ? "follow" : "manual",
      signal: AbortSignal.timeout(15_000),
    });
    const ok = Array.isArray(expectedStatus) ? expectedStatus.includes(res.status) : res.status === expectedStatus;
    return { url, status: res.status, expected: expectedStatus, ok, location: res.headers.get("location") || null };
  } catch (err) {
    return { url, status: 0, expected: expectedStatus, ok: false, error: err.message };
  }
}

const checks = await Promise.all([
  checkUrl(`${BASE_URL}/`, 200),
  checkUrl(`${BASE_URL}/about`, 200),
  checkUrl(`${BASE_URL}/evidence`, 200),
  checkUrl(`${BASE_URL}/solutions`, 200),
  checkUrl(`${BASE_URL}/solutions/mcp-reliability-audit`, 200),
  checkUrl(`${BASE_URL}/insights`, 200),
  checkUrl(`${BASE_URL}/insights/ctxvitals-138940-token-context-audit`, 200),
  checkUrl(`${BASE_URL}/robots.txt`, 200),
  checkUrl(`${BASE_URL}/sitemap.xml`, 200),
  checkUrl(`${BASE_URL}/llms.txt`, 200),
  checkUrl(`${BASE_URL}/llms-full.txt`, 200),
  checkUrl(`${BASE_URL}/rss.xml`, 200),
  checkUrl(`${BASE_URL}/atom.xml`, 200),
  checkUrl(`${BASE_URL}/insights/prince-jain-ai-engineer.html`, 200, true),
  checkUrl(`${BASE_URL}/website`, [301, 308]),
  checkUrl("https://w.prince.sh/website", [301, 308]),
  checkUrl(`${BASE_URL}/insights/anita-dongre-bridal-edit-review.html`, 404, true),
]);

let qualityGatePassed = true;
try {
  execSync("node scripts/quality-gate.mjs", { cwd: rootDir, stdio: "inherit" });
} catch {
  qualityGatePassed = false;
}

const queue = JSON.parse(fs.readFileSync(path.join(rootDir, "content/editorial_queue.json"), "utf8"));
const plannedCount = (queue.topics || []).filter((t) => t.status === "planned").length;
const publishedCount = (queue.topics || []).filter((t) => t.status === "published").length;

const insightsDir = path.join(rootDir, "content/insights");
const nowMs = Date.now();
const staleArticles = [];
if (fs.existsSync(insightsDir)) {
  for (const f of fs.readdirSync(insightsDir).filter((x) => x.endsWith(".json"))) {
    const art = JSON.parse(fs.readFileSync(path.join(insightsDir, f), "utf8"));
    const modMs = Date.parse(art.dateModified || art.datePublished || "");
    if (!Number.isNaN(modMs)) {
      const ageDays = Math.floor((nowMs - modMs) / (86400 * 1000));
      if (ageDays > 180) staleArticles.push({ slug: art.slug, ageDays });
    }
  }
}

const failedChecks = checks.filter((c) => !c.ok);
const report = {
  date: new Date().toISOString(),
  qualityGatePassed,
  plannedTopicsRemaining: plannedCount,
  publishedTopicsTotal: publishedCount,
  staleArticlesCount: staleArticles.length,
  staleArticles,
  failedChecksCount: failedChecks.length,
  failedChecks,
  checks,
};

const logsDir = fs.existsSync("/opt/prince-sh-seo/logs") ? "/opt/prince-sh-seo/logs" : "/tmp";
const reportFile = path.join(logsDir, `weekly-audit-${new Date().toISOString().slice(0, 10)}.json`);
fs.writeFileSync(reportFile, JSON.stringify(report, null, 2) + "\n", "utf8");
console.log(`Audit saved to ${reportFile} | failed=${failedChecks.length} | planned=${plannedCount} | published=${publishedCount}`);

try {
  await fetch("http://127.0.0.1:8095/prince-seo", {
    method: "POST",
    headers: { Title: "prince.sh Weekly SEO Audit" },
    body: `QualityGate=${qualityGatePassed} | HTTP Failures=${failedChecks.length} | Published=${publishedCount} | Planned=${plannedCount}`,
    signal: AbortSignal.timeout(5_000),
  });
} catch {
  // best-effort only
}

if (!qualityGatePassed || failedChecks.length > 0) {
  process.exit(1);
}
