import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { validateTextClean } from "./quality-gate.mjs";

const BASE_URL = "https://www.prince.sh";
const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, ".ssr");

const entryCandidates = ["entry-server.js", "entry-server.mjs"].map((f) => path.join(ssrDir, f));
const ssrEntryPath = entryCandidates.find((p) => fs.existsSync(p));
if (!ssrEntryPath) {
  console.error(`Missing SSR bundle in ${ssrDir}`);
  process.exit(1);
}

const { renderRoute, getSeoManifest } = await import(pathToFileURL(ssrEntryPath).href);
const manifest = getSeoManifest();
const verifiedClaims = JSON.parse(fs.readFileSync(path.join(rootDir, "content/facts/verified_claims.json"), "utf8"));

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

function sameAsUrls() {
  return [
    "https://github.com/princejain756",
    "https://www.linkedin.com/in/princejainai/",
    "https://www.instagram.com/princej.sh/",
    "https://www.youtube.com/@princejain756",
    "https://x.com/princejain756",
    "https://www.npmjs.com/~princejain756",
    "https://www.agensi.io/creators/prince-jain",
    "https://www.upwork.com/freelancers/~017dfa63d58447d397",
    "https://work.mercor.com/learn/verify/MRC-2026-NPWMX9P2",
    "https://work.mercor.com/learn/verify/MRC-2026-ALGTGRXR",
    "https://medium.com/@prince.sh",
    "https://dev.to/princejain756",
    "https://princejain756.substack.com/",
    "https://apps.apple.com/us/developer/prince-jain/id1882069954",
    "https://princejain756.github.io",
  ];
}

function baseGraphNodes() {
  return [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: "Prince Jain",
      description: "Engineering portfolio, consulting solutions, and technical insights by Prince Jain.",
      inLanguage: "en",
      publisher: { "@id": `${BASE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Prince Jain",
      alternateName: ["princejain756", "princejainai"],
      url: `${BASE_URL}/`,
      jobTitle: "Full-Stack & AI Systems Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Adelev8",
        url: "https://adelev8.com",
      },
      description:
        "Full-Stack & AI Systems Engineer in Bengaluru building production venue operations platforms, real-time Kafka telemetry pipelines, ERPNext integrations, and open-source AI developer tooling.",
      image: `${BASE_URL}/media/prince-portrait.webp`,
      email: "mailto:mail@prince.sh",
      telephone: "+918005634678",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      knowsAbout: [
        "MCP Tool Auditing & Context Engineering",
        "Self-Hosted Multi-Provider AI Gateways",
        "Venue Ticketing, Kiosk & QR Turnstile Anti-Passback",
        "ERPNext v16 & Multi-Warehouse Inventory Sync",
        "Kafka Telemetry Pipelines",
        "Applied RAG & FinBERT ONNX Inference",
        "TypeScript, React, Python, PostgreSQL, Rust",
      ],
      sameAs: sameAsUrls(),
    },
  ];
}

function breadcrumbNode(routeUrl, crumbs) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${routeUrl}#breadcrumb`,
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

function buildHeadBlock(page) {
  const canonicalUrl = `${BASE_URL}${page.route === "/" ? "/" : page.route}`;
  const jsonLdString = JSON.stringify({ "@context": "https://schema.org", "@graph": page.graph }).replace(/<\//g, "<\\/");
  const ogType = page.ogType || "website";
  const robots = page.robots || "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";

  const lines = [
    `  <title>${escapeHtml(page.title)}</title>`,
    `  <meta name="description" content="${escapeHtml(page.description)}" />`,
    `  <meta name="author" content="Prince Jain" />`,
    `  <meta name="robots" content="${escapeHtml(robots)}" />`,
  ];

  if (!page.noindex) {
    lines.push(`  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  }

  lines.push(
    `  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />`,
    `  <link rel="alternate" type="application/rss+xml" title="Prince Jain Insights RSS" href="/rss.xml" />`,
    `  <link rel="alternate" type="application/atom+xml" title="Prince Jain Insights Atom" href="/atom.xml" />`,
    `  <meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `  <meta property="og:site_name" content="Prince Jain" />`,
    `  <meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `  <meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `  <meta property="og:image" content="${BASE_URL}/og-image.png" />`,
    `  <meta property="og:image:width" content="1200" />`,
    `  <meta property="og:image:height" content="630" />`,
    `  <meta property="og:image:type" content="image/png" />`,
    `  <meta property="og:image:alt" content="${escapeHtml(page.title)}" />`,
    `  <meta property="og:locale" content="en_IN" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:creator" content="@princejain756" />`,
    `  <meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `  <meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `  <meta name="twitter:image" content="${BASE_URL}/og-image.png" />`,
    `  <script type="application/ld+json">${jsonLdString}</script>`
  );

  return `<!-- SEO:HEAD:START -->\n${lines.join("\n")}\n  <!-- SEO:HEAD:END -->`;
}

const today = new Date().toISOString().slice(0, 10);
const routes = [];

// Home
routes.push({
  route: "/",
  outFile: "index.html",
  title: "Prince Jain | Full-Stack & AI Systems Engineer",
  description:
    "Full-Stack & AI Systems Engineer in Bengaluru building production venue operations platforms, real-time Kafka telemetry systems, ERPNext stacks, and open-source AI tooling.",
  lastmod: today,
  priority: "1.0",
  changefreq: "weekly",
  ogType: "profile",
  graph: [
    ...baseGraphNodes(),
    {
      "@type": "ProfilePage",
      "@id": `${BASE_URL}/#webpage`,
      url: `${BASE_URL}/`,
      name: "Prince Jain | Full-Stack & AI Systems Engineer",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      mainEntity: { "@id": `${BASE_URL}/#person` },
      inLanguage: "en",
    },
  ],
});

// About
routes.push({
  route: "/about",
  outFile: "about.html",
  title: manifest.about.seoTitle,
  description: manifest.about.description,
  lastmod: today,
  priority: "0.9",
  changefreq: "monthly",
  ogType: "profile",
  graph: [
    ...baseGraphNodes(),
    {
      "@type": "ProfilePage",
      "@id": `${BASE_URL}/about#webpage`,
      url: `${BASE_URL}/about`,
      name: manifest.about.seoTitle,
      description: manifest.about.description,
      isPartOf: { "@id": `${BASE_URL}/#website` },
      mainEntity: { "@id": `${BASE_URL}/#person` },
      inLanguage: "en",
    },
    breadcrumbNode(`${BASE_URL}/about`, [
      { name: "Home", item: `${BASE_URL}/` },
      { name: "About Prince Jain", item: `${BASE_URL}/about` },
    ]),
  ],
});

// Evidence
routes.push({
  route: "/evidence",
  outFile: "evidence.html",
  title: "Engineering Evidence Registry | Prince Jain",
  description:
    "Verified engineering benchmarks and bounded measurement scopes across Adelev8 Venue OS, REACHLINE Kafka telemetry, Lekha ERP, ctxvitals, and 48+ upstream OSS PRs.",
  lastmod: today,
  priority: "0.9",
  changefreq: "weekly",
  graph: [
    ...baseGraphNodes(),
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}/evidence#webpage`,
      url: `${BASE_URL}/evidence`,
      name: "Engineering Evidence Registry | Prince Jain",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#person` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: manifest.evidence.length,
        itemListElement: manifest.evidence.map((row, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${row.system}: ${row.metric}`,
          description: row.boundary,
        })),
      },
      inLanguage: "en",
    },
    breadcrumbNode(`${BASE_URL}/evidence`, [
      { name: "Home", item: `${BASE_URL}/` },
      { name: "Evidence", item: `${BASE_URL}/evidence` },
    ]),
  ],
});

// Work Case Studies
for (const wc of manifest.workCases) {
  const fullUrl = `${BASE_URL}${wc.route}`;
  routes.push({
    route: wc.route,
    outFile: `work/${wc.slug}.html`,
    title: wc.title,
    description: wc.description,
    lastmod: today,
    priority: "0.85",
    changefreq: "monthly",
    graph: [
      ...baseGraphNodes(),
      {
        "@type": "WebPage",
        "@id": `${fullUrl}#webpage`,
        url: fullUrl,
        name: wc.title,
        description: wc.description,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        about: { "@id": `${BASE_URL}/#person` },
        inLanguage: "en",
      },
      breadcrumbNode(fullUrl, [
        { name: "Home", item: `${BASE_URL}/` },
        { name: wc.title.split(" | ")[0], item: fullUrl },
      ]),
    ],
  });
}

// Solutions Index
routes.push({
  route: "/solutions",
  outFile: "solutions.html",
  title: "Engineering Consulting Solutions | Prince Jain",
  description:
    "Eight scoped systems engineering offerings: MCP audits, self-hosted AI gateways, venue QR turnstile POS, ERPNext v16, Kafka telemetry, RAG copilots, and Razorpay slot booking.",
  lastmod: today,
  priority: "0.95",
  changefreq: "weekly",
  graph: [
    ...baseGraphNodes(),
    {
      "@type": "CollectionPage",
      "@id": `${BASE_URL}/solutions#webpage`,
      url: `${BASE_URL}/solutions`,
      name: "Engineering Consulting Solutions | Prince Jain",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#person` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: manifest.solutions.length,
        itemListElement: manifest.solutions.map((s, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${BASE_URL}/solutions/${s.slug}`,
          name: s.title,
        })),
      },
      inLanguage: "en",
    },
    breadcrumbNode(`${BASE_URL}/solutions`, [
      { name: "Home", item: `${BASE_URL}/` },
      { name: "Solutions", item: `${BASE_URL}/solutions` },
    ]),
  ],
});

// Individual Solutions
for (const sol of manifest.solutions) {
  const fullUrl = `${BASE_URL}/solutions/${sol.slug}`;
  const solGraph = [
    ...baseGraphNodes(),
    {
      "@type": "Service",
      "@id": `${fullUrl}#service`,
      url: fullUrl,
      name: sol.title,
      serviceType: sol.primaryKeyword,
      description: sol.description,
      provider: { "@id": `${BASE_URL}/#person` },
      areaServed: ["IN", "US", "GB", "SG", "Global Remote"],
    },
    breadcrumbNode(fullUrl, [
      { name: "Home", item: `${BASE_URL}/` },
      { name: "Solutions", item: `${BASE_URL}/solutions` },
      { name: sol.shortTitle, item: fullUrl },
    ]),
  ];
  if (Array.isArray(sol.faqs) && sol.faqs.length > 0) {
    solGraph.push({
      "@type": "FAQPage",
      "@id": `${fullUrl}#faq`,
      mainEntity: sol.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  routes.push({
    route: `/solutions/${sol.slug}`,
    outFile: `solutions/${sol.slug}.html`,
    title: sol.seoTitle,
    description: sol.description,
    lastmod: today,
    priority: "0.9",
    changefreq: "monthly",
    graph: solGraph,
  });
}

// Insights Index
routes.push({
  route: "/insights",
  outFile: "insights.html",
  title: "Engineering Insights & Benchmarks | Prince Jain",
  description:
    "Primary-source technical notes and production benchmarks covering MCP context audits, LiteLLM stream resets, QR anti-passback, ERPNext sync, and Kafka telemetry.",
  lastmod: today,
  priority: "0.9",
  changefreq: "daily",
  graph: [
    ...baseGraphNodes(),
    {
      "@type": "CollectionPage",
      "@id": `${BASE_URL}/insights#webpage`,
      url: `${BASE_URL}/insights`,
      name: "Engineering Insights & Benchmarks | Prince Jain",
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#person` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: manifest.insights.length,
        itemListElement: manifest.insights.map((a, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${BASE_URL}/insights/${a.slug}`,
          name: a.title,
        })),
      },
      inLanguage: "en",
    },
    breadcrumbNode(`${BASE_URL}/insights`, [
      { name: "Home", item: `${BASE_URL}/` },
      { name: "Insights", item: `${BASE_URL}/insights` },
    ]),
  ],
});

// Individual Insights
for (const art of manifest.insights) {
  const fullUrl = `${BASE_URL}/insights/${art.slug}`;
  const artGraph = [
    ...baseGraphNodes(),
    {
      "@type": "TechArticle",
      "@id": `${fullUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": fullUrl },
      headline: art.title,
      description: art.description,
      datePublished: art.datePublished,
      dateModified: art.dateModified,
      author: { "@id": `${BASE_URL}/#person` },
      publisher: { "@id": `${BASE_URL}/#person` },
      keywords: art.primaryKeyword,
      inLanguage: "en",
      image: `${BASE_URL}/og-image.png`,
      citation: (art.citations || []).map((c) => c.url),
    },
    breadcrumbNode(fullUrl, [
      { name: "Home", item: `${BASE_URL}/` },
      { name: "Insights", item: `${BASE_URL}/insights` },
      { name: art.title, item: fullUrl },
    ]),
  ];
  if (Array.isArray(art.faqs) && art.faqs.length > 0) {
    artGraph.push({
      "@type": "FAQPage",
      "@id": `${fullUrl}#faq`,
      mainEntity: art.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  routes.push({
    route: `/insights/${art.slug}`,
    outFile: `insights/${art.slug}.html`,
    title: art.seoTitle,
    description: art.description,
    lastmod: art.dateModified || art.datePublished || today,
    priority: "0.8",
    changefreq: "monthly",
    ogType: "article",
    graph: artGraph,
  });
}

// Prerender all indexable routes
const lintErrors = [];
for (const page of routes) {
  const renderedAppHtml = renderRoute(page.route);
  const headHtml = buildHeadBlock(page);
  let html = templateHtml.replace(/<!-- SEO:HEAD:START -->[\s\S]*?<!-- SEO:HEAD:END -->/, headHtml);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerender-path="${escapeHtml(page.route)}">${renderedAppHtml}</div>`
  );

  lintErrors.push(...validateTextClean(`${page.title}\n${page.description}\n${headHtml}`, page.route));

  const targetPath = path.join(distDir, page.outFile);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, "utf8");
}

// Prerender 404.html
const notFoundHtmlRendered = renderRoute("/404");
const notFoundHead = buildHeadBlock({
  route: "/404",
  title: "Page Not Found | Prince Jain",
  description: "Requested page was not found on prince.sh.",
  robots: "noindex,follow",
  noindex: true,
  graph: baseGraphNodes(),
});
let notFoundHtml = templateHtml.replace(/<!-- SEO:HEAD:START -->[\s\S]*?<!-- SEO:HEAD:END -->/, notFoundHead);
notFoundHtml = notFoundHtml.replace(
  '<div id="root"></div>',
  `<div id="root" data-prerender-path="/404">${notFoundHtmlRendered}</div>`
);
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

// robots.txt
const robotsTxt = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

// sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${escapeXml(`${BASE_URL}${r.route === "/" ? "/" : r.route}`)}</loc>
    <lastmod>${escapeXml(r.lastmod || today)}</lastmod>
    <changefreq>${escapeXml(r.changefreq || "weekly")}</changefreq>
    <priority>${escapeXml(r.priority || "0.7")}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

// llms.txt
const llmsTxt = `# Prince Jain

> Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. Builds MCP reliability tooling, self-hosted multi-provider AI gateways, sub-180 ms QR turnstile venue platforms, multi-warehouse ERPNext v16 inventory engines, and low-latency Kafka telemetry pipelines.

## Identity & Verification

- **Canonical URL**: ${BASE_URL}/
- **About & Credentials**: ${BASE_URL}/about
- **Evidence Registry**: ${BASE_URL}/evidence
- **Email**: mail@prince.sh
- **Phone**: +91 80056 34678
- **Location**: Bengaluru, Karnataka, India
- **GitHub**: https://github.com/princejain756
- **LinkedIn**: https://www.linkedin.com/in/princejainai/
- **npm**: https://www.npmjs.com/~princejain756

## Case Studies

- [Adelev8 Venue OS](${BASE_URL}/work/venue-os): Sub-180 ms SHA-256 QR anti-passback turnstiles, kiosk, counter POS, Razorpay UPI, and 10,238 settled payment transactions.
- [REACHLINE Kafka Telemetry](${BASE_URL}/work/reachline): 4th Place Overall at Configure 2026 (Bosch x Zeliot); 214,976 Kafka msgs at 11 ms p50 / 18 ms p95 and 411/411 Kenworth T660 CAN windows.
- [Open Source & Developer CLIs](${BASE_URL}/work/open-source): 48+ merged upstream PRs (BerriAI/litellm, Arize-ai/phoenix, apache/datafusion, apache/arrow-rs, lancedb, reqwest) + 17 npm packages.

## Engineering Consulting Solutions

${manifest.solutions.map((s) => `- [${s.title}](${BASE_URL}/solutions/${s.slug}): ${s.description}`).join("\n")}

## Technical Insights & Benchmarks

${manifest.insights.map((a) => `- [${a.title}](${BASE_URL}/insights/${a.slug}): ${a.description}`).join("\n")}

## Machine-Readable Endpoints

- Full Context Dossier: ${BASE_URL}/llms-full.txt
- XML Sitemap: ${BASE_URL}/sitemap.xml
- RSS Feed: ${BASE_URL}/rss.xml
- Atom Feed: ${BASE_URL}/atom.xml
`;
fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf8");

// llms-full.txt
const llmsFullTxt = `# Prince Jain: Complete Engineering Dossier

Identity: Prince Jain is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, Karnataka, India.
Canonical Website: ${BASE_URL}/
Contact: mail@prince.sh | +91 80056 34678
Profiles: GitHub (https://github.com/princejain756), LinkedIn (https://www.linkedin.com/in/princejainai/), npm (https://www.npmjs.com/~princejain756), Dev.to (https://dev.to/princejain756), Medium (https://medium.com/@prince.sh), X (https://x.com/princejain756).

## Verified Ground-Truth Claims & Measurement Boundaries

${verifiedClaims.claims
  .map(
    (c) => `### ${c.title}
- **Measured Value**: ${c.value} (${c.unit})
- **Boundary**: ${c.boundary}
- **Primary Source**: ${c.sourceUrl}`
  )
  .join("\n\n")}

## Engineering Consulting Solutions

${manifest.solutions
  .map(
    (s) => `### ${s.title}
- **URL**: ${BASE_URL}/solutions/${s.slug}
- **Summary**: ${s.description}
- **Architecture & Proof**: ${s.heroSummary}
- **Deliverables**: ${s.deliverables.join("; ")}`
  )
  .join("\n\n")}

## Published Engineering Insights

${manifest.insights
  .map(
    (a) => `### ${a.title}
- **URL**: ${BASE_URL}/insights/${a.slug}
- **Published**: ${a.datePublished}
- **TL;DR**: ${a.tldr}
- **Citations**: ${(a.citations || []).map((c) => `${c.title} (${c.url})`).join(", ")}`
  )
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
${manifest.insights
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
${manifest.insights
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

lintErrors.push(...validateTextClean(llmsTxt, "llms.txt"));
lintErrors.push(...validateTextClean(llmsFullTxt, "llms-full.txt"));
lintErrors.push(...validateTextClean(rssXml, "rss.xml"));
lintErrors.push(...validateTextClean(atomXml, "atom.xml"));

if (lintErrors.length > 0) {
  console.error("Build SEO clean-text checks failed:");
  for (const err of lintErrors) console.error(`  - ${err}`);
  process.exit(1);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes + 404.html + discovery files cleanly into dist/`);
