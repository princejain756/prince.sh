import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { runDistComplianceCheck, validateTextClean } from "./quality-gate.mjs";

const BASE_URL = "https://www.prince.sh";
const INDEXNOW_KEY = "3155974b6c140bc962474f1cd7978d88";
const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, ".ssr");

const entryCandidates = ["entry-server.js", "entry-server.mjs"].map((f) => path.join(ssrDir, f));
const ssrEntryPath = entryCandidates.find((p) => fs.existsSync(p));
if (!ssrEntryPath) {
  console.error(`Missing SSR bundle in ${ssrDir}`);
  process.exit(1);
}

const { renderRoute, getSeoManifest, resolveRouteMeta, buildRouteGraph } = await import(
  pathToFileURL(ssrEntryPath).href
);
const manifest = getSeoManifest();
const verifiedClaims = JSON.parse(fs.readFileSync(path.join(rootDir, "content/facts/verified_claims.json"), "utf8"));
const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, "vercel.json"), "utf8"));

const templatePath = path.join(distDir, "index.html");
const templateHtml = fs.readFileSync(templatePath, "utf8");
if (!templateHtml.includes("<!-- SEO:HEAD:START -->") || !templateHtml.includes("<!-- SEO:HEAD:END -->")) {
  console.error("dist/index.html is missing SEO:HEAD markers");
  process.exit(1);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, "&apos;");
}

function buildHeadBlock(routePath) {
  const meta = resolveRouteMeta(routePath);
  const graph = buildRouteGraph(routePath);
  const jsonLdString = JSON.stringify(graph).replace(/<\//g, "<\\/");

  const lines = [
    `  <title>${escapeHtml(meta.title)}</title>`,
    `  <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `  <meta name="author" content="Prince Jain" />`,
    `  <meta name="robots" content="${escapeHtml(meta.robots)}" />`,
  ];

  if (meta.canonical) {
    lines.push(`  <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`);
  }

  lines.push(
    `  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />`,
    `  <link rel="alternate" type="application/rss+xml" title="Prince Jain Insights RSS" href="/rss.xml" />`,
    `  <link rel="alternate" type="application/atom+xml" title="Prince Jain Insights Atom" href="/atom.xml" />`,
    `  <meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `  <meta property="og:site_name" content="Prince Jain" />`,
    `  <meta property="og:title" content="${escapeHtml(meta.ogTitle)}" />`,
    `  <meta property="og:description" content="${escapeHtml(meta.ogDescription)}" />`,
    `  <meta property="og:url" content="${escapeHtml(meta.ogUrl)}" />`,
    `  <meta property="og:image" content="${BASE_URL}/og-image.png" />`,
    `  <meta property="og:image:width" content="1200" />`,
    `  <meta property="og:image:height" content="630" />`,
    `  <meta property="og:image:type" content="image/png" />`,
    `  <meta property="og:image:alt" content="${escapeHtml(meta.ogTitle)}" />`,
    `  <meta property="og:locale" content="en_IN" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:creator" content="@princejainai" />`,
    `  <meta name="twitter:title" content="${escapeHtml(meta.twitterTitle)}" />`,
    `  <meta name="twitter:description" content="${escapeHtml(meta.twitterDescription)}" />`,
    `  <meta name="twitter:image" content="${BASE_URL}/og-image.png" />`,
    `  <script type="application/ld+json" data-route-schema>${jsonLdString}</script>`
  );

  return {
    meta,
    headHtml: `<!-- SEO:HEAD:START -->\n${lines.join("\n")}\n  <!-- SEO:HEAD:END -->`,
  };
}

const today = new Date().toISOString().slice(0, 10);
const routes = [
  { route: "/", outFile: "index.html", lastmod: today, priority: "1.0", changefreq: "weekly" },
  { route: "/about", outFile: "about.html", lastmod: today, priority: "0.9", changefreq: "monthly" },
  { route: "/photos", outFile: "photos.html", lastmod: today, priority: "0.9", changefreq: "monthly" },
  { route: "/evidence", outFile: "evidence.html", lastmod: today, priority: "0.9", changefreq: "weekly" },
  { route: "/contact", outFile: "contact.html", lastmod: today, priority: "0.95", changefreq: "monthly" },
  { route: "/mcp-index", outFile: "mcp-index.html", lastmod: today, priority: "0.95", changefreq: "weekly" },
  { route: "/diagnostic", outFile: "diagnostic.html", lastmod: today, priority: "0.95", changefreq: "weekly" },
  ...manifest.workCases.map((wc) => ({
    route: wc.route,
    outFile: `work/${wc.slug}.html`,
    lastmod: today,
    priority: "0.85",
    changefreq: "monthly",
  })),
  { route: "/solutions", outFile: "solutions.html", lastmod: today, priority: "0.95", changefreq: "weekly" },
  ...manifest.solutions.map((sol) => ({
    route: `/solutions/${sol.slug}`,
    outFile: `solutions/${sol.slug}.html`,
    lastmod: today,
    priority: "0.9",
    changefreq: "monthly",
  })),
  { route: "/insights", outFile: "insights.html", lastmod: today, priority: "0.9", changefreq: "daily" },
  ...manifest.insights.map((art) => ({
    route: `/insights/${art.slug}`,
    outFile: `insights/${art.slug}.html`,
    lastmod: art.dateModified || art.datePublished || today,
    priority: "0.8",
    changefreq: "monthly",
  })),
];

// Prerender all indexable routes
const renderedPages = [];
for (const page of routes) {
  const renderedAppHtml = renderRoute(page.route);
  const { meta, headHtml } = buildHeadBlock(page.route);
  let html = templateHtml.replace(/<!-- SEO:HEAD:START -->[\s\S]*?<!-- SEO:HEAD:END -->/, headHtml);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerender-path="${escapeHtml(page.route)}">${renderedAppHtml}</div>`
  );

  const targetPath = path.join(distDir, page.outFile);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, "utf8");
  renderedPages.push({ ...page, meta, html, targetPath });
}

// Prerender 404.html (noindex,follow and NO canonical)
const notFoundHtmlRendered = renderRoute("/404");
const { headHtml: notFoundHead } = buildHeadBlock("/404");
let notFoundHtml = templateHtml.replace(/<!-- SEO:HEAD:START -->[\s\S]*?<!-- SEO:HEAD:END -->/, notFoundHead);
notFoundHtml = notFoundHtml.replace(
  '<div id="root"></div>',
  `<div id="root" data-prerender-path="/404">${notFoundHtmlRendered}</div>`
);
const notFoundOutPath = path.join(distDir, "404.html");
fs.writeFileSync(notFoundOutPath, notFoundHtml, "utf8");

// robots.txt (keep synced with public/robots.txt)
const robotsTxt = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: Meta-ExternalFetcher
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: DuckAssistBot
Allow: /

User-agent: YouBot
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

// sitemap.xml with XML Image Sitemap entries
const PORTRAIT_JPG = `${BASE_URL}/media/prince-jain-full-stack-ai-engineer-bengaluru.jpg`;
const PATRIKA_JPG = `${BASE_URL}/media/prince-jain-keynote-speaker-jito-bengaluru.jpg`;
const MARU_JPG = `${BASE_URL}/media/prince-jain-press-feature-maru-rajasthan.jpg`;

const routeImages = {
  "/": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain - Full-Stack and AI Systems Engineer in Bengaluru",
      caption: "Official studio headshot of Prince Jain, Full-Stack and AI Systems Engineer at Adelev8 in Bengaluru, India.",
    },
  ],
  "/about": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain Portrait - About Page",
      caption: "Prince Jain (princejain756, princejainai) builds websites, mobile apps, growth marketing systems, and AI tooling in Bengaluru.",
    },
  ],
  "/photos": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain - Official Studio Portrait",
      caption: "High-resolution IPTC-tagged studio headshot of Prince Jain, Full-Stack and AI Systems Engineer at Adelev8.",
    },
    {
      loc: PATRIKA_JPG,
      title: "Prince Jain Keynote Coverage - Rajasthan Patrika",
      caption: "Rajasthan Patrika press clipping featuring Prince Jain speaking on AI tools and digital systems.",
    },
    {
      loc: MARU_JPG,
      title: "Prince Jain Press Feature - Maru Rajasthan",
      caption: "Maru Rajasthan newspaper feature covering Prince Jain presenting enterprise AI automation.",
    },
  ],
  "/solutions/mobile-app-development": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain - Mobile App Development Bengaluru",
      caption: "Prince Jain builds iOS, macOS, and Android apps (7 public Apple App Store releases).",
    },
  ],
  "/solutions/website-and-ecommerce-development": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain - Website and D2C Development Bengaluru",
      caption: "Custom Next.js 16, React 19, Shopify, and Razorpay websites engineered by Prince Jain at Adelev8.",
    },
  ],
  "/solutions/growth-marketing-seo-geo": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain - Performance Marketing, SEO and GEO Bengaluru",
      caption: "Google Ads certified and Meta CAPI attribution engineer managing 27 Search Console properties.",
    },
  ],
  "/solutions/full-service-web-app-marketing": [
    {
      loc: PORTRAIT_JPG,
      title: "Prince Jain - Full-Service Web, App and Marketing Contracts",
      caption: "Unified website, mobile app, marketing, creative, and AI systems delivery via Adelev8 in Bengaluru.",
    },
  ],
  "/work/payproof-ai": [
    {
      loc: `${BASE_URL}/captures/payproof-live.jpg`,
      title: "PayProof AI - Infriqa #2 Runner-Up by Prince Jain",
      caption: "Deterministic PostgreSQL 16 invoice and bank-registry verification desk built by Prince Jain (2nd Place Runner-Up, 4.20/5 across 900+ participants at Infriqa DBO Edition 1).",
    },
  ],
  "/work/venue-os": [
    {
      loc: `${BASE_URL}/captures/venue-gate.webp`,
      title: "Adelev8 Venue OS QR Turnstile Verification",
      caption: "Sub-180 ms QR gate check and anti-passback lock built by Prince Jain for Bengaluru venue operations.",
    },
  ],
};

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map((r) => {
    const imgs = routeImages[r.route] || [];
    const imgXml = imgs
      .map(
        (im) => `    <image:image>
      <image:loc>${escapeXml(im.loc)}</image:loc>
      <image:title>${escapeXml(im.title)}</image:title>
      <image:caption>${escapeXml(im.caption)}</image:caption>
    </image:image>`
      )
      .join("\n");
    return `  <url>
    <loc>${escapeXml(`${BASE_URL}${r.route === "/" ? "/" : r.route}`)}</loc>
    <lastmod>${escapeXml(r.lastmod || today)}</lastmod>
    <changefreq>${escapeXml(r.changefreq || "weekly")}</changefreq>
    <priority>${escapeXml(r.priority || "0.7")}</priority>${imgXml ? `\n${imgXml}` : ""}
  </url>`;
  })
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

const verifiedClients = [
  "Bigg Bounce (event archive: https://biggbounce.com; live sandbox: https://panel.adelev8.com/ops/sandbox): Adelev8 Venue OS ticketing, touch kiosks, cashier POS, sub-180 ms QR gate anti-passback, and Meta CAPI growth",
  "Saroj Jain (https://sarojjain.com): D2C ethnic-wear storefront architecture, iOS App Store app (v2.0), internal try-on tooling, CRM, and 201k Search Console impressions",
  "Bangalore Palace / Dwar (https://planmysore.prince.sh): Next.js 16 + Drizzle + PostgreSQL ticketing, QR gate anti-passback, HR payroll, OCR invoices, and GST ledger",
  "My Toy Tree (https://mytoytree.com): ERPNext v16 stack, Stalwart/Mail0 self-hosted mail, and Lekha <500 ms inventory sync across 9 warehouses and 1,001 SKUs",
  "Meghdoot Textiles (https://meghdoottextiles.com): ERPNext multi-city inventory, CRM, HRMS, and WhatsApp retailer automation",
  "Fastrack Karting (https://fastrackkarting.com): Motorsport session scheduling and direct consumer booking platform",
  "Livetree (https://livetree.in): Operations portal with bank integration and facility booking flows",
  "BMW KUN Exclusive Bengaluru (https://bmw-kunexclusive-bengaluru.in): Dealership web showcase and Meta acquisition system",
  "SP Life Sciences (https://splifesciences.com): Online pharmacy storefront and batch order pipeline",
  "Trusser (https://trusser.in): D2C e-commerce storefront and admin order-tracking modules",
  "Mulveer Jewellers (https://mulveerjewellers.com): Custom jewellery storefront and digital catalog",
  "The Wall Records (https://2thewall.in): Brand web presence and integrated payment service",
];

// llms.txt
const { entity, metrics, contact, homeFaqs, solutions, insights, workCases, about, officialPhotos } = manifest;
const llmsTxt = `# ${entity.name}

> ${entity.jobTitle} at ${entity.organizationName} in ${entity.city}, ${entity.country} (online handles: ${entity.alternateName.join(", ")}). Ships ${metrics.clientWebsitesCount} client websites and D2C storefronts, ${metrics.appStorePublicCount} public App Store apps, Google/Meta Ads and SEO/GEO systems across ${metrics.gscPropertiesCount} Search Console properties, brand creative systems, sub-180 ms QR turnstile venue platforms, ERPNext v16 stacks, Kafka telemetry pipelines, and open-source AI tooling (${metrics.mergedPrs} merged PRs across ${metrics.mergedPrsRepos} repos, ${metrics.npmPackagesCount} npm CLIs).

## Identity & Contact

- **Canonical URL**: ${BASE_URL}/
- **Name Variations**: ${entity.name}, ${entity.alternateName.join(", ")}
- **Role**: ${entity.jobTitle} at ${entity.organizationName} (${entity.organizationUrl})
- **About & Timeline**: ${BASE_URL}/about
- **Official Photos & Press Kit**: ${BASE_URL}/photos
- **Evidence Registry**: ${BASE_URL}/evidence
- **Top 25 Official MCP Server Index**: ${BASE_URL}/mcp-index
- **5-Day MCP & Agent Reliability Diagnostic**: ${BASE_URL}/diagnostic
- **Project Scoping & Contact**: ${BASE_URL}/contact
- **Email**: ${entity.email}
- **Phone / WhatsApp**: ${entity.phone}
- **Location**: ${entity.city} (Bangalore), ${entity.region}, ${entity.country}
- **GitHub**: https://github.com/princejain756 (${metrics.mergedPrs} merged upstream PRs across ${metrics.mergedPrsRepos} external repos, ${metrics.githubContributions12m.toLocaleString("en-US")} contributions, ${metrics.publicRepos} public repos)
- **LinkedIn**: https://www.linkedin.com/in/princejainai/
- **npm**: https://www.npmjs.com/~princejain756 (${metrics.npmPackagesCount} packages, ${metrics.npmDownloads30d.toLocaleString("en-US")} downloads, ${metrics.npmWindow})
- **Apple App Store**: https://apps.apple.com/us/developer/prince-jain/id1882069954 (${metrics.appStorePublicCount} public iOS & macOS releases)
- **YouTube**: https://www.youtube.com/@princejainai (${metrics.youtubeSubscribers} subscribers, ${metrics.youtubeVideos} videos, ${metrics.youtubeViews.toLocaleString("en-US")} views)
- **X (Twitter)**: https://x.com/princejainai
- **Instagram**: https://www.instagram.com/princej.sh/
- **Peerlist**: https://peerlist.io/princejainai
- **Hashnode**: https://hashnode.com/@princejainai
- **Hugging Face**: https://huggingface.co/princejain756

## Official Photos & Entity Disambiguation

- **Canonical Press Kit**: ${BASE_URL}/photos
${officialPhotos.map((p) => `- **${p.title}**: ${p.jpgUrl} (${p.width}x${p.height} px, credit: ${p.credit})`).join("\n")}

## Case Studies

${workCases.map((wc) => `- [${wc.title.split(" | ")[0]}](${BASE_URL}${wc.route}): ${wc.description}`).join("\n")}

## Consulting & Engineering Solutions (${solutions.length} Offerings)

${solutions.map((s) => `- [${s.code}: ${s.title}](${BASE_URL}/solutions/${s.slug}): ${s.description}`).join("\n")}

## Verified Client Deployments

${verifiedClients.map((c) => `- ${c}`).join("\n")}

## Verified Honors & Competition Awards

${(entity.awards || []).map((a) => `- ${a}`).join("\n")}
${(entity.subjectOf || []).map((s) => `- **${s.name}**: ${s.url}`).join("\n")}

## Verified Credentials

${entity.credentials
  .map((c) => `- ${c.name} (${c.issuer}, ${c.code}, ${c.date})${c.verifyUrl ? `: ${c.verifyUrl}` : ""}`)
  .join("\n")}

## Answer-Ready Q&A Summary

${homeFaqs.map((f) => `- **Q: ${f.question}**\n  A: ${f.answer}`).join("\n")}

## Technical Insights & Benchmarks

${insights.map((a) => `- [${a.title}](${BASE_URL}/insights/${a.slug}): ${a.description}`).join("\n")}

## Machine-Readable Endpoints

- Full Context Dossier: ${BASE_URL}/llms-full.txt
- XML Sitemap: ${BASE_URL}/sitemap.xml
- RSS Feed: ${BASE_URL}/rss.xml
- Atom Feed: ${BASE_URL}/atom.xml
- Contact Page: ${BASE_URL}/contact
`;
fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf8");

// llms-full.txt
const llmsFullTxt = `# ${entity.name}: Complete Engineering, Web & Growth Dossier

Identity: ${entity.canonicalBio}
Online Handles: ${entity.alternateName.join(", ")}
Education: ${entity.alumniOf} (B.Tech CS AI, 2019 to 2023)
Canonical Website: ${BASE_URL}/
Direct Contact: ${BASE_URL}/contact | ${entity.email} | ${entity.phone}
Profiles: ${entity.sameAs.join(", ")}

## Portfolio Snapshot (${metrics.metricsUpdatedDate})

- Upstream Open Source: ${metrics.mergedPrs} merged PRs across ${metrics.mergedPrsRepos} external repositories (${metrics.githubMergedPrs} on GitHub across ${metrics.githubMergedPrsRepos} repos + SQLAlchemy via Gerrit), ${metrics.githubContributions12m.toLocaleString("en-US")} contributions (12m), ${metrics.publicRepos} public repos.
- npm Developer CLIs: ${metrics.npmPackagesCount} packages, ${metrics.npmDownloads30d.toLocaleString("en-US")} downloads (${metrics.npmWindow}).
- Client Websites & Apps: ${metrics.clientWebsitesCount} live client websites, ${metrics.appStorePublicCount} public Apple App Store releases (${metrics.appStoreFeaturedCount} featured), ${metrics.gscPropertiesCount} Google Search Console properties.
- Technical Media & Skills: ${metrics.youtubeVideos} YouTube walkthroughs (${metrics.youtubeSubscribers} subscribers, ${metrics.youtubeViews.toLocaleString("en-US")} views), ${metrics.agensiPackagesCount} Agensi skill packages.

## Verified Ground-Truth Claims & Measurement Boundaries

${verifiedClaims.claims
  .map(
    (c) => `### ${c.title}
- **Measured Value**: ${c.value} (${c.unit})
- **Boundary**: ${c.boundary}
- **Primary Source**: ${c.sourceUrl}`
  )
  .join("\n\n")}

## Verified Client Deployments (Operational Scope Only)

${verifiedClients.map((c) => `- ${c}`).join("\n")}

## Verified Honors & Competition Awards

${(entity.awards || []).map((a) => `- ${a}`).join("\n")}
${(entity.subjectOf || []).map((s) => `- **${s.name}**: ${s.url}`).join("\n")}

## Verified Credentials

${entity.credentials
  .map(
    (c) => `- **${c.name}** | Issuer: ${c.issuer} | Code: ${c.code} | Date: ${c.date}${
      c.verifyUrl ? ` | Verify: ${c.verifyUrl}` : ""
    }`
  )
  .join("\n")}

## Consulting & Engineering Solutions (${solutions.length} Offerings)

${solutions
  .map(
    (s) => `### ${s.code}: ${s.title}
- **URL**: ${BASE_URL}/solutions/${s.slug}
- **Primary Keyword**: ${s.primaryKeyword}
- **Summary**: ${s.description}
- **Architecture**: ${s.architectureSummary}
- **Deliverables**: ${s.deliverables.join("; ")}`
  )
  .join("\n\n")}

## Published Engineering Insights

${insights
  .map(
    (a) => `### ${a.title}
- **URL**: ${BASE_URL}/insights/${a.slug}
- **Published**: ${a.datePublished}
- **TL;DR**: ${a.tldr}
- **Citations**: ${(a.citations || []).map((c) => `${c.title} (${c.url})`).join(", ")}`
  )
  .join("\n\n")}

## Answer-Ready FAQs

${[...homeFaqs, ...about.faqs, ...contact.faqs]
  .map((f) => `### ${f.question}\n${f.answer}`)
  .join("\n\n")}
`;
fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsFullTxt, "utf8");

// rss.xml
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Prince Jain | Engineering Insights &amp; Benchmarks</title>
    <link>${BASE_URL}/insights</link>
    <description>Primary-source engineering notes on MCP tooling, AI gateways, venue turnstile systems, ERPNext stock locks, and Kafka pipelines.</description>
    <language>en-us</language>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${insights
  .map(
    (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(`${BASE_URL}/insights/${a.slug}`)}</link>
      <guid isPermaLink="true">${escapeXml(`${BASE_URL}/insights/${a.slug}`)}</guid>
      <pubDate>${new Date(`${a.datePublished}T04:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(a.tldr)}</description>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(distDir, "rss.xml"), rssXml, "utf8");

// atom.xml
const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Prince Jain | Engineering Insights &amp; Benchmarks</title>
  <link href="${BASE_URL}/atom.xml" rel="self" />
  <link href="${BASE_URL}/insights" />
  <updated>${new Date().toISOString()}</updated>
  <id>${BASE_URL}/insights</id>
  <author>
    <name>Prince Jain</name>
    <email>mail@prince.sh</email>
  </author>
${insights
  .map(
    (a) => `  <entry>
    <title>${escapeXml(a.title)}</title>
    <link href="${escapeXml(`${BASE_URL}/insights/${a.slug}`)}" />
    <id>${escapeXml(`${BASE_URL}/insights/${a.slug}`)}</id>
    <updated>${escapeXml(`${a.dateModified || a.datePublished}T04:00:00Z`)}</updated>
    <summary>${escapeXml(a.tldr)}</summary>
  </entry>`
  )
  .join("\n")}
</feed>
`;
fs.writeFileSync(path.join(distDir, "atom.xml"), atomXml, "utf8");

// Postbuild DOM, SEO, JSON-LD, internal-link & IndexNow assertions
const assertionErrors = [];

// Verify IndexNow key file exists and matches
const indexNowPath = path.join(distDir, `${INDEXNOW_KEY}.txt`);
if (!fs.existsSync(indexNowPath) || fs.readFileSync(indexNowPath, "utf8").trim() !== INDEXNOW_KEY) {
  assertionErrors.push(`Missing or mismatched IndexNow key file in dist/: ${INDEXNOW_KEY}.txt`);
}

// Verify public/robots.txt matches dist/robots.txt
const publicRobotsPath = path.join(rootDir, "public/robots.txt");
if (!fs.existsSync(publicRobotsPath) || fs.readFileSync(publicRobotsPath, "utf8") !== robotsTxt) {
  assertionErrors.push("public/robots.txt does not match generated dist/robots.txt");
}

// Verify XML image sitemap and /photos prerender output
if (!sitemapXml.includes("xmlns:image") || !sitemapXml.includes("prince-jain-full-stack-ai-engineer-bengaluru.jpg")) {
  assertionErrors.push("dist/sitemap.xml missing xmlns:image or canonical portrait entry");
}
if (!fs.existsSync(path.join(distDir, "photos.html"))) {
  assertionErrors.push("Missing prerendered dist/photos.html");
}

function decodeHtmlAttr(val) {
  return String(val || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function validateJsonLdBlocks(html, routeLabel) {
  const scriptRegex = /<script\b([^>]*)type=["']application\/ld\+json["']([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  let count = 0;
  let hasDataRouteSchema = false;
  while ((match = scriptRegex.exec(html)) !== null) {
    count += 1;
    const attrs = `${match[1]} ${match[2]}`;
    if (/\bdata-route-schema\b/i.test(attrs)) {
      hasDataRouteSchema = true;
    }
    const rawJson = match[3].replace(/<\\\//g, "</").trim();
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object") {
        assertionErrors.push(`${routeLabel}: JSON-LD block #${count} did not parse to an object`);
      }
      if (Array.isArray(parsed["@graph"])) {
        for (const node of parsed["@graph"]) {
          if (node["@type"] === "BreadcrumbList" && Array.isArray(node.itemListElement)) {
            for (const item of node.itemListElement) {
              if (typeof item.name !== "string" || !item.name.trim()) {
                assertionErrors.push(`${routeLabel}: BreadcrumbList item missing name`);
              }
            }
          }
        }
      }
    } catch (err) {
      assertionErrors.push(`${routeLabel}: invalid JSON-LD block #${count}: ${err.message}`);
    }
  }
  if (count === 0) {
    assertionErrors.push(`${routeLabel}: missing <script type="application/ld+json">`);
  }
  if (!hasDataRouteSchema) {
    assertionErrors.push(`${routeLabel}: missing data-route-schema attribute on JSON-LD script`);
  }
}

function resolveInternalHrefInDist(href) {
  const cleanPath = href.split("#")[0].split("?")[0];
  if (!cleanPath || cleanPath === "/") {
    return fs.existsSync(path.join(distDir, "index.html"));
  }
  const normalized = cleanPath.replace(/^\/+/, "").replace(/\/+$/, "");
  const candidates = [
    path.join(distDir, normalized),
    path.join(distDir, `${normalized}.html`),
    path.join(distDir, normalized, "index.html"),
  ];
  if (candidates.some((p) => fs.existsSync(p) && fs.statSync(p).isFile())) {
    return true;
  }
  for (const r of vercelConfig.redirects || []) {
    const pattern = new RegExp(`^${r.source}$`);
    if (pattern.test(cleanPath)) return true;
  }
  return false;
}

const seenTitles = new Map();
const seenDescriptions = new Map();

for (const page of renderedPages) {
  const { html, route } = page;
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    assertionErrors.push(`${route}: expected exactly 1 <h1>, found ${h1Count}`);
  }

  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch || mainMatch[1].replace(/<[^>]+>/g, " ").trim().length < 50) {
    assertionErrors.push(`${route}: missing or empty <main> landmark`);
  }

  const footerCount = (html.match(/<footer\b/gi) || []).length;
  if (footerCount !== 1) {
    assertionErrors.push(`${route}: expected exactly 1 <footer>, found ${footerCount}`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? decodeHtmlAttr(titleMatch[1]).trim() : "";
  if (!titleText) {
    assertionErrors.push(`${route}: missing or empty <title>`);
  } else if (seenTitles.has(titleText)) {
    assertionErrors.push(`${route}: duplicate <title> "${titleText}" (already on ${seenTitles.get(titleText)})`);
  } else {
    seenTitles.set(titleText, route);
  }

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  const descText = descMatch ? decodeHtmlAttr(descMatch[1]).trim() : "";
  if (!descText) {
    assertionErrors.push(`${route}: missing or empty <meta name="description">`);
  } else if (seenDescriptions.has(descText)) {
    assertionErrors.push(
      `${route}: duplicate <meta name="description"> (already on ${seenDescriptions.get(descText)})`
    );
  } else {
    seenDescriptions.set(descText, route);
  }

  const expectedCanonical = `${BASE_URL}${route === "/" ? "/" : route}`;
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
  const canonicalHref = canonicalMatch ? decodeHtmlAttr(canonicalMatch[1]) : null;
  if (canonicalHref !== expectedCanonical) {
    assertionErrors.push(`${route}: canonical "${canonicalHref}" does not match "${expectedCanonical}"`);
  }

  validateJsonLdBlocks(html, route);

  if (!html.includes("G-XBDJV73CRW") || !html.includes("100biclehdu")) {
    assertionErrors.push(`${route}: missing GA4 (G-XBDJV73CRW) or Clarity (100biclehdu) analytics tag`);
  }

  const hrefRegex = /<a\b[^>]*\bhref=["'](\/[^"']*)["']/gi;
  let linkMatch;
  while ((linkMatch = hrefRegex.exec(html)) !== null) {
    const href = decodeHtmlAttr(linkMatch[1]);
    if (!resolveInternalHrefInDist(href)) {
      assertionErrors.push(`${route}: broken internal link "${href}"`);
    }
  }
}

// Validate 404.html assertions
{
  const h1Count = (notFoundHtml.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) assertionErrors.push(`/404: expected 1 <h1>, found ${h1Count}`);
  const footerCount = (notFoundHtml.match(/<footer\b/gi) || []).length;
  if (footerCount !== 1) assertionErrors.push(`/404: expected 1 <footer>, found ${footerCount}`);
  const mainMatch = notFoundHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch || mainMatch[1].replace(/<[^>]+>/g, " ").trim().length < 20) {
    assertionErrors.push("/404: missing or empty <main>");
  }
  if (!/<meta\s+name=["']robots["']\s+content=["']noindex,follow["']/i.test(notFoundHtml)) {
    assertionErrors.push('/404: missing <meta name="robots" content="noindex,follow">');
  }
  if (/<link\s+rel=["']canonical["']/i.test(notFoundHtml)) {
    assertionErrors.push("/404: must NOT contain <link rel=\"canonical\">");
  }
  validateJsonLdBlocks(notFoundHtml, "/404");
}

// Stale handle & entity-integrity guard across dist/, index.html, src/, and verified_claims.json
const STALE_HANDLE_PATTERNS = [
  /youtube\.com\/@princejain756/i,
  /@princejain756\s*·[^<\n]{0,60}(?:subscribers|views|videos)/i,
  /peerlist\.io\/princejain756/i,
  /hashnode\.com\/@princejain756/i,
  /(?:x|twitter)\.com\/princejain756/i,
  /linkedin\.com\/in\/princejain756/i,
  /credencewire\.com\/article\/india-artificial-intelligence-leaders-2026/i,
];
const entityCheckFiles = [
  path.join(rootDir, "index.html"),
  path.join(rootDir, "content/facts/verified_claims.json"),
  path.join(rootDir, "src/data/seoPages.ts"),
  path.join(rootDir, "src/data/siteData.ts"),
  path.join(rootDir, "src/components/TalksAndDemosSection.tsx"),
  path.join(distDir, "index.html"),
  path.join(distDir, "about.html"),
  path.join(distDir, "photos.html"),
  path.join(distDir, "llms.txt"),
  path.join(distDir, "llms-full.txt"),
];
for (const file of entityCheckFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, "utf8");
  for (const rx of STALE_HANDLE_PATTERNS) {
    if (rx.test(content)) {
      assertionErrors.push(`${path.relative(rootDir, file)}: contains stale handle matching ${rx}`);
    }
  }
}

// Clean-text compliance gate over dist/ + src/data/ + reports/
const distCompliance = runDistComplianceCheck(rootDir);
if (!distCompliance.ok) {
  assertionErrors.push(...distCompliance.errors);
}

// Also validate newly emitted discovery texts directly
assertionErrors.push(...validateTextClean(llmsTxt, "llms.txt", { mode: "markdown" }));
assertionErrors.push(...validateTextClean(llmsFullTxt, "llms-full.txt", { mode: "markdown" }));
assertionErrors.push(...validateTextClean(rssXml, "rss.xml", { mode: "xml" }));
assertionErrors.push(...validateTextClean(atomXml, "atom.xml", { mode: "xml" }));

if (assertionErrors.length > 0) {
  console.error(`Build SEO assertions FAILED (${assertionErrors.length} issues):`);
  for (const err of assertionErrors) console.error(`  - ${err}`);
  process.exit(1);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `Prerendered ${routes.length} routes + 404.html + discovery files cleanly into dist/ (all SEO, JSON-LD, link, and compliance assertions passed)`
);
