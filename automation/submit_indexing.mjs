import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const BASE_URL = "https://www.prince.sh";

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
const allPillars = args.includes("--all-pillars");
const urls = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--url" && args[i + 1]) {
    urls.push(args[i + 1]);
    i += 1;
  }
}

if (allPillars || urls.length === 0) {
  const pillarRoutes = [
    `${BASE_URL}/`,
    `${BASE_URL}/about`,
    `${BASE_URL}/photos`,
    `${BASE_URL}/evidence`,
    `${BASE_URL}/contact`,
    `${BASE_URL}/mcp-index`,
    `${BASE_URL}/diagnostic`,
    `${BASE_URL}/solutions`,
    `${BASE_URL}/insights`,
    `${BASE_URL}/work/payproof-ai`,
    `${BASE_URL}/work/venue-os`,
    `${BASE_URL}/work/reachline`,
    `${BASE_URL}/work/open-source`,
    `${BASE_URL}/solutions/mcp-reliability-audit`,
    `${BASE_URL}/solutions/self-hosted-ai-gateway`,
    `${BASE_URL}/solutions/venue-ticketing-pos`,
    `${BASE_URL}/solutions/erpnext-retail-inventory`,
    `${BASE_URL}/solutions/kafka-telemetry-pipelines`,
    `${BASE_URL}/solutions/production-rag-voice-copilots`,
    `${BASE_URL}/solutions/atomic-booking-razorpay`,
    `${BASE_URL}/solutions/fractional-ai-systems-engineer`,
    `${BASE_URL}/solutions/website-and-ecommerce-development`,
    `${BASE_URL}/solutions/growth-marketing-seo-geo`,
    `${BASE_URL}/solutions/mobile-app-development`,
    `${BASE_URL}/solutions/brand-creative-social-growth`,
    `${BASE_URL}/solutions/full-service-web-app-marketing`,
  ];
  const insightsDir = path.join(process.cwd(), "content/insights");
  if (fs.existsSync(insightsDir)) {
    for (const f of fs.readdirSync(insightsDir).filter((x) => x.endsWith(".json")).sort()) {
      pillarRoutes.push(`${BASE_URL}/insights/${f.replace(/\.json$/, "")}`);
    }
  }
  for (const u of pillarRoutes) {
    if (!urls.includes(u)) urls.push(u);
  }
}

const uniqueUrls = [...new Set(urls)];
console.log(`Preparing indexing submission for ${uniqueUrls.length} URLs (dryRun=${dryRun})`);

if (dryRun) {
  console.log(JSON.stringify({ urls: uniqueUrls }, null, 2));
  process.exit(0);
}

// 1. IndexNow submission
const indexNowKey = process.env.INDEXNOW_KEY || "3155974b6c140bc962474f1cd7978d88";
let indexNowStatus = "skipped";
try {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "www.prince.sh",
      key: indexNowKey,
      keyLocation: `${BASE_URL}/${indexNowKey}.txt`,
      urlList: uniqueUrls,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  indexNowStatus = `HTTP ${res.status}`;
  console.log(`IndexNow response: ${indexNowStatus}`);
} catch (err) {
  indexNowStatus = `ERR: ${err.message}`;
  console.warn(`IndexNow warning: ${indexNowStatus}`);
}

// 2. Google Indexing API via built-in crypto JWT
function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function getGoogleAccessToken(creds) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: creds.client_email,
      scope: "https://www.googleapis.com/auth/indexing",
      aud: creds.token_uri || "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );
  const signInput = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signInput);
  const sig = signer
    .sign(creds.private_key, "base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
  const assertion = `${signInput}.${sig}`;

  const tokenRes = await fetch(creds.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!tokenRes.ok) {
    throw new Error(`OAuth token exchange failed HTTP ${tokenRes.status}`);
  }
  const tokenJson = await tokenRes.json();
  return tokenJson.access_token;
}

const credsPath =
  process.env.GOOGLE_INDEXING_CREDENTIALS ||
  "/opt/prince-sh-seo/secrets/google-indexing-credentials.json";

let googleOk = 0;
let googleFail = 0;
let googleNote = "";

if (fs.existsSync(credsPath)) {
  try {
    const creds = JSON.parse(fs.readFileSync(credsPath, "utf8"));
    const accessToken = await getGoogleAccessToken(creds);
    const batch = uniqueUrls.slice(0, 25);
    for (const url of batch) {
      const pubRes = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ url, type: "URL_UPDATED" }),
        signal: AbortSignal.timeout(15_000),
      });
      if (pubRes.ok) {
        googleOk += 1;
        console.log(`Google Indexing HTTP ${pubRes.status}: ${url}`);
      } else {
        googleFail += 1;
        const bodyText = await pubRes.text();
        googleNote = `HTTP ${pubRes.status}: ${bodyText.slice(0, 160)}`;
        console.warn(`Google Indexing ${pubRes.status} on ${url}: ${bodyText.slice(0, 160)}`);
        if (pubRes.status === 403) {
          console.warn("Note: Service account needs Owner permission in Google Search Console for sc-domain:prince.sh.");
          break;
        }
      }
    }
  } catch (err) {
    googleNote = err.message;
    console.warn(`Google Indexing error: ${err.message}`);
  }
} else {
  googleNote = `No credentials file at ${credsPath}`;
  console.log(googleNote);
}

// 3. Best-effort local ntfy notification
try {
  await fetch("http://127.0.0.1:8095/prince-seo", {
    method: "POST",
    headers: { Title: "prince.sh SEO Indexing Summary" },
    body: `URLs: ${uniqueUrls.length} | IndexNow: ${indexNowStatus} | Google ok=${googleOk} fail=${googleFail} ${googleNote}`.trim(),
    signal: AbortSignal.timeout(5_000),
  });
} catch {
  // best-effort only
}
