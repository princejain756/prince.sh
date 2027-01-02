import type { BrandId } from "../components/BrandMark";

export interface ProofItem {
  number: string;
  label: string;
  metricTarget?: number;
  metricSuffix?: string;
  proof: string;
  href: "/work/venue-os" | "/work/reachline" | "/work/open-source";
}

export interface VenueTab {
  id: "ticketing" | "pos" | "gate";
  label: string;
  image: string;
  alt: string;
  caption: string;
  proof: string;
  provenance: string;
}

export interface UpstreamPR {
  repo: string;
  brandId: BrandId;
  number: number;
  title: string;
  stars: string;
  mergedUtc: string;
  causeAndFix: string;
  url: string;
}

export interface NpmPackageItem {
  name: string;
  version: string;
  downloads30d: number;
  summary: string;
  url: string;
}

export interface VideoDemo {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  poster: string;
  youtubeUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface PresentationItem {
  id: string;
  title: string;
  event: string;
  duration: string;
  summary: string;
  videoSrc: string;
  poster: string;
  posterPosition?: string;
}

export interface PressItem {
  id: string;
  source: string;
  brandId?: BrandId;
  date: string;
  title: string;
  summary: string;
  image: string;
  articleUrl?: string;
}

export interface ClientShowcaseItem {
  name: string;
  brandId: BrandId;
  logo: string;
  previewImage?: string;
  sector: string;
  credit?: string;
  deliverable: string;
  url?: string;
  linkLabel?: string;
}

export interface CredentialItem {
  id: string;
  brandId: BrandId;
  name: string;
  issuer: string;
  date: string;
  code: string;
  image?: string;
  thumb?: string;
  verifyUrl?: string;
  verifyLabel?: string;
}

export interface LinkedInPostItem {
  urn: string;
  title: string;
  dateLabel: string;
  excerpt: string;
  url: string;
}

export interface BookItem {
  title: string;
  subtitle: string;
  cover: string;
  kindleUrl: string;
  paperbackUrl?: string;
}

export interface PlatformLinkItem {
  id: string;
  brandId: BrandId;
  name: string;
  handle: string;
  stat: string;
  url: string;
  category: "Engineering" | "Social" | "Credentials" | "Publishing";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  brandId: BrandId;
  period: string;
  location?: string;
  summary: string;
}

export interface AppStoreItem {
  name: string;
  version: string;
  platform: string;
  icon: string;
  summary: string;
  url: string;
}

export const NPM_PACKAGES: NpmPackageItem[] = [
  { name: "repotrap", version: "0.1.0", downloads30d: 469, summary: "Scans repositories and agent configs for prompt injection, invisible Unicode, and execution traps.", url: "https://www.npmjs.com/package/repotrap" },
  { name: "agentblast", version: "0.1.0", downloads30d: 464, summary: "Audits agent permissions from configs and transcripts and suggests narrower policies.", url: "https://www.npmjs.com/package/agentblast" },
  { name: "uislop", version: "0.1.0", downloads30d: 456, summary: "Flags recurring AI-template interface patterns in generated frontend source.", url: "https://www.npmjs.com/package/uislop" },
  { name: "compactsim", version: "0.1.0", downloads30d: 416, summary: "Profiles session logs and replays context compaction policies offline.", url: "https://www.npmjs.com/package/compactsim" },
  { name: "loopbrake", version: "0.1.0", downloads30d: 416, summary: "Detects repeated agent edits and tool errors and emits hooks to break loops.", url: "https://www.npmjs.com/package/loopbrake" },
  { name: "clonesieve", version: "0.1.0", downloads30d: 402, summary: "Finds duplicate helpers and unused exports across JS, TS, and Python.", url: "https://www.npmjs.com/package/clonesieve" },
  { name: "egressleak", version: "0.1.0", downloads30d: 374, summary: "Audits outbound HTTP egress and personal data exposure in agent setups.", url: "https://www.npmjs.com/package/egressleak" },
  { name: "ctxvitals", version: "0.4.0", downloads30d: 152, summary: "Measures token cost across MCP servers, skills, and rule files (grades A to F).", url: "https://www.npmjs.com/package/ctxvitals" },
  { name: "agent-trials", version: "1.2.1", downloads30d: 121, summary: "Runs the same coding task suite across agent CLIs in clean copies and compares scores.", url: "https://www.npmjs.com/package/agent-trials" },
  { name: "slopsieve", version: "0.2.2", downloads30d: 115, summary: "Scores git diffs for weakened tests, debug leftovers, and dead exports.", url: "https://www.npmjs.com/package/slopsieve" },
  { name: "coldstart-cli", version: "0.2.3", downloads30d: 94, summary: "Replays README setup steps in a clean checkout and flags broken instructions.", url: "https://www.npmjs.com/package/coldstart-cli" },
  { name: "canimcp", version: "0.1.0", downloads30d: 66, summary: "Checks MCP server schemas against known client compatibility quirks.", url: "https://www.npmjs.com/package/canimcp" },
  { name: "ruleherd", version: "0.1.3", downloads30d: 64, summary: "Finds contradictions, duplicate rules, and dead file links in agent instructions.", url: "https://www.npmjs.com/package/ruleherd" },
  { name: "mcp-bouncer", version: "0.1.1", downloads30d: 60, summary: "Enforces per-tool allowlists, SSRF guards, and rate limits for stdio MCP servers.", url: "https://www.npmjs.com/package/mcp-bouncer" },
  { name: "mcp-tax-cli", version: "1.0.1", downloads30d: 57, summary: "Counts context tokens consumed by configured MCP servers before the first turn.", url: "https://www.npmjs.com/package/mcp-tax-cli" },
  { name: "dep-census", version: "1.0.0", downloads30d: 53, summary: "Maps the maintainers and concentration risk inside installed npm dependencies.", url: "https://www.npmjs.com/package/dep-census" },
  { name: "readmeroast", version: "1.0.0", downloads30d: 33, summary: "Scores GitHub README files out of 100 and reports missing setup details.", url: "https://www.npmjs.com/package/readmeroast" },
];

export const APP_STORE_APPS: AppStoreItem[] = [
  {
    name: "Saroj Jain: Indian Ethnic Wear",
    version: "v2.0",
    platform: "iOS",
    icon: "/apps/saroj-jain.webp",
    summary: "Native ethnic-wear commerce app synced directly with the Shopify storefront.",
    url: "https://apps.apple.com/us/app/saroj-jain-indian-ethnic-wear/id6762641871",
  },
  {
    name: "File Converter: PDF Image Video",
    version: "v1.1",
    platform: "iOS",
    icon: "/apps/file-converter.webp",
    summary: "On-device media, PDF, and image format converter with share-extension workflow.",
    url: "https://apps.apple.com/us/app/file-converter-pdf-image-video/id6764447378",
  },
  {
    name: "Stress Ninja: Slice & Relax",
    version: "v1.1",
    platform: "iOS",
    icon: "/apps/stress-ninja.webp",
    summary: "Haptic arcade stress-relief app engineered with smooth 60 fps slicing physics.",
    url: "https://apps.apple.com/us/app/stress-ninja-slice-relax/id6821326075",
  },
  {
    name: "FocusPing",
    version: "v1.0",
    platform: "iOS",
    icon: "/apps/focusping.webp",
    summary: "Minimalist focus interval timer and session cadence tracker for iOS.",
    url: "https://apps.apple.com/us/app/focusping/id6780233586",
  },
  {
    name: "Zero-Power Player",
    version: "v1.0",
    platform: "macOS & iOS",
    icon: "/apps/zero-power-player.webp",
    summary: "Low-overhead local media player built to minimize battery and CPU wakeups.",
    url: "https://apps.apple.com/us/app/zero-power-player/id6816212859?mt=12",
  },
  {
    name: "DeSpot",
    version: "v0.1.0",
    platform: "macOS",
    icon: "/apps/despot.webp",
    summary: "Lightweight macOS utility crafted natively with SwiftUI for daily workflow speed.",
    url: "https://apps.apple.com/us/app/despot/id6822864997?mt=12",
  },
];

export const PORTFOLIO_METRICS = {
  mergedPrs: 55,
  mergedPrsRepos: 25,
  githubMergedPrs: 54,
  githubMergedPrsRepos: 24,
  githubContributions12m: 2701,
  publicRepos: 193,
  npmPackagesCount: 26,
  npmDownloads30d: 6023,
  npmWindow: "30d rolling (as of 2027-01-02)",
  appStorePublicCount: 7,
  appStoreFeaturedCount: APP_STORE_APPS.length,
  youtubeSubscribers: "1.21K",
  youtubeVideos: 73,
  youtubeViews: 10871,
  devtoArticlesCount: 28,
  agensiPackagesCount: 12,
  clientWebsitesCount: "20+",
  gscPropertiesCount: 27,
  metricsUpdatedDate: "2027-01-02",
} as const;

export const SITE_META = {
  name: "Prince Jain",
  role: "Full-Stack & AI Systems Engineer",
  context: "Adelev8 · Bengaluru, India",
  pitch:
    "I build full-stack websites, D2C e-commerce platforms, performance marketing and SEO/GEO systems, venue ticketing with QR turnstile entry, real-time Kafka pipelines, and open-source AI tooling.",
  youtubeSubs: `${PORTFOLIO_METRICS.youtubeSubscribers} subscribers`,
  youtubeSummary: `${PORTFOLIO_METRICS.youtubeSubscribers} subscribers · ${PORTFOLIO_METRICS.youtubeVideos} videos · ${PORTFOLIO_METRICS.youtubeViews.toLocaleString("en-US")} views`,
  email: "mail@prince.sh",
  phone: "+91 80056 34678",
  resumePath: "/Prince-Jain-Resume.pdf",
  githubUrl: "https://github.com/princejain756",
  linkedinUrl: "https://www.linkedin.com/in/princejainai/",
  instagramPersonalUrl: "https://www.instagram.com/princej.sh/",
  instagramCredenceUrl: "https://www.instagram.com/credencewire/",
  xUrl: "https://x.com/princejainai",
  youtubeUrl: "https://www.youtube.com/@princejainai",
  mediumUrl: "https://medium.com/@prince.sh",
  devtoUrl: "https://dev.to/princejain756",
  /** @deprecated Removed from public profile; kept as empty string until M2 removes card from CredentialsAndSocialSection */
  substackUrl: "",
  npmUrl: "https://www.npmjs.com/~princejain756",
  agensiCreatorUrl: "https://www.agensi.io/creators/prince-jain",
  upworkUrl: "https://www.upwork.com/freelancers/~017dfa63d58447d397",
  mercorUrl: "https://work.mercor.com/learn/verify/MRC-2026-CYKLUD7L",
  dossierUrl: "https://princejain756.github.io",
  legacyPortfolioUrl: "https://w.prince.sh",
  operatingSiteUrl: "https://w.prince.sh",
  appStoreDevUrl: "https://apps.apple.com/us/developer/prince-jain/id1882069954",
  elevenLabsVoice1Url: "https://elevenlabs.io/app/voice-library?voiceId=nlfCCF4tMv8BmJx9arPO",
  elevenLabsVoice2Url: "https://elevenlabs.io/app/voice-library?voiceId=AMYtAh0F0P3iH1uImfZh",
  agensiUrl: "https://www.agensi.io",
  metricsDate: `Counts updated ${PORTFOLIO_METRICS.metricsUpdatedDate} via GitHub, npm, YouTube, and App Store APIs`,
} as const;

export const PROOF_INDEX: ProofItem[] = [
  {
    number: "01",
    label: "Adelev8 Venue OS",
    metricTarget: 180,
    metricSuffix: " ms",
    proof: "QR gate check < 180 ms (token verify + DB entry lock)",
    href: "/work/venue-os",
  },
  {
    number: "02",
    label: "REACHLINE",
    metricTarget: 214976,
    proof: "18 ms p95 Kafka pipeline (214,976 simulated msgs)",
    href: "/work/reachline",
  },
  {
    number: "03",
    label: "Upstream Open Source",
    metricTarget: PORTFOLIO_METRICS.mergedPrs,
    proof: `${PORTFOLIO_METRICS.mergedPrs} merged PRs across ${PORTFOLIO_METRICS.mergedPrsRepos} external repositories`,
    href: "/work/open-source",
  },
];

export const VENUE_TABS: VenueTab[] = [
  {
    id: "gate",
    label: "QR Gate",
    image: "/captures/venue-gate.webp",
    alt: "Side-by-side turnstile gate verification sequence: first scan admitted (4 guests cleared), repeat scan blocked by SHA-256 anti-passback lock",
    caption:
      "First scan clears four guests; repeat presentation is rejected in under 180 ms (token verify + DB entry lock).",
    proof: "Pass BB-948201",
    provenance: "Sandbox simulation (sample guest data, pass BB-948201)",
  },
  {
    id: "ticketing",
    label: "Ticketing",
    image: "/captures/venue-ticketing.webp",
    alt: "Bigg Bounce online ticketing workflow showing venue selection, calendar availability, and session capacity slots",
    caption:
      "Redis reserves session slot capacity while Razorpay UPI payment is pending to prevent weekend overselling.",
    proof: "3,526 online orders (Bigg Bounce)",
    provenance: "Production booking flow (archived)",
  },
  {
    id: "pos",
    label: "POS & Kiosk",
    image: "/captures/venue-pos.webp",
    alt: "Adelev8 Venue OS point-of-sale interface for counter admission, F&B add-ons, and thermal receipt printing",
    caption:
      "Cashier terminals and self-service touch kiosks print admission bands and GST receipts via ESC/POS drivers.",
    proof: "7,116 POS orders (Counter & Kiosk)",
    provenance: "Sandbox POS console (synthetic shift figures)",
  },
];

export const CLIENTS_SHOWCASE: ClientShowcaseItem[] = [
  {
    name: "Saroj Jain",
    brandId: "sarojjain",
    logo: "/clients/sarojjain.webp",
    previewImage: "/clients/previews/sarojjain-pc.webp",
    sector: "D2C Ethnic Fashion",
    deliverable: "Storefront architecture, iOS App Store app (v2.0), internal try-on tooling & CRM",
    url: "https://sarojjain.com",
  },
  {
    name: "Meghdoot Textiles",
    brandId: "meghdoot",
    logo: "/clients/meghdoot.webp",
    previewImage: "/clients/previews/meghdoot-pc.webp",
    sector: "Textile ERP",
    deliverable: "ERPNext multi-city inventory, CRM, HRMS & WhatsApp retailer workflow",
    url: "https://meghdoottextiles.com",
  },
  {
    name: "Charlotte Tilbury India",
    brandId: "charlotte-tilbury",
    logo: "/clients/charlotte-tilbury.webp",
    previewImage: "/clients/previews/charlotte-tilbury-pc.webp",
    sector: "Luxury Beauty",
    credit: "Via Adelev8",
    deliverable: "Campaign microsite & luxury beauty showcase build",
  },
  {
    name: "SP Life Sciences",
    brandId: "splifesciences",
    logo: "/clients/splifesciences.webp",
    previewImage: "/clients/previews/splifesciences-pc.webp",
    sector: "Pharmaceuticals",
    credit: "Via Maninfini",
    deliverable: "Online pharmacy storefront & batch order pipeline on dedicated infrastructure",
    url: "https://splifesciences.com",
  },
  {
    name: "Trusser",
    brandId: "trusser",
    logo: "/clients/trusser.webp",
    previewImage: "/clients/previews/trusser-pc.webp",
    sector: "D2C & Packaging",
    credit: "Via Maninfini",
    deliverable: "E-commerce storefront & admin order-tracking modules",
    url: "https://trusser.in",
  },
  {
    name: "Bigg Bounce",
    brandId: "biggbounce",
    logo: "/clients/biggbounce.webp",
    sector: "Entertainment Park",
    credit: "Via Adelev8",
    deliverable: "Venue OS ticketing, touch kiosks, cashier POS & QR anti-passback turnstiles (event ended)",
    url: "https://biggbounce.com",
    linkLabel: "Event archive (biggbounce.com)",
  },
  {
    name: "BMW KUN Exclusive",
    brandId: "bmw",
    logo: "/clients/bmw-adelev8.webp",
    sector: "Automotive",
    credit: "Via Adelev8",
    deliverable: "Luxury dealership web showcase & Meta acquisition system in Bengaluru",
    url: "https://bmw-kunexclusive-bengaluru.in",
  },
  {
    name: "MyToyTree",
    brandId: "mytoytree",
    logo: "/clients/mytoytree.webp",
    sector: "Retail ERP",
    credit: "Via Adelev8",
    deliverable: "Self-hosted 8-container ERP, exhibition POS & mail stack (1,001 SKUs, 9 warehouses)",
    url: "https://mytoytree.com",
  },
  {
    name: "Fastrack Karting",
    brandId: "fastrackkarting",
    logo: "/clients/fastrackkarting.webp",
    sector: "Motorsport Venues",
    credit: "Via Adelev8",
    deliverable: "Track session scheduling & direct consumer booking platform",
    url: "https://fastrackkarting.com",
  },
  {
    name: "Livetree",
    brandId: "livetree",
    logo: "/clients/livetree.webp",
    sector: "Live Events",
    credit: "Via Adelev8",
    deliverable: "Operations portal with bank integration & facility booking flows",
    url: "https://livetree.in",
  },
  {
    name: "MIT Research Collab",
    brandId: "mit",
    logo: "/clients/mit.webp",
    sector: "Research & Engineering",
    deliverable: "Collaborative technical systems prototype & web experience",
  },
  {
    name: "Maninfini Automation",
    brandId: "maninfini",
    logo: "/clients/maninfini.webp",
    sector: "Enterprise SaaS",
    deliverable: "Tesseract OCR invoice pipelines, ERPNext deployments & B2B automations",
  },
  {
    name: "Stones Gallery",
    brandId: "stonesgallery",
    logo: "/clients/stonesgallery.webp",
    sector: "Retail & Architecture",
    deliverable: "Architectural stone catalog platform & lead capture pipeline",
    url: "https://stonesgallery.in",
  },
  {
    name: "DecisionIQ",
    brandId: "decisioniq",
    logo: "/clients/decisioniq.webp",
    sector: "Analytics SaaS",
    deliverable: "Decision intelligence frontend & analytics workflow",
  },
  {
    name: "Jayraj Fire",
    brandId: "jayraj",
    logo: "/clients/jayraj.webp",
    sector: "Industrial Safety",
    deliverable: "Industrial fire protection platform & product catalog",
  },
  {
    name: "Mulveer Jewellers",
    brandId: "mulveer",
    logo: "/clients/mulveer.webp",
    sector: "Jewellery Retail",
    credit: "Via Maninfini",
    deliverable: "Custom jewellery storefront & digital catalog",
    url: "https://mulveerjewellers.com",
  },
  {
    name: "The Wall Records",
    brandId: "2thewall",
    logo: "/clients/2thewall.svg",
    sector: "Music & Events",
    credit: "Via Adelev8",
    deliverable: "Brand web presence & integrated payment service",
    url: "https://2thewall.in",
  },
];

export const PRESENTATION_VIDEOS: PresentationItem[] = [
  {
    id: "jito-78-leaders",
    title: "Keynote to 78 Industry Leaders",
    event: "JITO Executive Forum",
    duration: "0:49",
    summary:
      "Keynote presentation on practical AI systems and automation architecture delivered to 78 leaders across manufacturing, retail, and services.",
    videoSrc: "/videos/jito-78-leaders.mp4",
    poster: "/posters/pres-78-leaders.webp",
  },
  {
    id: "jito-womens-ai",
    title: "AI Keynote Speech",
    event: "JITO Women's Wing, Bengaluru",
    duration: "1:18",
    summary:
      "Keynote on everyday AI workflows and workflow automation for business operators.",
    videoSrc: "/videos/jito-womens-ai.mp4",
    poster: "/posters/pres-jito-womens.webp",
  },
  {
    id: "health-tradition",
    title: "Food as Faith: Health & Tradition",
    event: "JITO Session",
    duration: "0:23",
    summary:
      "Presentation examining traditional nutrition habits alongside modern health research.",
    videoSrc: "/videos/health-tradition.mp4",
    poster: "/posters/pres-health-tradition.webp",
  },
  {
    id: "biohacking-478",
    title: "4-7-8 Breath & Sleep Biohacking",
    event: "Personal Talk",
    duration: "1:06",
    summary:
      "Short talk on parasympathetic breathing pacing and evening recovery routines.",
    videoSrc: "/videos/biohacking-478.mp4",
    poster: "/posters/pres-biohacking-478.webp",
    posterPosition: "object-center",
  },
];

export const PRESS_FEATURES: PressItem[] = [
  {
    id: "patrika-news",
    source: "Rajasthan Patrika",
    date: "June 2026",
    title: "Keynote Speaker at JITO Women's AI Event",
    summary:
      "Covered in Rajasthan Patrika for leading the Artificial Intelligence keynote session on practical AI workflows in Bengaluru.",
    image: "/press/patrika-news.webp",
  },
  {
    id: "maru-rajasthan-news",
    source: "Maru Rajasthan",
    date: "June 2026",
    title: "AI & Innovation Discourse at JITO",
    summary:
      "Newspaper feature reporting the Bengaluru JITO session on generative AI productivity and workflow automation.",
    image: "/press/maru-rajasthan-news.webp",
  },
  {
    id: "credence-wire-leaders",
    source: "Credence Wire",
    brandId: "credence-wire",
    date: "2026",
    title: "India Artificial Intelligence Leaders 2026",
    summary:
      "Editorial profile highlighting full-stack AI systems, quantitative infrastructure, and open-source developer tools.",
    image: "/press/credence-wire-logo.webp",
    articleUrl: "https://credencewire.com/article/india-artificial-intelligence-leaders-2026",
  },
];

export const CREDENTIALS_LIST: CredentialItem[] = [
  {
    id: "microsoft-applied-skills-postgresql-ai",
    brandId: "microsoft",
    name: "Microsoft Applied Skills: Build AI-powered solutions by using Microsoft Azure Database for PostgreSQL",
    issuer: "Microsoft",
    date: "Jan 1, 2027",
    code: "ID 923BB3A9341C4C01 · Lab 100%",
    image: "/certs/microsoft-applied-skills-postgresql-ai.webp",
    thumb: "/certs/thumbs/microsoft-applied-skills-postgresql-ai.webp",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/princejain-8945/credentials/applied-skill/build-ai-powered-solutions-by-using-microsoft-azure-database-for-postgresql",
    verifyLabel: "Verify on Microsoft Learn",
  },
  {
    id: "microsoft-applied-skills-agent-tools",
    brandId: "microsoft",
    name: "Microsoft Applied Skills: Develop an agent with integrated tools",
    issuer: "Microsoft",
    date: "Jan 1, 2027",
    code: "ID 89AF17BE0145F162 · Lab 81%",
    image: "/certs/microsoft-applied-skills-agent-integrated-tools.webp",
    thumb: "/certs/thumbs/microsoft-applied-skills-agent-integrated-tools.webp",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/princejain-8945/credentials/applied-skill/develop-an-agent-with-integrated-tools",
    verifyLabel: "Verify on Microsoft Learn",
  },
  {
    id: "mercor-safe-aligned-ai",
    brandId: "mercor",
    name: "Shaping Safe and Aligned AI",
    issuer: "Mercor",
    date: "Jan 1, 2027",
    code: "MRC-2027-RUN486BH",
    verifyUrl: "https://work.mercor.com/learn/verify/MRC-2027-RUN486BH",
    verifyLabel: "Verify on Mercor",
  },
  {
    id: "mercor-human-expertise",
    brandId: "mercor",
    name: "Building Better AI with Human Expertise",
    issuer: "Mercor",
    date: "Dec 22, 2026",
    code: "MRC-2026-CYKLUD7L",
    image: "/certs/mercor-human-expertise.webp",
    thumb: "/certs/thumbs/mercor-human-expertise.webp",
    verifyUrl: "https://work.mercor.com/learn/verify/MRC-2026-CYKLUD7L",
    verifyLabel: "Verify on Mercor",
  },
  {
    id: "mercor-model-mechanics",
    brandId: "mercor",
    name: "Mastering Model Mechanics",
    issuer: "Mercor",
    date: "Nov 5, 2026",
    code: "MRC-2026-NPWMX9P2",
    image: "/certs/mercor-model-mechanics.webp",
    thumb: "/certs/thumbs/mercor-model-mechanics.webp",
    verifyUrl: "https://work.mercor.com/learn/verify/MRC-2026-NPWMX9P2",
    verifyLabel: "Verify on Mercor",
  },
  {
    id: "mercor-agents",
    brandId: "mercor",
    name: "Introduction to Agents",
    issuer: "Mercor",
    date: "Nov 5, 2026",
    code: "MRC-2026-ALGTGRXR",
    image: "/certs/mercor-agents.webp",
    thumb: "/certs/thumbs/mercor-agents.webp",
    verifyUrl: "https://work.mercor.com/learn/verify/MRC-2026-ALGTGRXR",
    verifyLabel: "Verify on Mercor",
  },
  {
    id: "google-ads-search",
    brandId: "googleads",
    name: "Google Ads Search Certification (2026)",
    issuer: "Google Digital Academy (Skillshop)",
    date: "Dec 22, 2026 · Valid to Dec 2027",
    code: "ID 204989454",
    image: "/certs/google-ads-search.webp",
    thumb: "/certs/thumbs/google-ads-search.webp",
    verifyUrl: "https://skillshop.credential.net/b6b481fd-bf33-4d62-b6c8-7aa0bb2623e0",
    verifyLabel: "Verify on Skillshop",
  },
  {
    id: "google-ai-shopping-ads",
    brandId: "googleads",
    name: "AI-Powered Shopping ads Certification",
    issuer: "Google Digital Academy (Skillshop)",
    date: "Dec 22, 2026 · Valid to Dec 2027",
    code: "ID 204978416",
    image: "/certs/google-ai-shopping-ads.webp",
    thumb: "/certs/thumbs/google-ai-shopping-ads.webp",
    verifyUrl: "https://skillshop.credential.net/e4ab8cac-267b-43cc-9427-6977f8a99535",
    verifyLabel: "Verify on Skillshop",
  },
  {
    id: "google-analytics",
    brandId: "googleanalytics",
    name: "Google Analytics Certification (2026)",
    issuer: "Google Digital Academy (Skillshop)",
    date: "Dec 31, 2026 · Valid to Dec 2027",
    code: "ID 205665268",
    image: "/certs/google-analytics-certification.webp",
    thumb: "/certs/thumbs/google-analytics-certification.webp",
    verifyUrl: "https://skillshop.credential.net/a49973eb-03ed-4e19-b141-c5468199536d",
    verifyLabel: "Verify on Skillshop",
  },
  {
    id: "huggingface-agents-course",
    brandId: "huggingface",
    name: "Certificate of Excellence (Hugging Face Agents Course)",
    issuer: "Hugging Face",
    date: "Dec 22, 2026",
    code: "ID princejain756 · GAIA 12/20",
    image: "/certs/huggingface-agents-course.webp",
    thumb: "/certs/thumbs/huggingface-agents-course.webp",
    verifyUrl:
      "https://huggingface.co/datasets/agents-course/final-certificates/resolve/main/certificates/princejain756/2026-12-22.png",
    verifyLabel: "Verify on Hugging Face",
  },
  {
    id: "huggingface-mcp-unit1",
    brandId: "huggingface",
    name: "The MCP Course, Unit 1: Fundamentals of MCP",
    issuer: "Hugging Face",
    date: "Jan 1, 2027",
    code: "ID princejain756 · Quiz 100%",
    image: "/certs/huggingface-mcp-unit1.webp",
    thumb: "/certs/thumbs/huggingface-mcp-unit1.webp",
    verifyUrl:
      "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/princejain756/2027-01-01.png",
    verifyLabel: "Verify on Hugging Face",
  },
  {
    id: "harvard-cs50-ai",
    brandId: "harvard-cs50",
    name: "CS50's Introduction to Artificial Intelligence with Python (CS50AI)",
    issuer: "HarvardX / CS50",
    date: "Jan 1, 2027",
    code: "ID a8a6fc3a-f961-485a-a948-468fcc3e1d55 · 12/12 Projects",
    image: "/certs/cs50-ai.webp",
    thumb: "/certs/thumbs/cs50-ai.webp",
    verifyUrl: "https://cs50.harvard.edu/certificates/a8a6fc3a-f961-485a-a948-468fcc3e1d55",
    verifyLabel: "Verify on CS50",
  },
  {
    id: "micro1-ai-ops",
    brandId: "micro1",
    name: "AI & Technology Operations",
    issuer: "micro1",
    date: "May 19, 2026",
    code: "micro1 AI Interview",
    image: "/certs/micro1-ai-ops.webp",
    thumb: "/certs/thumbs/micro1-ai-ops.webp",
    verifyUrl: "https://talent.micro1.ai",
    verifyLabel: "micro1 talent portal",
  },
  {
    id: "ait-thailand",
    brandId: "ait",
    name: "Education Innovation Camp: New Technologies",
    issuer: "Asian Institute of Technology (AIT), Thailand",
    date: "Feb to Mar 2023",
    code: "AIT Bangkok Exchange",
    image: "/certs/ait-thailand.webp",
    thumb: "/certs/thumbs/ait-thailand.webp",
  },
];

export const LINKEDIN_POSTS: LinkedInPostItem[] = [
  {
    urn: "urn:li:activity:7534976662514360320",
    title: "OpenAI's revenue miss is now Oracle's credit problem",
    dateLabel: "2026-12-05",
    excerpt:
      "OpenAI ended November at roughly $50B annualized revenue while Oracle's 10-Q shows $664B in remaining performance obligations and $288B in 15 to 19 year data center leases. Revenue estimates move in weeks; leases do not.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7534976662514360320/",
  },
  {
    urn: "urn:li:activity:7534841341500010496",
    title: "External storage changes memory allocation without breaking your brain",
    dateLabel: "2026-12-05",
    excerpt:
      "When Sparrow, Liu, and Wegner tested recall in Science across 60 participants, subjects expecting a file to persist recalled 22% vs 31% when erased. Understanding transactive memory clarifies how humans and agents index facts.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7534841341500010496/",
  },
];

export const KDP_BOOKS: BookItem[] = [
  {
    title: "Everything Is Code",
    subtitle: "The Code We Are Made Of, the Code We Are In, and the Coder",
    cover: "/books/everything-is-code.webp",
    kindleUrl: "https://www.amazon.com/dp/B0HNHL51YB",
    paperbackUrl: "https://www.amazon.com/dp/B0HNHFVT81",
  },
  {
    title: "Alien Intelligence",
    subtitle: "Are We Creating the Ancestors We Killed?",
    cover: "/books/alien-intelligence.webp",
    kindleUrl: "https://www.amazon.com/dp/B0GXKKFTLB",
    paperbackUrl: "https://www.amazon.com/dp/B0HNHGJJ56",
  },
  {
    title: "The Busy Vegan's 20-Minute Cookbook",
    subtitle: "100 Quick Plant-Based Recipes for Everyday Meals",
    cover: "/books/busy-vegan.webp",
    kindleUrl: "https://www.amazon.com/dp/B0HMYVWMDB",
    paperbackUrl: "https://www.amazon.com/dp/B0HN2LSW5M",
  },
  {
    title: "Your Evening, Offline",
    subtitle: "30 Low-Cost Ways to Put Down Your Phone",
    cover: "/books/evening-offline.webp",
    kindleUrl: "https://www.amazon.com/dp/B0HMYNPNW5",
    paperbackUrl: "https://www.amazon.com/dp/B0HMZ9CN4K",
  },
  {
    title: "The Second Wake",
    subtitle: "What Happens to a Mind When It Dies",
    cover: "/books/the-second-wake.webp",
    kindleUrl: "https://www.amazon.com/dp/B0HQVQT3J5",
    paperbackUrl: "https://www.amazon.com/dp/B0HQVVNTTZ",
  },
  {
    title: "Gods in the Cave",
    subtitle: "Why We Are in a Simulation Controlled Inside It",
    cover: "/books/gods-in-the-cave.webp",
    kindleUrl: "https://www.amazon.com/dp/B0HQVJ35W6",
    paperbackUrl: "https://www.amazon.com/dp/B0HQVTZQP9",
  },
  {
    title: "The Last Tower",
    subtitle: "Artificial Intelligence, Time Travel, and Playing God",
    cover: "/books/the-last-tower.webp",
    kindleUrl: "https://www.amazon.com/dp/B0HPY7NCYY",
    paperbackUrl: "https://www.amazon.com/dp/B0HPYX9NX3",
  },
];

export const PLATFORM_LINKS: PlatformLinkItem[] = [
  {
    id: "github",
    brandId: "github",
    name: "GitHub",
    handle: "@princejain756",
    stat: `${PORTFOLIO_METRICS.githubContributions12m.toLocaleString("en-US")} contributions (12m) · ${PORTFOLIO_METRICS.mergedPrs} merged PRs · ${PORTFOLIO_METRICS.publicRepos} repos`,
    url: "https://github.com/princejain756",
    category: "Engineering",
  },
  {
    id: "linkedin",
    brandId: "linkedin",
    name: "LinkedIn",
    handle: "in/princejainai",
    stat: "657 followers · 500+ connections",
    url: "https://www.linkedin.com/in/princejainai/",
    category: "Social",
  },
  {
    id: "mercor",
    brandId: "mercor",
    name: "Mercor",
    handle: "AI Eval Certified",
    stat: "4 Mercor AI Eval Certs · Contract Reviewer & Writer",
    url: "https://work.mercor.com/learn/verify/MRC-2027-RUN486BH",
    category: "Credentials",
  },
  {
    id: "google-ads",
    brandId: "googleads",
    name: "Google Skillshop",
    handle: "Search & AI Shopping Ads",
    stat: "IDs 204989454 & 204978416 · Certified Dec 2026",
    url: "https://skillshop.credential.net/b6b481fd-bf33-4d62-b6c8-7aa0bb2623e0",
    category: "Credentials",
  },
  {
    id: "micro1",
    brandId: "micro1",
    name: "micro1",
    handle: "AI & Tech Ops",
    stat: "AI & Technology Operations · Talent Portal",
    url: "https://talent.micro1.ai",
    category: "Credentials",
  },
  {
    id: "youtube",
    brandId: "youtube",
    name: "YouTube",
    handle: "@princejainai",
    stat: `${PORTFOLIO_METRICS.youtubeSubscribers} subscribers · ${PORTFOLIO_METRICS.youtubeVideos} videos · ${PORTFOLIO_METRICS.youtubeViews.toLocaleString("en-US")} views`,
    url: "https://www.youtube.com/@princejainai",
    category: "Social",
  },
  {
    id: "instagram",
    brandId: "instagram",
    name: "Instagram",
    handle: "@princej.sh",
    stat: "13.5K followers · Engineering & Adelev8 updates",
    url: "https://www.instagram.com/princej.sh/",
    category: "Social",
  },
  {
    id: "npm",
    brandId: "npm",
    name: "npm Registry",
    handle: "~princejain756",
    stat: `${PORTFOLIO_METRICS.npmPackagesCount} published CLIs · ${PORTFOLIO_METRICS.npmDownloads30d.toLocaleString("en-US")} downloads (30d)`,
    url: "https://www.npmjs.com/~princejain756",
    category: "Engineering",
  },
  {
    id: "agensi",
    brandId: "agensi",
    name: "Agensi Storefront",
    handle: "creators/prince-jain",
    stat: `${PORTFOLIO_METRICS.agensiPackagesCount} agent skill packages`,
    url: "https://www.agensi.io/creators/prince-jain",
    category: "Engineering",
  },
  {
    id: "appstore",
    brandId: "apple",
    name: "Apple App Store",
    handle: "Prince Jain Developer",
    stat: `${PORTFOLIO_METRICS.appStorePublicCount} public iOS & macOS releases`,
    url: "https://apps.apple.com/us/developer/prince-jain/id1882069954",
    category: "Engineering",
  },
  {
    id: "upwork",
    brandId: "upwork",
    name: "Upwork",
    handle: "Freelancer Profile",
    stat: "Verified engineer profile & 3 approved catalogs",
    url: "https://www.upwork.com/freelancers/~017dfa63d58447d397",
    category: "Credentials",
  },
  {
    id: "x",
    brandId: "x",
    name: "X (Twitter)",
    handle: "@princejainai",
    stat: "Build logs, AI systems notes & releases",
    url: "https://x.com/princejainai",
    category: "Social",
  },
  {
    id: "medium",
    brandId: "medium",
    name: "Medium",
    handle: "@prince.sh",
    stat: "108 published technical & analytical stories",
    url: "https://medium.com/@prince.sh",
    category: "Publishing",
  },
  {
    id: "devto",
    brandId: "devto",
    name: "Dev.to",
    handle: "princejain756",
    stat: `${PORTFOLIO_METRICS.devtoArticlesCount} articles published`,
    url: "https://dev.to/princejain756",
    category: "Publishing",
  },
  {
    id: "elevenlabs",
    brandId: "elevenlabs",
    name: "ElevenLabs Voice Library",
    handle: "2 Licensed Voices",
    stat: "Commercial voice clones on ElevenLabs Marketplace",
    url: "https://elevenlabs.io/app/voice-library?voiceId=nlfCCF4tMv8BmJx9arPO",
    category: "Publishing",
  },
  {
    id: "interactive-os",
    brandId: "adelev8",
    name: "Interactive OS Portfolio",
    handle: "w.prince.sh",
    stat: "Archival interactive OS experience",
    url: "https://w.prince.sh",
    category: "Engineering",
  },
];

export const FEATURED_PRS: UpstreamPR[] = [
  {
    repo: "BerriAI/litellm",
    brandId: "litellm",
    number: 50657,
    title: "fix(aiohttp): reset the upstream connection when a stream closes early, so aborted Bedrock Invoke streams stop",
    stars: "64.5k",
    mergedUtc: "2026-11-14",
    causeAndFix:
      "Passed the HTTP response handle through the Bedrock Invoke iterator so early stream closure closes the byte source and resets the aiohttp connection.",
    url: "https://github.com/BerriAI/litellm/pull/50657",
  },
  {
    repo: "Arize-ai/phoenix",
    brandId: "arize",
    number: 17746,
    title: "fix(trace): order SpanQuery projections newest-first before applying limit",
    stars: "12.5k",
    mergedUtc: "2026-12-03",
    causeAndFix:
      "Sorted projected span queries by descending start time and span ID before applying row limits, using element position to break ties on exploded rows.",
    url: "https://github.com/Arize-ai/phoenix/pull/17746",
  },
  {
    repo: "apache/datafusion",
    brandId: "apache",
    number: 26551,
    title: "fix(optimizer): preserve correlated columns when removing filter above SubqueryAlias",
    stars: "9.8k",
    mergedUtc: "2026-10-24",
    causeAndFix:
      "Extended existing correlated column sets instead of overwriting them when eliminating a filter node above an aliased derived table.",
    url: "https://github.com/apache/datafusion/pull/26551",
  },
];

export const ALL_VERIFIED_PRS: UpstreamPR[] = [
  ...FEATURED_PRS,
  {
    repo: "Arize-ai/phoenix",
    brandId: "arize",
    number: 18241,
    title: "fix(ui): preserve output config description when saving evaluators",
    stars: "12.5k",
    mergedUtc: "2026-12-03",
    causeAndFix:
      "Retained existing output config descriptions across evaluator save payloads so edits no longer clear evaluator metadata.",
    url: "https://github.com/Arize-ai/phoenix/pull/18241",
  },
  {
    repo: "Arize-ai/phoenix",
    brandId: "arize",
    number: 18275,
    title: "fix(server): batch eval trace deletion and log cleanup failures",
    stars: "12.5k",
    mergedUtc: "2026-12-02",
    causeAndFix:
      "Batched evaluation trace deletions cleanly and added explicit logging on cleanup failures.",
    url: "https://github.com/Arize-ai/phoenix/pull/18275",
  },
  {
    repo: "Arize-ai/phoenix",
    brandId: "arize",
    number: 18220,
    title: "fix(datasets): stop running experiments when deleting a dataset",
    stars: "12.5k",
    mergedUtc: "2026-12-01",
    causeAndFix:
      "Stopped active experiments before cascade deletion in the shared dataset cleanup path and caught runs started concurrently during removal.",
    url: "https://github.com/Arize-ai/phoenix/pull/18220",
  },
  {
    repo: "petgraph/petgraph",
    brandId: "rust",
    number: 1066,
    title: "feat(visit): expose is_reversed and unreversed accessors on MaybeReversedEdgeReference",
    stars: "4.1k",
    mergedUtc: "2026-11-29",
    causeAndFix:
      "Exposed edge orientation and original-reference accessors on the undirected graph adapter wrapper.",
    url: "https://github.com/petgraph/petgraph/pull/1066",
  },
  {
    repo: "tokio-rs/bytes",
    brandId: "tokio",
    number: 862,
    title: "Assert nbytes <= 8 in sign_extend",
    stars: "2.4k",
    mergedUtc: "2026-11-09",
    causeAndFix:
      "Added a debug assertion guarding the 8-byte ceiling so sign-extension shifts never silently underflow on invalid widths.",
    url: "https://github.com/tokio-rs/bytes/pull/862",
  },
  {
    repo: "seanmonstar/reqwest",
    brandId: "rust",
    number: 3118,
    title: "fix(body): start read_timeout timer when polling next frame",
    stars: "12.1k",
    mergedUtc: "2026-11-09",
    causeAndFix:
      "Moved the per-frame read timeout start to the first poll of the next frame instead of immediately after the previous frame completed.",
    url: "https://github.com/seanmonstar/reqwest/pull/3118",
  },
  {
    repo: "servo/rust-url",
    brandId: "rust",
    number: 1161,
    title: "Reject backslashes in port state for non-special URLs",
    stars: "1.6k",
    mergedUtc: "2026-11-19",
    causeAndFix:
      "Restricted backslash port termination strictly to special URL schemes so non-special URL parsing matches specification behavior.",
    url: "https://github.com/servo/rust-url/pull/1161",
  },
  {
    repo: "lancedb/lancedb",
    brandId: "lancedb",
    number: 4584,
    title: "fix(nodejs): reject listNamespaces limit above i32::MAX instead of wrapping",
    stars: "12.0k",
    mergedUtc: "2026-10-22",
    causeAndFix:
      "Replaced an unchecked unsigned-to-signed cast with checked conversion so oversized Node.js pagination limits fail cleanly.",
    url: "https://github.com/lancedb/lancedb/pull/4584",
  },
  {
    repo: "oxc-project/oxc",
    brandId: "rust",
    number: 28008,
    title: "fix(linter/eslint/prefer-const): skip fixers if any declarator is reassigned",
    stars: "23.8k",
    mergedUtc: "2026-10-21",
    causeAndFix:
      "Checked every declarator in a multi-binding statement before offering the prefer-const autofix rather than reading only the final binding.",
    url: "https://github.com/oxc-project/oxc/pull/28008",
  },
  {
    repo: "apache/arrow-rs",
    brandId: "apache",
    number: 11845,
    title: "arrow-select: error on empty input and keep row count for column-less batches in interleave_record_batch",
    stars: "3.7k",
    mergedUtc: "2026-10-26",
    causeAndFix:
      "Rejected empty batch slices upfront and preserved explicit selection row counts when interleaving zero-column record batches.",
    url: "https://github.com/apache/arrow-rs/pull/11845",
  },
  {
    repo: "agno-agi/agno",
    brandId: "agno",
    number: 11526,
    title: "fix: preserve all tool calls in streamed chunks in hf",
    stars: "43.4k",
    mergedUtc: "2026-11-09",
    causeAndFix:
      "Retained every tool-call delta emitted within streamed Hugging Face response chunks instead of overwriting earlier calls.",
    url: "https://github.com/agno-agi/agno/pull/11526",
  },
  {
    repo: "sqlalchemy/sqlalchemy",
    brandId: "sqlalchemy",
    number: 13710,
    title: "Fix Any overloads for inspect() raiseerr handling (merged via Gerrit 7122)",
    stars: "12.3k",
    mergedUtc: "Gerrit 7122",
    causeAndFix:
      "Prioritized the literal-true overload so default inspect() calls no longer look nullable to static type checkers.",
    url: "https://github.com/sqlalchemy/sqlalchemy/pull/13710",
  },
];

// NPM_PACKAGES and APP_STORE_APPS are declared above PORTFOLIO_METRICS.

export const VIDEO_DEMOS: VideoDemo[] = [
  {
    id: "asszjyEA454",
    title: "PayProof AI: 2nd Place Runner-Up (4.20/5) at Infriqa DBO Challenge Edition 1",
    subtitle: "2nd Place of 900+ Participants · PostgreSQL 16, Prompt-Injection Guards, Infriqa Cloud",
    summary:
      "Solo entry separating AI invoice extraction from deterministic PostgreSQL 16 verification across 7 financial and bank-registry checks so spoofed bank accounts or overbilling authorize zero payout while cutting prompt tokens by 96.5%.",
    poster: "/posters/asszjyEA454.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=asszjyEA454",
    liveUrl: "https://infriqa.ai/hackathon",
    liveLabel: "Official Infriqa Leaderboard",
  },
  {
    id: "Goedkk9zhSo",
    title: "REACHLINE: Configure 2026 Pitch Demo (Top 10 Showcase)",
    subtitle: "Top 10 Official Showcase (condense-io/reachline) · Kafka, Condense, Bosch MPS · 4:05",
    summary:
      "Walks through 214,976 Kafka messages, 11 ms p50 pipeline latency, CAN window checks, and zero-duplicate Kubernetes pod restart recovery.",
    poster: "/posters/Goedkk9zhSo.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=Goedkk9zhSo",
    liveUrl: "https://reachline.prince.sh",
    liveLabel: "Launch REACHLINE",
  },
  {
    id: "2YUwGOpZJxM",
    title: "AEGIS-CBF: Kernel-Enforced Surgical Safety on QNX 8.0",
    subtitle: "QNX 8.0, C, Control Barrier Functions · 2:39",
    summary:
      "Demonstrates a research safety monitor enforcing a 25.00 mm/s speed cap, 2.65 mm boundary, and 100 ms hardware watchdog.",
    poster: "/posters/2YUwGOpZJxM.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=2YUwGOpZJxM",
    liveUrl: "https://aegis-codelab.prince.sh",
    liveLabel: "Open Codelab",
  },
  {
    id: "Y9OdrxT6xio",
    title: "DockPilot: How a 409 Lock Stopped Voice AI from Writing Bad ERP Stock",
    subtitle: "Vertex AI Gemini Live, ADK, ERPNext · 1:48",
    summary:
      "Shows barge-in Hinglish voice receiving paired with Model Armor guardrails and idempotent 409 conflict locks against ERPNext v16.",
    poster: "/posters/Y9OdrxT6xio.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=Y9OdrxT6xio",
    liveUrl: "https://dockpilot.adelev8.com",
    liveLabel: "Open DockPilot",
  },
  {
    id: "BkMcnp7thDA",
    title: "VeilBrief: Hybrid On-Device AI Contract Redliner",
    subtitle: "Firebase AI Logic + Chrome Built-in AI · 1:54",
    summary:
      "Client-side legal privacy redaction keeping sensitive contract clauses inside Chrome built-in Gemini Nano with diff verification.",
    poster: "/posters/BkMcnp7thDA.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=BkMcnp7thDA",
  },
  {
    id: "EmCrSPznn9I",
    title: "ClauseLock: Zero-Egress SaaS Renewal & Uplift Guard in Jira",
    subtitle: "Atlassian Forge · Codegeist 2026 · 2:26",
    summary:
      "Detects auto-renewal notice deadlines and uncapped SaaS price uplift clauses inside Jira and Confluence without external data egress.",
    poster: "/posters/EmCrSPznn9I.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=EmCrSPznn9I",
  },
  {
    id: "-ed2PWCrPT0",
    title: "RecallDrill: 0.28ms Pharma Lot Traceability & GMP Mass Balance",
    subtitle: "Atlassian Forge · 40 Lots / 110+ Batches · 2:18",
    summary:
      "Sub-millisecond upstream/downstream pharmaceutical recall tracing across raw lots and finished batches inside Jira.",
    poster: "/posters/-ed2PWCrPT0.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=-ed2PWCrPT0",
  },
];

export const EXTRA_YOUTUBE_LINKS = [
  {
    title: "Postmortem Forge CLI walkthrough",
    detail: "Source-linked UTC timelines, TTD/TTM/TTCD metrics, 33 passing tests",
    url: "https://youtu.be/_mTNdbG0Tpw",
  },
  {
    title: "How I Ship Production AI & Full-Stack Systems",
    detail: "Engineering summary covering Venue OS, upstream OSS, and npm CLIs",
    url: "https://www.youtube.com/watch?v=ZwWjLY7CZv4",
  },
  {
    title: "Adelev8 Systems Showcase Trailer",
    detail: "0:52 overview of production client deployments",
    url: "https://www.youtube.com/watch?v=FY5LM3oQYOY",
  },
];

export const PRIMARY_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer",
    organization: "Adelev8",
    brandId: "adelev8",
    period: "Jul 2025 to Present",
    location: "Bengaluru, India",
    summary:
      "Architected Adelev8 Venue OS (direct ticketing, touch kiosks, cashier POS, ESC/POS printing, and <180 ms QR anti-passback turnstiles at Bigg Bounce), building the Dwar Bangalore Palace booking and operations platform (Next.js 16), shipping 20+ client websites, running Meta CAPI attribution (10.08x-10.97x Purchase ROAS) and 27-property Search Console SEO, and operating a five-node Linux server fleet.",
  },
  {
    role: "Quantitative Software Engineer",
    organization: "Quantiti",
    brandId: "quantiti",
    period: "May 2024 to Present",
    summary:
      "Built live brokerage order-routing software to Zerodha Kite across MCX, equity, and F&O sleeves with automated kill-switches, reconciliation, per-fill slippage tracking, self-hosted FinBERT ONNX sentiment, and ephemeral GPU Optuna research on Kaggle and Vast.ai.",
  },
  {
    role: "Growth Systems Engineer (Consulting)",
    organization: "Saroj Jain",
    brandId: "sarojjain",
    period: "Jun 2025 to Present",
    summary:
      "Built the D2C commerce stack, shipped the Saroj Jain iOS app on the Apple App Store, grew Search Console impressions to 201k, and deployed an eight-service self-hosted CRM plus internal diffusion try-on tooling.",
  },
  {
    role: "Software Engineer & Platform Consultant",
    organization: "Maninfini Automation",
    brandId: "maninfini",
    period: "Jul 2025 to Present",
    summary:
      "Delivered Tesseract OCR document pipelines, voice-to-text training tools, and B2B automation workflows for pharma, jewelry, and textile clients; led practical AI sessions for enterprise groups.",
  },
];

export const ADDITIONAL_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Technology Co-Promoter",
    organization: "Toy Tree Retail Pvt Ltd (My Toy Tree)",
    brandId: "mytoytree",
    period: "Dec 2026 to Present",
    summary:
      "Leading technology, ERPNext v16 stack operations (MariaDB, POS, invoicing, Stalwart mail), and Lekha multi-warehouse sync (<500 ms across 9 warehouses and 1,001 SKUs).",
  },
  {
    role: "Software & AI Quality Reviewer [Contract] & Writer [Contract]",
    organization: "Mercor",
    brandId: "mercor",
    period: "Oct 2026 to Present",
    summary:
      "Authored multi-step software engineering and quantitative tasks for AI training, then moved into reviewing deliverables for technical depth and reproducibility.",
  },
  {
    role: "Technical Creator & Host",
    organization: "YouTube (@princejainai)",
    brandId: "youtube",
    period: "Mar 2026 to Present",
    summary:
      `Published ${PORTFOLIO_METRICS.youtubeVideos} technical walkthroughs (${PORTFOLIO_METRICS.youtubeSubscribers} subscribers, ${PORTFOLIO_METRICS.youtubeViews.toLocaleString("en-US")} views) covering distributed systems, QNX safety monitors, Kafka telemetry, and agent reliability.`,
  },
  {
    role: "AI & Operations Manager",
    organization: "Meghdoot Textiles",
    brandId: "meghdoot",
    period: "Jul 2025 to Dec 2025",
    summary:
      "Built custom CRM, ERP, and HRMS pipelines, mentored an HR lead, and automated retailer WhatsApp workflows.",
  },
  {
    role: "Data Scientist / ML Engineer (Intern)",
    organization: "Wipro",
    brandId: "wipro",
    period: "Dec 2023 to Jan 2024",
    summary: "Trained regression and classification models; named Top Performer in the final month.",
  },
  {
    role: "Consultant (Intern)",
    organization: "Scaler",
    brandId: "scaler",
    period: "Aug 2023 to Sep 2023",
    summary: "Advised software engineering candidates on career transitions (#2 Best Performer in CSAT).",
  },
  {
    role: "Operations & Data Analyst",
    organization: "HDKK",
    brandId: "python",
    period: "Aug 2018 to Jan 2023",
    summary: "Built distribution forecasting models (87% accuracy) and MongoDB storage pipelines.",
  },
];

// APP_STORE_APPS is declared above PORTFOLIO_METRICS.

export const CLIENT_PLATFORMS = [
  { name: "Bigg Bounce (Event Archive)", url: "https://biggbounce.com" },
  { name: "Saroj Jain", url: "https://sarojjain.com" },
  { name: "Fastrack Karting", url: "https://fastrackkarting.com" },
  { name: "Livetree", url: "https://livetree.in" },
  { name: "My Toy Tree", url: "https://mytoytree.com" },
  { name: "SP Life Sciences", url: "https://splifesciences.com" },
  { name: "Meghdoot Textiles", url: "https://meghdoottextiles.com" },
  { name: "Trusser", url: "https://trusser.in" },
  { name: "Mulveer Jewellers", url: "https://mulveerjewellers.com" },
  { name: "The Wall Records", url: "https://2thewall.in" },
  { name: "BMW KUN Exclusive Bengaluru", url: "https://bmw-kunexclusive-bengaluru.in" },
  { name: "Credence Wire", url: "https://credencewire.com" },
];

export const CERTIFICATIONS = [
  {
    name: "Building Better AI with Human Expertise",
    issuer: "Mercor (Dec 2026)",
    code: "MRC-2026-CYKLUD7L",
    url: "https://work.mercor.com/learn/verify/MRC-2026-CYKLUD7L",
  },
  {
    name: "Mastering Model Mechanics",
    issuer: "Mercor (Nov 2026)",
    code: "MRC-2026-NPWMX9P2",
    url: "https://work.mercor.com/learn/verify/MRC-2026-NPWMX9P2",
  },
  {
    name: "Introduction to Agents",
    issuer: "Mercor (Nov 2026)",
    code: "MRC-2026-ALGTGRXR",
    url: "https://work.mercor.com/learn/verify/MRC-2026-ALGTGRXR",
  },
  {
    name: "Google Ads Search Certification (2026)",
    issuer: "Google Digital Academy (Skillshop)",
    code: "ID 204989454",
    url: "https://skillshop.credential.net/b6b481fd-bf33-4d62-b6c8-7aa0bb2623e0",
  },
  {
    name: "AI-Powered Shopping ads Certification",
    issuer: "Google Digital Academy (Skillshop)",
    code: "ID 204978416",
    url: "https://skillshop.credential.net/e4ab8cac-267b-43cc-9427-6977f8a99535",
  },
  {
    name: "AI & Technology Operations",
    issuer: "micro1",
    code: "May 19, 2026",
    url: "https://talent.micro1.ai",
  },
  {
    name: "Data Science & ML Certification",
    issuer: "Wipro (DICE ID)",
    code: "Internship",
    url: "",
  },
  {
    name: "Education Innovation Camp: New Technologies",
    issuer: "Asian Institute of Technology (AIT), Thailand",
    code: "Feb to Mar 2023",
    url: "",
  },
  {
    name: "Hyperlocal E-commerce Platform (Paper)",
    issuer: "IRJMETS (May 2023)",
    code: "DOI: 10.56726/IRJMETS39834",
    url: "https://www.doi.org/10.56726/IRJMETS39834",
  },
];
