import { INSIGHTS_LIST } from "../data/insightsIndex.generated";
import {
  ABOUT_PAGE_DATA,
  CONTACT_PAGE_DATA,
  ENTITY_IDENTITY,
  EVIDENCE_ROWS,
  HOME_FAQS,
  OFFICIAL_PHOTOS,
  PHOTOS_PAGE_DATA,
  SOLUTIONS_DATA,
  type FaqEntry,
} from "../data/seoPages";
import { PORTFOLIO_METRICS } from "../data/siteData";

export type JsonLdNode = Record<string, unknown>;

export interface RouteGraphDocument {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
}

export interface WorkCaseMeta {
  slug: "payproof-ai" | "venue-os" | "reachline" | "open-source";
  route: string;
  title: string;
  shortName: string;
  description: string;
  schemaType: "SoftwareApplication" | "CreativeWork";
  applicationCategory?: string;
  operatingSystem?: string;
  codeRepository?: string;
  sameAs?: string[];
  faqs?: FaqEntry[];
}

export interface RouteMeta {
  route: string;
  title: string;
  description: string;
  robots: string;
  canonical: string | null;
  ogTitle: string;
  ogDescription: string;
  ogType: "website" | "profile" | "article";
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  noindex?: boolean;
}

const BASE_URL = ENTITY_IDENTITY.canonicalOrigin;
const DEFAULT_ROBOTS = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";

export const WORK_CASE_STUDIES: WorkCaseMeta[] = [
  {
    slug: "payproof-ai",
    route: "/work/payproof-ai",
    title: "PayProof AI (Infriqa #2 Runner-Up) | Prince Jain",
    shortName: "PayProof AI",
    description:
      "2nd Place Runner-Up (4.20/5 across 900+ participants) at Infriqa DBO Challenge Edition 1: deterministic PostgreSQL 16 invoice firewall cutting prompt tokens by 96.5% with 80/80 security holdout and zero false authorizations.",
    schemaType: "SoftwareApplication",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Linux, PostgreSQL 16, Python, React, Docker",
    codeRepository: "https://github.com/princejain756/payproof-ai",
    sameAs: [
      "https://payproof-ai-dev.infriqa.ai",
      "https://payproof.prince.sh",
      "https://infriqa.ai/hackathon",
      "https://doi.org/10.5281/zenodo.25903113",
    ],
    faqs: [
      {
        question: "What is PayProof AI built by Prince Jain?",
        answer:
          "PayProof AI is an accounts-payable verification firewall built by Prince Jain (Team princejain756) that placed 2nd Place Runner-Up (4.20/5 across 900+ worldwide participants) at Infriqa Design. Build. Operate. Challenge Edition 1. It restricts AI models to invoice claim extraction while enforcing deterministic PostgreSQL 16 bank-registry, quantity, and replay checks before authorizing payment.",
      },
      {
        question: "How much token and latency reduction did PayProof AI measure?",
        answer:
          "On Infriqa Managed Hosting, PayProof AI cut prompt tokens by 96.5% against the unoptimized reference arm and 89.6% against routing-only while streaming 126 traces and 513 tagged OTLP spans at a 100% attestation match rate. In the 72-case equal-capacity mirror ablation, pg_trgm retrieval cut prompt tokens by 96.7% and sped mixed p50 latency 22.7x (321.9 ms vs 7,310.9 ms) with 80/80 security holdout passes and zero duplicate settlements.",
      },
    ],
  },
  {
    slug: "venue-os",
    route: "/work/venue-os",
    title: "Adelev8 Venue OS | Prince Jain",
    shortName: "Adelev8 Venue OS",
    description:
      "Production ticketing, self-service kiosk, counter POS, Razorpay UPI reconciliation, and sub-180 ms QR turnstile anti-passback system in Bengaluru.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Linux POS, ESC/POS, Turnstile Hardware",
    sameAs: ["https://panel.adelev8.com", "https://panel.adelev8.com/ops/sandbox"],
  },
  {
    slug: "reachline",
    route: "/work/reachline",
    title: "REACHLINE Telemetry | Prince Jain",
    shortName: "REACHLINE Telemetry",
    description:
      "Top 10 Showcase at Configure 2026 (condense-io/reachline, Bosch x Zeliot): 214,976 Kafka messages processed at 11 ms p50 and 18 ms p95 with zero restart duplicates.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Linux, Docker, Kubernetes, Apache Kafka",
    codeRepository: "https://github.com/condense-io/reachline",
    sameAs: ["https://reachline.prince.sh", "https://www.condense.io/configure-2026"],
  },
  {
    slug: "open-source",
    route: "/work/open-source",
    title: "Open Source & CLIs | Prince Jain",
    shortName: "Open Source & CLIs",
    description: `${PORTFOLIO_METRICS.mergedPrs} merged upstream pull requests across ${PORTFOLIO_METRICS.mergedPrsRepos} repos (LiteLLM, Arize Phoenix, DataFusion, Arrow, LanceDB, reqwest) plus ${PORTFOLIO_METRICS.npmPackagesCount} published npm CLIs.`,
    schemaType: "CreativeWork",
    codeRepository: "https://github.com/princejain756",
    sameAs: ["https://www.npmjs.com/~princejain756", "https://www.agensi.io/creators/prince-jain"],
  },
];

export function normalizePathname(pathname: string): string {
  const withoutQuery = (pathname || "/").split("?")[0].split("#")[0];
  const clean = withoutQuery.replace(/\/+$/, "") || "/";
  return clean;
}

function fullUrlFor(route: string): string {
  return `${BASE_URL}${route === "/" ? "/" : route}`;
}

export function resolveRouteMeta(pathname: string): RouteMeta {
  const clean = normalizePathname(pathname);

  if (clean === "/") {
    const title = "Prince Jain | Websites, Mobile Apps, Marketing & AI Systems";
    const description =
      "Prince Jain (princejain756, princejainai, princej.sh): Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru. Infriqa #2 (PayProof AI), websites, D2C e-commerce, iOS/Android apps, Google/Meta Ads, SEO/GEO, venue POS, ERPNext, and 55 merged OSS PRs.";
    const url = fullUrlFor("/");
    return {
      route: "/",
      title,
      description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: title,
      ogDescription: description,
      ogType: "profile",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: description,
    };
  }

  if (clean === "/about") {
    const url = fullUrlFor("/about");
    return {
      route: "/about",
      title: ABOUT_PAGE_DATA.seoTitle,
      description: ABOUT_PAGE_DATA.description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: ABOUT_PAGE_DATA.seoTitle,
      ogDescription: ABOUT_PAGE_DATA.description,
      ogType: "profile",
      ogUrl: url,
      twitterTitle: ABOUT_PAGE_DATA.seoTitle,
      twitterDescription: ABOUT_PAGE_DATA.description,
    };
  }

  if (clean === "/photos") {
    const url = fullUrlFor("/photos");
    return {
      route: "/photos",
      title: PHOTOS_PAGE_DATA.seoTitle,
      description: PHOTOS_PAGE_DATA.description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: PHOTOS_PAGE_DATA.seoTitle,
      ogDescription: PHOTOS_PAGE_DATA.description,
      ogType: "profile",
      ogUrl: url,
      twitterTitle: PHOTOS_PAGE_DATA.seoTitle,
      twitterDescription: PHOTOS_PAGE_DATA.description,
    };
  }

  if (clean === "/evidence") {
    const title = "Engineering Evidence Registry | Prince Jain";
    const description = `Verified engineering and marketing benchmarks across Adelev8 Venue OS, REACHLINE Kafka telemetry, Lekha ERP, Meta CAPI ROAS, 27 Search Console properties, and ${PORTFOLIO_METRICS.mergedPrs} merged upstream OSS PRs.`;
    const url = fullUrlFor("/evidence");
    return {
      route: "/evidence",
      title,
      description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: title,
      ogDescription: description,
      ogType: "website",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: description,
    };
  }

  if (clean === "/contact") {
    const url = fullUrlFor("/contact");
    return {
      route: "/contact",
      title: CONTACT_PAGE_DATA.seoTitle,
      description: CONTACT_PAGE_DATA.description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: CONTACT_PAGE_DATA.seoTitle,
      ogDescription: CONTACT_PAGE_DATA.description,
      ogType: "website",
      ogUrl: url,
      twitterTitle: CONTACT_PAGE_DATA.seoTitle,
      twitterDescription: CONTACT_PAGE_DATA.description,
    };
  }

  if (clean === "/mcp-index") {
    const title = "Top 25 Official MCP Server Token & Schema Index | Prince Jain";
    const description =
      "Live empirical benchmark of 25 official MCP servers: 688 tools, 1,246,594 schema bytes, and 311,658 pre-prompt tokens measured over stdio with ctxvitals and canimcp.";
    const url = fullUrlFor("/mcp-index");
    return {
      route: "/mcp-index",
      title,
      description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: title,
      ogDescription: description,
      ogType: "website",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: description,
    };
  }

  if (clean === "/diagnostic") {
    const title = "5-Day MCP & Agent Reliability Diagnostic | Prince Jain";
    const description =
      "Fixed-scope 5-day engineering audit for production MCP servers and coding-agent runtimes: pre-prompt token tax, cross-client schema drops, guardrail bypasses, and PR-ready patches.";
    const url = fullUrlFor("/diagnostic");
    return {
      route: "/diagnostic",
      title,
      description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: title,
      ogDescription: description,
      ogType: "website",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: description,
    };
  }

  if (clean === "/solutions") {
    const title = "Websites, Mobile Apps, Marketing & AI Solutions | Prince Jain";
    const description = `${SOLUTIONS_DATA.length} scoped services by Prince Jain: full-stack website & D2C development, iOS/Android mobile apps, Google/Meta Ads & SEO/GEO, brand creative, full-service retainers, MCP audits, AI gateways, venue POS, ERPNext v16, and Kafka telemetry.`;
    const url = fullUrlFor("/solutions");
    return {
      route: "/solutions",
      title,
      description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: title,
      ogDescription: description,
      ogType: "website",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: description,
    };
  }

  if (clean.startsWith("/solutions/")) {
    const slug = clean.slice("/solutions/".length);
    const sol = SOLUTIONS_DATA.find((item) => item.slug === slug);
    if (sol) {
      const url = fullUrlFor(clean);
      return {
        route: clean,
        title: sol.seoTitle,
        description: sol.description,
        robots: DEFAULT_ROBOTS,
        canonical: url,
        ogTitle: sol.seoTitle,
        ogDescription: sol.description,
        ogType: "website",
        ogUrl: url,
        twitterTitle: sol.seoTitle,
        twitterDescription: sol.description,
      };
    }
  }

  if (clean.startsWith("/work/")) {
    const slug = clean.slice("/work/".length);
    const work = WORK_CASE_STUDIES.find((item) => item.slug === slug);
    if (work) {
      const url = fullUrlFor(clean);
      return {
        route: clean,
        title: work.title,
        description: work.description,
        robots: DEFAULT_ROBOTS,
        canonical: url,
        ogTitle: work.title,
        ogDescription: work.description,
        ogType: "article",
        ogUrl: url,
        twitterTitle: work.title,
        twitterDescription: work.description,
      };
    }
  }

  if (clean === "/insights") {
    const title = "Engineering Insights & Benchmarks | Prince Jain";
    const description =
      "Primary-source technical notes and production benchmarks covering MCP context audits, LiteLLM stream resets, QR anti-passback, ERPNext sync, and Kafka telemetry.";
    const url = fullUrlFor("/insights");
    return {
      route: "/insights",
      title,
      description,
      robots: DEFAULT_ROBOTS,
      canonical: url,
      ogTitle: title,
      ogDescription: description,
      ogType: "website",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: description,
    };
  }

  if (clean.startsWith("/insights/")) {
    const slug = clean.slice("/insights/".length);
    const art = INSIGHTS_LIST.find((item) => item.slug === slug);
    if (art) {
      const url = fullUrlFor(clean);
      return {
        route: clean,
        title: art.seoTitle,
        description: art.description,
        robots: DEFAULT_ROBOTS,
        canonical: url,
        ogTitle: art.seoTitle,
        ogDescription: art.description,
        ogType: "article",
        ogUrl: url,
        twitterTitle: art.seoTitle,
        twitterDescription: art.description,
      };
    }
  }

  const notFoundTitle = "Page Not Found | Prince Jain";
  const notFoundDescription = "Requested page was not found on prince.sh.";
  const notFoundUrl = `${BASE_URL}/404`;
  return {
    route: clean,
    title: notFoundTitle,
    description: notFoundDescription,
    robots: "noindex,follow",
    canonical: null,
    ogTitle: notFoundTitle,
    ogDescription: notFoundDescription,
    ogType: "website",
    ogUrl: notFoundUrl,
    twitterTitle: notFoundTitle,
    twitterDescription: notFoundDescription,
    noindex: true,
  };
}

function buildWebSiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: `${BASE_URL}/`,
    name: ENTITY_IDENTITY.name,
    alternateName: ENTITY_IDENTITY.alternateName,
    description:
      "Engineering portfolio, website & growth consulting solutions, and primary-source technical benchmarks by Prince Jain.",
    inLanguage: "en",
    publisher: { "@id": `${BASE_URL}/#person` },
  };
}

function buildPortraitImageNode(): JsonLdNode {
  return {
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#portrait`,
    url: ENTITY_IDENTITY.portraitUrl,
    contentUrl: ENTITY_IDENTITY.portraitJpgUrl,
    width: 1000,
    height: 1000,
    encodingFormat: "image/jpeg",
    name: "Prince Jain - Full-Stack and AI Systems Engineer in Bengaluru",
    caption:
      "Official studio headshot of Prince Jain, Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India.",
    creditText: "Prince Jain",
    copyrightNotice: "Copyright 2026 Prince Jain",
    creator: { "@id": `${BASE_URL}/#person` },
    acquireLicensePage: `${BASE_URL}/photos`,
    representativeOfPage: true,
  };
}

function buildSpeakableSpec(): JsonLdNode {
  return {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  };
}

function buildPersonNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    identifier: "princejain756",
    name: ENTITY_IDENTITY.name,
    alternateName: ENTITY_IDENTITY.alternateName,
    url: `${BASE_URL}/`,
    mainEntityOfPage: `${BASE_URL}/`,
    jobTitle: ENTITY_IDENTITY.jobTitle,
    nationality: "Indian",
    worksFor: {
      "@type": "Organization",
      "@id": "https://adelev8.com/#organization",
      name: ENTITY_IDENTITY.organizationName,
      url: ENTITY_IDENTITY.organizationUrl,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: ENTITY_IDENTITY.alumniOf,
    },
    description: ENTITY_IDENTITY.canonicalBio,
    image: { "@id": `${BASE_URL}/#portrait` },
    email: `mailto:${ENTITY_IDENTITY.email}`,
    telephone: ENTITY_IDENTITY.phone.replace(/\s+/g, ""),
    knowsLanguage: ENTITY_IDENTITY.knowsLanguage,
    address: {
      "@type": "PostalAddress",
      addressLocality: ENTITY_IDENTITY.city,
      addressRegion: ENTITY_IDENTITY.region,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales and engineering inquiries",
      email: ENTITY_IDENTITY.email,
      telephone: ENTITY_IDENTITY.phone.replace(/\s+/g, ""),
      url: `${BASE_URL}/contact`,
      availableLanguage: ENTITY_IDENTITY.knowsLanguage,
      areaServed: ["IN", "US", "GB", "SG", "AE"],
    },
    award: ENTITY_IDENTITY.awards,
    subjectOf: ENTITY_IDENTITY.subjectOf.map((item) => ({
      "@type": "WebPage",
      name: item.name,
      url: item.url,
    })),
    hasCredential: ENTITY_IDENTITY.credentials.map((cred) => {
      const node: JsonLdNode = {
        "@type": "EducationalOccupationalCredential",
        name: cred.name,
        credentialCategory: "certificate",
        recognizedBy: {
          "@type": "Organization",
          name: cred.issuer,
        },
        dateCreated: cred.date,
        identifier: cred.code,
      };
      if (cred.verifyUrl) {
        node.url = cred.verifyUrl;
      }
      return node;
    }),
    knowsAbout: ENTITY_IDENTITY.knowsAbout,
    sameAs: ENTITY_IDENTITY.sameAs,
  };
}

function buildProfessionalServiceNode(): JsonLdNode {
  return {
    "@type": "ProfessionalService",
    "@id": `${BASE_URL}/#service`,
    name: `${ENTITY_IDENTITY.name} | Website Development, Marketing & AI Systems`,
    url: `${BASE_URL}/solutions`,
    provider: { "@id": `${BASE_URL}/#person` },
    areaServed: ["IN", "US", "GB", "SG", "AE"],
    address: {
      "@type": "PostalAddress",
      addressLocality: ENTITY_IDENTITY.city,
      addressRegion: ENTITY_IDENTITY.region,
      addressCountry: "IN",
    },
    email: `mailto:${ENTITY_IDENTITY.email}`,
    telephone: ENTITY_IDENTITY.phone.replace(/\s+/g, ""),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering, Web Development & Growth Services",
      itemListElement: SOLUTIONS_DATA.map((sol) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: sol.title,
          description: sol.description,
          url: `${BASE_URL}/solutions/${sol.slug}`,
        },
      })),
    },
  };
}

function buildBreadcrumbNode(routeUrl: string, crumbs: Array<{ name: string; item: string }>): JsonLdNode {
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

function buildFaqNode(routeUrl: string, faqs: FaqEntry[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${routeUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function buildRouteGraph(pathname: string): RouteGraphDocument {
  const clean = normalizePathname(pathname);
  const baseNodes: JsonLdNode[] = [buildWebSiteNode(), buildPortraitImageNode(), buildPersonNode()];
  const fullUrl = fullUrlFor(clean);

  if (clean === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "ProfilePage",
          "@id": `${BASE_URL}/#webpage`,
          url: `${BASE_URL}/`,
          name: resolveRouteMeta("/").title,
          description: resolveRouteMeta("/").description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          mainEntity: { "@id": `${BASE_URL}/#person` },
          primaryImageOfPage: { "@id": `${BASE_URL}/#portrait` },
          dateModified: PORTFOLIO_METRICS.metricsUpdatedDate,
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        buildProfessionalServiceNode(),
        buildFaqNode(`${BASE_URL}/`, HOME_FAQS),
      ],
    };
  }

  if (clean === "/about") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "ProfilePage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: ABOUT_PAGE_DATA.seoTitle,
          description: ABOUT_PAGE_DATA.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          mainEntity: { "@id": `${BASE_URL}/#person` },
          primaryImageOfPage: { "@id": `${BASE_URL}/#portrait` },
          dateModified: PORTFOLIO_METRICS.metricsUpdatedDate,
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "About Prince Jain", item: fullUrl },
        ]),
        buildFaqNode(fullUrl, ABOUT_PAGE_DATA.faqs),
      ],
    };
  }

  if (clean === "/photos") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "ProfilePage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: PHOTOS_PAGE_DATA.seoTitle,
          description: PHOTOS_PAGE_DATA.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          mainEntity: { "@id": `${BASE_URL}/#person` },
          primaryImageOfPage: { "@id": `${BASE_URL}/#portrait` },
          dateModified: PORTFOLIO_METRICS.metricsUpdatedDate,
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        {
          "@type": "ImageGallery",
          "@id": `${fullUrl}#gallery`,
          name: "Official Photos & Press Clippings for Prince Jain",
          url: fullUrl,
          about: { "@id": `${BASE_URL}/#person` },
          associatedMedia: OFFICIAL_PHOTOS.map((photo) => ({
            "@type": "ImageObject",
            "@id": `${fullUrl}#photo-${photo.id}`,
            url: photo.webpUrl,
            contentUrl: photo.jpgUrl,
            width: photo.width,
            height: photo.height,
            encodingFormat: "image/jpeg",
            name: photo.title,
            caption: photo.caption,
            creditText: photo.credit,
            copyrightNotice: "Copyright 2026 Prince Jain",
            creator: { "@id": `${BASE_URL}/#person` },
            acquireLicensePage: fullUrl,
          })),
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "About Prince Jain", item: `${BASE_URL}/about` },
          { name: "Official Photos & Press Kit", item: fullUrl },
        ]),
        buildFaqNode(fullUrl, PHOTOS_PAGE_DATA.faqs),
      ],
    };
  }

  if (clean === "/evidence") {
    const meta = resolveRouteMeta("/evidence");
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "WebPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: meta.title,
          description: meta.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${BASE_URL}/#person` },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: EVIDENCE_ROWS.length,
            itemListElement: EVIDENCE_ROWS.map((row, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: `${row.metric}: ${row.measured}`,
              description: row.boundary,
              url: row.sourceUrl,
            })),
          },
          inLanguage: "en",
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Evidence", item: fullUrl },
        ]),
      ],
    };
  }

  if (clean === "/contact") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "ContactPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: CONTACT_PAGE_DATA.seoTitle,
          description: CONTACT_PAGE_DATA.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          mainEntity: { "@id": `${BASE_URL}/#person` },
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        buildProfessionalServiceNode(),
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Contact", item: fullUrl },
        ]),
        buildFaqNode(fullUrl, CONTACT_PAGE_DATA.faqs),
      ],
    };
  }

  if (clean === "/mcp-index") {
    const meta = resolveRouteMeta("/mcp-index");
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "WebPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: meta.title,
          description: meta.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${BASE_URL}/#person` },
          mainEntity: { "@id": `${fullUrl}#dataset` },
          inLanguage: "en",
        },
        {
          "@type": "Dataset",
          "@id": `${fullUrl}#dataset`,
          name: "Top 25 Official MCP Server Token & Schema Tax Index",
          description: meta.description,
          url: fullUrl,
          creator: { "@id": `${BASE_URL}/#person` },
          dateModified: "2026-11-29",
          keywords: [
            "Model Context Protocol",
            "MCP token overhead",
            "ctxvitals",
            "canimcp",
            "mcp-tax",
            "outputSchema",
          ],
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Top 25 MCP Index", item: fullUrl },
        ]),
      ],
    };
  }

  if (clean === "/diagnostic") {
    const meta = resolveRouteMeta("/diagnostic");
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "WebPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: meta.title,
          description: meta.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${BASE_URL}/#person` },
          mainEntity: { "@id": `${fullUrl}#service` },
          inLanguage: "en",
        },
        {
          "@type": "Service",
          "@id": `${fullUrl}#service`,
          url: fullUrl,
          name: "5-Day MCP & Agent Reliability Diagnostic",
          serviceType: "MCP Server & AI Agent Reliability Audit",
          description: meta.description,
          provider: { "@id": `${BASE_URL}/#person` },
          areaServed: ["IN", "US", "GB", "EU", "SG", "AE"],
          offers: [
            {
              "@type": "Offer",
              name: "5-Day MCP & Agent Diagnostic (Intro Rate, First 2 Teams)",
              price: "2500",
              priceCurrency: "USD",
              url: fullUrl,
            },
            {
              "@type": "Offer",
              name: "5-Day MCP & Agent Diagnostic (Standard Rate)",
              price: "3500",
              priceCurrency: "USD",
              url: fullUrl,
            },
          ],
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "5-Day MCP Diagnostic", item: fullUrl },
        ]),
      ],
    };
  }

  if (clean === "/solutions") {
    const meta = resolveRouteMeta("/solutions");
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "CollectionPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: meta.title,
          description: meta.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${BASE_URL}/#person` },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: SOLUTIONS_DATA.length,
            itemListElement: SOLUTIONS_DATA.map((sol, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${BASE_URL}/solutions/${sol.slug}`,
              name: sol.title,
            })),
          },
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        buildProfessionalServiceNode(),
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Solutions", item: fullUrl },
        ]),
      ],
    };
  }

  if (clean.startsWith("/solutions/")) {
    const slug = clean.slice("/solutions/".length);
    const sol = SOLUTIONS_DATA.find((item) => item.slug === slug);
    if (sol) {
      const nodes: JsonLdNode[] = [
        ...baseNodes,
        {
          "@type": "WebPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: sol.seoTitle,
          description: sol.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          mainEntity: { "@id": `${fullUrl}#service` },
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        {
          "@type": "Service",
          "@id": `${fullUrl}#service`,
          url: fullUrl,
          name: sol.title,
          serviceType: sol.primaryKeyword,
          category: sol.category,
          description: sol.description,
          provider: { "@id": `${BASE_URL}/#person` },
          areaServed: ["IN", "US", "GB", "SG", "AE"],
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Solutions", item: `${BASE_URL}/solutions` },
          { name: sol.shortTitle || sol.title, item: fullUrl },
        ]),
      ];
      if (sol.faqs.length > 0) {
        nodes.push(buildFaqNode(fullUrl, sol.faqs));
      }
      return { "@context": "https://schema.org", "@graph": nodes };
    }
  }

  if (clean.startsWith("/work/")) {
    const slug = clean.slice("/work/".length);
    const work = WORK_CASE_STUDIES.find((item) => item.slug === slug);
    if (work) {
      const workArtifact: JsonLdNode =
        work.schemaType === "SoftwareApplication"
          ? {
              "@type": "SoftwareApplication",
              "@id": `${fullUrl}#software`,
              name: work.shortName,
              url: fullUrl,
              description: work.description,
              applicationCategory: work.applicationCategory || "BusinessApplication",
              operatingSystem: work.operatingSystem || "Linux, Web",
              author: { "@id": `${BASE_URL}/#person` },
              ...(work.codeRepository ? { codeRepository: work.codeRepository } : {}),
              ...(work.sameAs ? { sameAs: work.sameAs } : {}),
            }
          : {
              "@type": "CreativeWork",
              "@id": `${fullUrl}#creativework`,
              name: work.shortName,
              url: fullUrl,
              description: work.description,
              author: { "@id": `${BASE_URL}/#person` },
              ...(work.codeRepository ? { mainEntityOfPage: work.codeRepository } : {}),
              ...(work.sameAs ? { sameAs: work.sameAs } : {}),
            };

      const nodes: JsonLdNode[] = [
        ...baseNodes,
        {
          "@type": "WebPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: work.title,
          description: work.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${BASE_URL}/#person` },
          mainEntity: { "@id": String(workArtifact["@id"]) },
          speakable: buildSpeakableSpec(),
          inLanguage: "en",
        },
        workArtifact,
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: work.shortName, item: fullUrl },
        ]),
      ];
      if (work.faqs && work.faqs.length > 0) {
        nodes.push(buildFaqNode(fullUrl, work.faqs));
      }
      return {
        "@context": "https://schema.org",
        "@graph": nodes,
      };
    }
  }

  if (clean === "/insights") {
    const meta = resolveRouteMeta("/insights");
    return {
      "@context": "https://schema.org",
      "@graph": [
        ...baseNodes,
        {
          "@type": "CollectionPage",
          "@id": `${fullUrl}#webpage`,
          url: fullUrl,
          name: meta.title,
          description: meta.description,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${BASE_URL}/#person` },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: INSIGHTS_LIST.length,
            itemListElement: INSIGHTS_LIST.map((art, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${BASE_URL}/insights/${art.slug}`,
              name: art.title,
            })),
          },
          inLanguage: "en",
        },
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Insights", item: fullUrl },
        ]),
      ],
    };
  }

  if (clean.startsWith("/insights/")) {
    const slug = clean.slice("/insights/".length);
    const art = INSIGHTS_LIST.find((item) => item.slug === slug);
    if (art) {
      const nodes: JsonLdNode[] = [
        ...baseNodes,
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
        buildBreadcrumbNode(fullUrl, [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Insights", item: `${BASE_URL}/insights` },
          { name: art.title, item: fullUrl },
        ]),
      ];
      if (Array.isArray(art.faqs) && art.faqs.length > 0) {
        nodes.push(buildFaqNode(fullUrl, art.faqs));
      }
      return { "@context": "https://schema.org", "@graph": nodes };
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": baseNodes,
  };
}
