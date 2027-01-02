export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ProofRow {
  id: string;
  metric: string;
  measured: string;
  boundary: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface CredentialSummary {
  name: string;
  issuer: string;
  code: string;
  date: string;
  verifyUrl?: string;
}

export interface SolutionSpec {
  slug: string;
  code: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  description: string;
  primaryKeyword: string;
  category: string;
  tldr: string;
  deliverables: string[];
  architectureSummary: string;
  tradeoffs: string[];
  proofRows: ProofRow[];
  faqs: FaqEntry[];
  relatedWorkHref: "/work/payproof-ai" | "/work/venue-os" | "/work/reachline" | "/work/open-source";
  relatedWorkLabel: string;
  relatedInsightSlugs: string[];
}

export interface OfficialPhoto {
  id: string;
  title: string;
  webpUrl: string;
  jpgUrl: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  date: string;
}

export const ENTITY_IDENTITY = {
  name: "Prince Jain",
  alternateName: ["princejain756", "princejainai", "princej.sh"] as string[],
  jobTitle: "Full-Stack & AI Systems Engineer",
  organizationName: "Adelev8",
  organizationUrl: "https://adelev8.com/",
  city: "Bengaluru",
  region: "Karnataka",
  country: "India",
  email: "mail@prince.sh",
  phone: "+91 80056 34678",
  canonicalOrigin: "https://www.prince.sh",
  portraitUrl: "https://www.prince.sh/media/prince-jain-full-stack-ai-engineer-bengaluru.webp",
  portraitJpgUrl: "https://www.prince.sh/media/prince-jain-full-stack-ai-engineer-bengaluru.jpg",
  alumniOf: "Jain (Deemed-to-be University)",
  knowsLanguage: ["English", "Hindi"] as string[],
  canonicalBio:
    "Prince Jain (also known online as princejain756, princejainai, and princej.sh) is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. His production work spans 20+ client websites and D2C e-commerce storefronts, 7 public Apple App Store apps, Google Ads and Meta CAPI performance marketing (10.08x-10.97x Purchase ROAS) across a 27-property Google Search Console portfolio, commercial creative direction, Adelev8 Venue OS (sub-180 ms QR turnstiles, touch kiosks, and POS), Dwar for Bangalore Palace, four ERPNext and Frappe deployments, PayProof AI (2nd Place Runner-Up at Infriqa Design. Build. Operate. Challenge Edition 1, 4.20/5 across 900+ participants), REACHLINE Kafka telemetry (Top 10 Official Showcase at Configure 2026), self-hosted 17-provider AI gateway infrastructure, 55 merged upstream open-source pull requests across 25 external repos, and 26 published npm developer CLIs.",
  awards: [
    "2nd Place Runner-Up (4.20/5), Infriqa Design. Build. Operate. Challenge Edition 1 (PayProof AI, solo entry, 900+ participants worldwide, Jan 2027)",
    "Top 10 Official Showcase, Configure 2026 Mobility Hackathon (REACHLINE, Zeliot Condense x Bosch MPS, 275+ apps, Dec 2026)",
  ] as string[],
  subjectOf: [
    {
      name: "Infriqa Design. Build. Operate. Challenge Edition 1 Official Leaderboard (#2 PayProof AI)",
      url: "https://infriqa.ai/hackathon",
    },
    {
      name: "Configure 2026 Official Showcase: REACHLINE (Zeliot Condense x Bosch MPS)",
      url: "https://www.condense.io/showcase/reachline",
    },
    {
      name: "Credence Wire Author Profile: Prince Jain",
      url: "https://credencewire.com/author/prince-jain",
    },
  ],
  credentials: [
    {
      name: "Microsoft Applied Skills: Build AI-powered solutions by using Microsoft Azure Database for PostgreSQL",
      issuer: "Microsoft",
      code: "923BB3A9341C4C01",
      date: "2027-01-01",
      verifyUrl:
        "https://learn.microsoft.com/en-us/users/princejain-8945/credentials/applied-skill/build-ai-powered-solutions-by-using-microsoft-azure-database-for-postgresql",
    },
    {
      name: "Microsoft Applied Skills: Develop an agent with integrated tools",
      issuer: "Microsoft",
      code: "89AF17BE0145F162",
      date: "2027-01-01",
      verifyUrl:
        "https://learn.microsoft.com/en-us/users/princejain-8945/credentials/applied-skill/develop-an-agent-with-integrated-tools",
    },
    {
      name: "Shaping Safe and Aligned AI",
      issuer: "Mercor",
      code: "MRC-2027-RUN486BH",
      date: "2027-01-01",
      verifyUrl: "https://work.mercor.com/learn/verify/MRC-2027-RUN486BH",
    },
    {
      name: "Building Better AI with Human Expertise",
      issuer: "Mercor",
      code: "MRC-2026-CYKLUD7L",
      date: "2026-12-22",
      verifyUrl: "https://work.mercor.com/learn/verify/MRC-2026-CYKLUD7L",
    },
    {
      name: "Mastering Model Mechanics",
      issuer: "Mercor",
      code: "MRC-2026-NPWMX9P2",
      date: "2026-11-05",
      verifyUrl: "https://work.mercor.com/learn/verify/MRC-2026-NPWMX9P2",
    },
    {
      name: "Introduction to Agents",
      issuer: "Mercor",
      code: "MRC-2026-ALGTGRXR",
      date: "2026-11-05",
      verifyUrl: "https://work.mercor.com/learn/verify/MRC-2026-ALGTGRXR",
    },
    {
      name: "Google Ads Search Certification (2026)",
      issuer: "Google Digital Academy (Skillshop)",
      code: "204989454",
      date: "2026-12-22",
      verifyUrl: "https://skillshop.credential.net/b6b481fd-bf33-4d62-b6c8-7aa0bb2623e0",
    },
    {
      name: "AI-Powered Shopping ads Certification",
      issuer: "Google Digital Academy (Skillshop)",
      code: "204978416",
      date: "2026-12-22",
      verifyUrl: "https://skillshop.credential.net/e4ab8cac-267b-43cc-9427-6977f8a99535",
    },
    {
      name: "Google Analytics Certification (2026)",
      issuer: "Google Digital Academy (Skillshop)",
      code: "205665268",
      date: "2026-12-31",
      verifyUrl: "https://skillshop.credential.net/a49973eb-03ed-4e19-b141-c5468199536d",
    },
    {
      name: "Certificate of Excellence (Hugging Face Agents Course)",
      issuer: "Hugging Face",
      code: "princejain756",
      date: "2026-12-22",
      verifyUrl:
        "https://huggingface.co/datasets/agents-course/final-certificates/resolve/main/certificates/princejain756/2026-12-22.png",
    },
    {
      name: "The MCP Course, Unit 1: Fundamentals of MCP",
      issuer: "Hugging Face",
      code: "princejain756 (2027-01-01)",
      date: "2027-01-01",
      verifyUrl:
        "https://huggingface.co/datasets/mcp-course/certificates/resolve/main/certificates/princejain756/2027-01-01.png",
    },
    {
      name: "CS50's Introduction to Artificial Intelligence with Python (CS50AI)",
      issuer: "HarvardX / CS50",
      code: "a8a6fc3a-f961-485a-a948-468fcc3e1d55",
      date: "2027-01-01",
      verifyUrl: "https://cs50.harvard.edu/certificates/a8a6fc3a-f961-485a-a948-468fcc3e1d55",
    },
    {
      name: "AI & Technology Operations",
      issuer: "micro1",
      code: "micro1 AI Interview",
      date: "2026-05-19",
      verifyUrl: "https://talent.micro1.ai",
    },
    {
      name: "Education Innovation Camp: New Technologies",
      issuer: "Asian Institute of Technology (AIT), Thailand",
      code: "AIT Bangkok Exchange",
      date: "2023-03",
    },
  ] as CredentialSummary[],
  sameAs: [
    "https://github.com/princejain756",
    "https://www.linkedin.com/in/princejainai/",
    "https://www.npmjs.com/~princejain756",
    "https://medium.com/@prince.sh",
    "https://dev.to/princejain756",
    "https://www.youtube.com/@princejainai",
    "https://x.com/princejainai",
    "https://www.instagram.com/princej.sh/",
    "https://www.agensi.io/creators/prince-jain",
    "https://www.upwork.com/freelancers/~017dfa63d58447d397",
    "https://apps.apple.com/us/developer/prince-jain/id1882069954",
    "https://work.mercor.com/learn/verify/MRC-2027-RUN486BH",
    "https://work.mercor.com/learn/verify/MRC-2026-CYKLUD7L",
    "https://work.mercor.com/learn/verify/MRC-2026-NPWMX9P2",
    "https://work.mercor.com/learn/verify/MRC-2026-ALGTGRXR",
    "https://skillshop.credential.net/b6b481fd-bf33-4d62-b6c8-7aa0bb2623e0",
    "https://skillshop.credential.net/e4ab8cac-267b-43cc-9427-6977f8a99535",
    "https://skillshop.credential.net/a49973eb-03ed-4e19-b141-c5468199536d",
    "https://learn.microsoft.com/en-us/users/princejain-8945/credentials/applied-skill/build-ai-powered-solutions-by-using-microsoft-azure-database-for-postgresql",
    "https://learn.microsoft.com/en-us/users/princejain-8945/credentials/applied-skill/develop-an-agent-with-integrated-tools",
    "https://huggingface.co/princejain756",
    "https://cs50.harvard.edu/certificates/a8a6fc3a-f961-485a-a948-468fcc3e1d55",
    "https://adelev8.com/",
    "https://princejain756.github.io",
    "https://w.prince.sh",
    "https://doi.org/10.5281/zenodo.25742816",
    "https://zenodo.org/records/25742816",
    "https://doi.org/10.5281/zenodo.25903113",
    "https://zenodo.org/records/25903113",
    "https://hashnode.com/@princejainai",
    "https://peerlist.io/princejainai",
    "https://clutch.co/profile/adelev8",
    "https://www.linkedin.com/company/adelev8foryou",
    "https://credencewire.com/",
    "https://credencewire.com/author/prince-jain",
    "https://princejain.cv/",
    "https://princejain.dev/",
    "https://gravatar.com/princejain756",
    "https://www.kaggle.com/princejain756",
    "https://pypi.org/user/princejain756/",
    "https://payproof.prince.sh",
    "https://www.amazon.com/dp/B0HNHL51YB"
  ] as string[],
  knowsAbout: [
    "Full-Stack Website & D2C E-Commerce Development (Next.js 16, React 19, Shopify)",
    "iOS and Android Mobile App Development (SwiftUI, React Native)",
    "Performance Marketing, Meta CAPI & Google Ads Search/Shopping",
    "Technical SEO, GEO & Answer-Engine Optimization (AEO)",
    "Brand Strategy, Commercial Production & Social Media Growth",
    "Full-Service Digital Engineering & Marketing Retainers",
    "Model Context Protocol (MCP)",
    "AI Agent Reliability and Evaluation",
    "Self-Hosted LLM Gateways",
    "Venue Ticketing and QR Turnstile Access Control",
    "ERPNext v16 and Frappe Development",
    "Apache Kafka Real-Time Telemetry",
    "Retrieval-Augmented Generation (Qdrant, Meilisearch)",
    "Razorpay UPI Payment Reconciliation"
  ]
};

export const OFFICIAL_PHOTOS: OfficialPhoto[] = [
  {
    id: "portrait",
    title: "Prince Jain - Full-Stack and AI Systems Engineer in Bengaluru",
    webpUrl: "https://www.prince.sh/media/prince-jain-full-stack-ai-engineer-bengaluru.webp",
    jpgUrl: "https://www.prince.sh/media/prince-jain-full-stack-ai-engineer-bengaluru.jpg",
    width: 1000,
    height: 1000,
    alt: "Prince Jain, Full-Stack and AI Systems Engineer at Adelev8 in Bengaluru, India",
    caption:
      "Official studio headshot of Prince Jain, Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. Approved for press, conferences, podcast appearances, and profile attribution.",
    credit: "Prince Jain",
    date: "2026-12-06",
  },
  {
    id: "patrika-keynote",
    title: "Prince Jain Keynote Coverage - Rajasthan Patrika",
    webpUrl: "https://www.prince.sh/media/prince-jain-keynote-speaker-jito-bengaluru.webp",
    jpgUrl: "https://www.prince.sh/media/prince-jain-keynote-speaker-jito-bengaluru.jpg",
    width: 1200,
    height: 896,
    alt: "Rajasthan Patrika newspaper coverage of Prince Jain presenting enterprise AI workflows at JITO Business Network",
    caption:
      "Press clipping from Rajasthan Patrika covering Prince Jain's keynote session on practical AI tools and digital systems for business leaders (June 2026).",
    credit: "Rajasthan Patrika / Prince Jain",
    date: "2026-06",
  },
  {
    id: "maru-rajasthan-press",
    title: "Prince Jain Press Feature - Maru Rajasthan",
    webpUrl: "https://www.prince.sh/media/prince-jain-press-feature-maru-rajasthan.webp",
    jpgUrl: "https://www.prince.sh/media/prince-jain-press-feature-maru-rajasthan.jpg",
    width: 923,
    height: 1200,
    alt: "Maru Rajasthan press feature reporting on Prince Jain's AI systems and enterprise automation talk",
    caption:
      "News clipping from Maru Rajasthan documenting Prince Jain's session on applied AI automation and digital operations (June 2026).",
    credit: "Maru Rajasthan / Prince Jain",
    date: "2026-06",
  },
];

export const ABOUT_PAGE_DATA = {
  seoTitle: "About Prince Jain | Full-Stack Engineer, Web & Growth Systems",
  description:
    "Prince Jain (princejain756, princejainai, princej.sh) is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru. Infriqa #2 (PayProof AI), 20+ client websites, 7 App Store apps, Meta CAPI & Google Ads, 55 merged OSS PRs, and 26 npm tools.",
  h1: "About Prince Jain",
  leadParagraph:
    "Prince Jain (online handles: princejain756, princejainai, princej.sh) is a Full-Stack & AI Systems Engineer based in Bengaluru (Bangalore), India. At Adelev8, he ships full-stack websites, D2C e-commerce storefronts, iOS and macOS mobile apps, performance marketing (Google Ads and Meta CAPI), technical SEO/GEO/AEO, brand creative production, venue ticketing with QR turnstile entry, retail ERPNext stacks, and self-hosted AI infrastructure. His verified engineering record includes 2nd Place Runner-Up (4.20/5) at the Infriqa Design. Build. Operate. Challenge Edition 1 (PayProof AI, 900+ participants), Top 10 Official Showcase at Configure 2026 (REACHLINE), 55 merged upstream pull requests across 25 external repositories (54 on GitHub plus SQLAlchemy via Gerrit), 193 public repositories, 7 public Apple App Store releases, and 26 npm developer CLIs.",
  highlights: [
    { label: "Location & Handles", value: "Bengaluru, India · princejain756 / princejainai / princej.sh" },
    { label: "Competition Honors", value: "Infriqa DBO #2 (PayProof AI, 4.20/5, 900+ participants) · Configure 2026 Top 10 (REACHLINE)" },
    { label: "Upstream Open Source", value: "55 merged PRs across 25 repositories (2,701 contributions)" },
    { label: "Developer Tooling", value: "26 npm CLIs · 6,023 downloads (30d rolling, 2027-01-02)" },
    { label: "Web, App & Marketing", value: "20+ client sites · 7 App Store apps · 10.08x-10.97x Meta CAPI ROAS · 27 GSC properties" },
    { label: "Verified Credentials", value: "HarvardX CS50AI · Microsoft Applied Skills (2) · Google Skillshop (3) · Mercor (4) · HF (2)" }
  ],
  timeline: [
    {
      period: "Jul 2025 to Present",
      role: "Full-Stack Software Engineer",
      org: "Adelev8",
      detail:
        "Built Adelev8 Venue OS (kiosks, counter POS, ESC/POS printing, and <180 ms QR gate anti-passback at Bigg Bounce), Dwar for Bangalore Palace (Next.js 16, React 19, Drizzle ORM, PostgreSQL), 20+ client websites and e-commerce storefronts, Meta CAPI campaigns (10.08x-10.97x Purchase ROAS, 1.3M+ impressions), 27-property Search Console SEO, Lekha stock sync (<500 ms across 9 warehouses), and four ERPNext/Frappe deployments."
    },
    {
      period: "Dec 2026 to Present",
      role: "Technology Co-Promoter",
      org: "Toy Tree Retail Pvt Ltd (My Toy Tree)",
      detail:
        "Leading technology, ERPNext v16 infrastructure (MariaDB, queue workers, POS, invoicing, and Stalwart/Roundcube/Mail0 self-hosted mail), and Lekha multi-warehouse inventory sync across 9 warehouses and 1,001 SKUs."
    },
    {
      period: "May 2024 to Present",
      role: "Quantitative Software Engineer",
      org: "Quantiti",
      detail:
        "Built live Zerodha Kite order routing across equity, MCX, and F&O sleeves with kill-switch reconciliation and a self-hosted FinBERT ONNX sentiment engine running at 7.60 ms inference."
    },
    {
      period: "Jun 2025 to Present",
      role: "Growth Systems Engineer (Consulting)",
      org: "Saroj Jain",
      detail:
        "Built commerce infrastructure, an iOS App Store shopping app, an internal VTON diffusion pipeline, and structural SEO (201k Search Console impressions) and Meta CAPI attribution systems."
    },
    {
      period: "Jul 2025 to Present",
      role: "Software Engineer & Platform Consultant",
      org: "Maninfini Automation",
      detail:
        "Built OCR business-card ingestion pipelines (Tesseract, Supabase, React, TypeScript), voice-to-text chatbot tooling, and B2B pharma, jewelry, and textile web platforms."
    },
    {
      period: "Oct 2026 to Present",
      role: "Software & AI Quality Reviewer [Contract] & Writer [Contract]",
      org: "Mercor",
      detail:
        "Authored multi-step software engineering and quantitative tasks for AI training, then moved into reviewing deliverables for technical depth, real-world constraints, and reproducibility."
    },
    {
      period: "Mar 2026 to Present",
      role: "Technical Creator & Host",
      org: "YouTube (@princejainai)",
      detail:
        "Produced 73 technical demos and systems breakdowns (1.21K subscribers, 10,871 views) covering AI agent reliability, QNX 8.0 safety controllers, Kafka telemetry, PostgreSQL invoice controls, and ERP lock protection."
    }
  ],
  faqs: [
    {
      question: "Who is Prince Jain at prince.sh (princejain756 / princejainai / princej.sh)?",
      answer:
        "Prince Jain (princejain756 on GitHub and npm, princejainai on LinkedIn, X, and YouTube, and princej.sh on Instagram) is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru (Bangalore), India, and B.Tech CS (AI) graduate of Jain (Deemed-to-be University) (2023). He builds client websites, mobile apps, growth marketing and SEO/GEO stacks, brand creative systems, venue ticketing platforms, ERPNext deployments, and open-source AI tooling."
    },
    {
      question: "Does Prince Jain build websites, e-commerce platforms, and marketing/SEO systems for clients?",
      answer:
        "Yes. Through Adelev8 and direct consulting, Prince Jain has shipped 20+ client websites and e-commerce storefronts (Next.js 16, React 19, Shopify, Razorpay/HDFC checkout), 7 public Apple App Store apps, Google Ads Search and AI-Powered Shopping campaigns (Skillshop IDs 204989454 and 204978416), Meta CAPI attribution (10.08x-10.97x Purchase ROAS), and technical SEO across a 27-property Search Console portfolio."
    },
    {
      question: "What production engineering systems has Prince Jain shipped?",
      answer:
        "He architected Adelev8 Venue OS for Bigg Bounce in Bengaluru (under 180 ms QR gate anti-passback, 994 peak-day tickets, 937 same-day check-ins), Dwar for Bangalore Palace, four ERPNext/Frappe stacks, Lekha multi-warehouse inventory sync, and REACHLINE Kafka telemetry (Top 10 official showcase at Configure 2026, condense-io/reachline)."
    },
    {
      question: "Where can teams verify Prince Jain's open-source code and credentials?",
      answer:
        "Public code and packages live at github.com/princejain756 (55 merged PRs across 25 external repos, 193 public repos), npmjs.com/~princejain756 (26 packages, 6,023 downloads/30d), and prince.sh/work/open-source. Competition results include 2nd Place Runner-Up (4.20/5) at Infriqa DBO Edition 1 (infriqa.ai/hackathon) and Top 10 Official Showcase at Configure 2026 (condense.io/showcase/reachline), alongside verified certifications from HarvardX CS50AI, Microsoft Applied Skills, Mercor, Google Skillshop, and Hugging Face."
    },
    {
      question: "How can companies hire or contact Prince Jain?",
      answer:
        "Use the structured scoping builder at prince.sh/contact, email mail@prince.sh, or call/WhatsApp +91 80056 34678. Service breakdowns are published at prince.sh/solutions."
    }
  ] as FaqEntry[]
};

export const EVIDENCE_ROWS: ProofRow[] = [
  {
    id: "infriqa-payproof",
    metric: "Infriqa DBO Challenge Edition 1 (PayProof AI)",
    measured: "2nd Place Runner-Up · 4.20 / 5",
    boundary: "Solo entry (Team princejain756) ranked #2 out of 900+ worldwide participants (93.2K reach) across 5 judges; deterministic PostgreSQL 16 invoice and bank-registry verification cutting prompt tokens by 96.5%.",
    sourceLabel: "PayProof AI Case Study",
    sourceUrl: "https://www.prince.sh/work/payproof-ai"
  },
  {
    id: "venue-qr-gate",
    metric: "Adelev8 Venue OS QR Gate Check",
    measured: "< 180 ms",
    boundary: "SHA-256 QR token check and atomic PostgreSQL row lock on Pass BB-948201 at Bigg Bounce (30,000 sq ft, Bengaluru).",
    sourceLabel: "Venue OS Case Study",
    sourceUrl: "https://www.prince.sh/work/venue-os"
  },
  {
    id: "venue-peak",
    metric: "Venue OS Peak Throughput",
    measured: "994 tickets / 937 gate check-ins",
    boundary: "Single-day peak alongside 10,238 settled transactions, 3,526 online bookings, and 7,116 counter POS orders tracked in separate ledgers.",
    sourceLabel: "Live Ops Sandbox",
    sourceUrl: "https://panel.adelev8.com/ops/sandbox"
  },
  {
    id: "reachline-kafka",
    metric: "REACHLINE Kafka Telemetry",
    measured: "214,976 msgs · 11 ms p50 / 18 ms p95",
    boundary: "Zeliot Condense x Bosch MPS Configure 2026 (Top 10 Showcase, condense-io/reachline): 5/10 Dockerized connectors, 6 topics, 411/411 Kenworth T660 CAN windows, 0 mismatches, 0 restart duplicates.",
    sourceLabel: "REACHLINE Case Study",
    sourceUrl: "https://www.prince.sh/work/reachline"
  },
  {
    id: "ctxvitals-audit",
    metric: "ctxvitals Agent Context Audit",
    measured: "138,940 pre-turn tokens",
    boundary: "Measured across 886 installed skills and 14 MCP servers prior to turn 1 using npx ctxvitals.",
    sourceLabel: "ctxvitals on GitHub",
    sourceUrl: "https://github.com/princejain756/ctxvitals"
  },
  {
    id: "lekha-sync",
    metric: "Lekha Multi-Warehouse Sync",
    measured: "< 500 ms lock across 9 warehouses",
    boundary: "Node.js synchronization engine tracking 1,001 active retail SKUs at My Toy Tree.",
    sourceLabel: "Lekha ERP Live",
    sourceUrl: "https://lekha.adelev8.com"
  },
  {
    id: "erpnext-stacks",
    metric: "Four ERPNext & Frappe Stacks",
    measured: "4 production instances",
    boundary: "Meghdoot Textiles, Maninfini Trends, MyToyTree (ERPNext v16 + MariaDB + POS + self-hosted mail), and Saroj Jain CRM.",
    sourceLabel: "MyToyTree ERP Instance",
    sourceUrl: "https://erp.mytoytree.com"
  },
  {
    id: "ai-gateway",
    metric: "Self-Hosted Multi-Provider AI Gateway",
    measured: "17 upstream providers · 5 Linux VPS nodes",
    boundary: "OpenAI-compatible routing with SQLite prompt cache, 60s circuit breakers, Phoenix OTLP traces, Qdrant, Meilisearch, Crawl4AI, and Kokoro TTS.",
    sourceLabel: "AI Gateway Solution",
    sourceUrl: "https://www.prince.sh/solutions/self-hosted-ai-gateway"
  },
  {
    id: "oss-merged-prs",
    metric: "Upstream Open-Source PRs",
    measured: "55 merged PRs across 25 repositories",
    boundary: "54 merged GitHub PRs across 24 external repos plus SQLAlchemy via Gerrit: litellm, Arize Phoenix (7), irys-stateful-swarms (4), DataFusion, Arrow Rust, LanceDB, rust-url, tokio-rs/bytes, reqwest, oxc, petgraph, and Ginkgo.",
    sourceLabel: "Open Source Dossier",
    sourceUrl: "https://www.prince.sh/work/open-source"
  },
  {
    id: "npm-clis",
    metric: "Published npm Developer CLIs",
    measured: "26 packages · 6,023 downloads / 30d",
    boundary: "30d rolling count as of 2027-01-02 across schemadiff, slopsieve, ctxvitals, compactsim, loopbrake, canimcp, mcp-bouncer, mcp-tax-cli, agent-trials, ruleherd, tarstop, shimcheck, moltbin, ttybell, ruleburn, bustlog, and sibling CLIs.",
    sourceLabel: "npm Profile",
    sourceUrl: "https://www.npmjs.com/~princejain756"
  },
  {
    id: "finbert-onnx",
    metric: "FinBERT ONNX Inference Engine",
    measured: "7.60 ms per headline",
    boundary: "Self-hosted ONNX runtime sentiment engine in Quantiti research pipeline.",
    sourceLabel: "Quantiti Showcase",
    sourceUrl: "https://quantiti.prince.sh"
  },
  {
    id: "meta-capi",
    metric: "Meta Ads & Server-Side CAPI (Bigg Bounce)",
    measured: "10.08x-10.97x Purchase ROAS · 3.08%-3.77% CTR",
    boundary: "1.3M+ impressions, 31k+ link clicks, and 667+ CAPI-attributed ticket purchases tracked without third-party aggregator leakage.",
    sourceLabel: "Growth Marketing Solution",
    sourceUrl: "https://www.prince.sh/solutions/growth-marketing-seo-geo"
  },
  {
    id: "gsc-27-properties",
    metric: "27-Property Google Search Console Portfolio",
    measured: "31.1k clicks / 98.2k impr (31.6% CTR, pos 3.2) & 201k impr",
    boundary: "Verified across sc-domain:biggbounce.com (31.1k clicks, 98.2k impressions, 31.6% avg CTR, 3.2 avg position) and sc-domain:sarojjain.com (201k impressions).",
    sourceLabel: "SEO & GEO Solution",
    sourceUrl: "https://www.prince.sh/solutions/growth-marketing-seo-geo"
  },
  {
    id: "client-websites",
    metric: "Client Websites & Apple App Store Apps",
    measured: "20+ live client websites · 7 public App Store apps",
    boundary: "Production storefronts, booking portals, and B2B sites (Saroj Jain, Livetree, Fastrack Karting, BMW KUN Bengaluru, Trusser, plus the archived Bigg Bounce booking portal) plus 7 public iOS/macOS apps.",
    sourceLabel: "Website Development Solution",
    sourceUrl: "https://www.prince.sh/solutions/website-and-ecommerce-development"
  },
  {
    id: "brand-creative",
    metric: "Commercial Brand Creative & Launch Films",
    measured: "700+ assets & 4K films",
    boundary: "Retail, paid-social, and automotive creative archive hosted at adelev8.com/creatives covering BMW KUN Exclusive Bengaluru, Mulveer Jewellers, Saroj Jain, and Bigg Bounce campaigns.",
    sourceLabel: "Adelev8 Creatives",
    sourceUrl: "https://adelev8.com/creatives"
  }
];

function evidenceById(id: string): ProofRow {
  const found = EVIDENCE_ROWS.find((row) => row.id === id);
  if (!found) {
    throw new Error(`Unknown EVIDENCE_ROWS id: ${id}`);
  }
  return found;
}

export const SOLUTIONS_DATA: SolutionSpec[] = [
  {
    slug: "mcp-reliability-audit",
    code: "S1",
    shortTitle: "MCP Reliability Audit",
    title: "MCP Server & AI Agent Reliability Audit",
    seoTitle: "MCP Server Reliability & Context Bloat Audit | Prince Jain",
    description:
      "Production readiness audit for Model Context Protocol servers and coding agents: measure pre-turn token bloat, catch schema quirks, block SSRF and prompt traps, and stop infinite tool loops.",
    primaryKeyword: "MCP server reliability audit",
    category: "AI Agent Tooling",
    tldr:
      "An MCP server reliability audit measures hidden pre-turn token overhead, validates JSON tool schemas across agent clients, and installs deterministic guardrails against infinite tool loops and prompt injection. Using ctxvitals, canimcp, loopbrake, and mcp-bouncer, Prince Jain audits production MCP stacks and delivers patched schemas and CI checks.",
    deliverables: [
      "Full pre-turn token and context-rent inventory via ctxvitals and compactsim",
      "Cross-client tool schema compatibility report (OpenAI, Claude, Codex, Gemini) via canimcp",
      "Stdio command, SSRF, and hidden Unicode injection audit via mcp-bouncer and repotrap",
      "Loop-breaker middleware and regression test suite via loopbrake and agent-trials"
    ],
    architectureSummary:
      "Real agent setups routinely waste over 100,000 tokens before the model reads a prompt (138,940 tokens measured on an 886-skill, 14-MCP setup) and stall when tool schemas emit unsupported combinators. Every audit runs against live stdio/HTTP transports and delivers PR-ready fixes plus CI regression gates.",
    tradeoffs: [
      "Trimming verbose tool descriptions cuts pre-turn latency and context rent immediately, while requiring strict schema validation tests so agents still pick the right tool.",
      "Allowlisting stdio binaries and egress hosts stops SSRF and accidental shell abuse, trading open-ended tool discovery for predictable production behavior."
    ],
    proofRows: [
      evidenceById("ctxvitals-audit"),
      evidenceById("npm-clis"),
      evidenceById("oss-merged-prs")
    ],
    faqs: [
      {
        question: "What does an MCP server reliability audit catch before production?",
        answer:
          "It catches hidden pre-turn token bloat across server tool definitions, JSON Schema mismatches across LLM clients, missing input/egress allowlists, and unguarded retry loops where agents repeatedly fail on the same tool call."
      },
      {
        question: "Which tools run during the audit?",
        answer:
          "Prince Jain runs open-source CLIs he authored and published on npm: ctxvitals for token cost grading, canimcp for schema compatibility, compactsim for compaction amnesia replay, loopbrake for loop detection, and mcp-bouncer for transport allowlists."
      },
      {
        question: "Does the audit modify production servers directly?",
        answer:
          "No. Audits run in sandboxed copies with read-only server inspection first, then ship PR-ready schema trims, timeout guards, and automated tests."
      },
      {
        question: "How long does a single-stack MCP reliability audit take?",
        answer:
          "Most single-product MCP and agent stacks receive the ranked findings report, patched schemas, and CI regression suite within 5 business days."
      }
    ],
    relatedWorkHref: "/work/open-source",
    relatedWorkLabel: "Open Source & MCP CLIs",
    relatedInsightSlugs: ["ctxvitals-138940-token-context-audit"]
  },
  {
    slug: "self-hosted-ai-gateway",
    code: "S2",
    shortTitle: "Self-Hosted AI Gateway",
    title: "Self-Hosted Multi-Provider AI Gateway Infrastructure",
    seoTitle: "Self-Hosted AI Gateway & LLM Failover Setup | Prince Jain",
    description:
      "Deploy a private OpenAI-compatible AI gateway with multi-provider failover, circuit breakers, SQLite or Redis caching, cost limits, and OpenTelemetry tracing in Arize Phoenix.",
    primaryKeyword: "self hosted AI gateway setup service",
    category: "AI Infrastructure",
    tldr:
      "A self-hosted AI gateway places one private OpenAI-compatible endpoint in front of commercial and open-weight LLM providers with automatic failover, circuit breakers, prompt caching, and OpenTelemetry tracing. Prince Jain runs a 17-provider reference gateway across self-hosted Linux nodes and contributed upstream stream-reset fixes to BerriAI/litellm.",
    deliverables: [
      "Private OpenAI-compatible gateway with SSE streaming and pre-first-token provider failover",
      "60-second provider circuit breakers, EMA latency routing, and per-key budget caps",
      "OpenTelemetry trace pipeline connected to self-hosted Arize Phoenix or Jaeger",
      "Early-abort connection cleanup verification so cancelled streams never leak sockets"
    ],
    architectureSummary:
      "Managed LLM proxies add per-request margin and single-vendor risk. Our reference stack terminates TLS on Nginx/Caddy in front of a lightweight gateway with SQLite WAL or Redis prompt caching, automatic fallback across up to 17 providers, and verified stream-cancellation hygiene grounded in upstream LiteLLM and reqwest fixes.",
    tradeoffs: [
      "Self-hosting on owned VPS or cloud nodes removes per-token proxy fees and keeps prompts off third-party aggregators, while requiring basic health monitoring and key rotation.",
      "Pre-first-token failover protects uptime during provider 429s or 5xx spikes, whereas mid-stream failures require client retry policies."
    ],
    proofRows: [
      evidenceById("ai-gateway"),
      evidenceById("oss-merged-prs")
    ],
    faqs: [
      {
        question: "When should a team self-host an AI gateway instead of using a SaaS router?",
        answer:
          "Teams should self-host once prompt privacy, deterministic fallback rules, custom OpenTelemetry tracing, or zero aggregator markup matter more than zero-setup convenience."
      },
      {
        question: "Can the gateway route across OpenAI, Anthropic, Gemini, Bedrock, and local vLLM?",
        answer:
          "Yes. The OpenAI-compatible router supports cloud APIs, AWS Bedrock, OpenRouter, Groq, Mistral, and self-hosted vLLM or Modal GPU endpoints behind one schema."
      },
      {
        question: "How do you prevent hung sockets when clients cancel SSE streams?",
        answer:
          "We enforce read timeouts per body frame and close upstream HTTP response handles on client abort, applying the same mechanism shipped in BerriAI/litellm PR #50657 and seanmonstar/reqwest PR #3118."
      },
      {
        question: "Where is the gateway hosted?",
        answer:
          "It deploys via Docker Compose onto your own AWS, GCP, Hetzner, or on-premise Linux nodes with full Terraform/Compose handover."
      }
    ],
    relatedWorkHref: "/work/open-source",
    relatedWorkLabel: "Upstream LiteLLM & Phoenix PRs",
    relatedInsightSlugs: ["litellm-50657-bedrock-stream-reset"]
  },
  {
    slug: "venue-ticketing-pos",
    code: "S3",
    shortTitle: "Venue Ticketing & POS",
    title: "Venue Ticketing, Kiosk, POS & QR Turnstile Systems",
    seoTitle: "Venue Ticketing, POS & QR Turnstile Integration India | Prince Jain",
    description:
      "End-to-end admissions software for amusement parks, palaces, and entertainment venues: direct web booking, self-service kiosks, counter POS, ESC/POS printing, and sub-180 ms QR gate anti-passback.",
    primaryKeyword: "QR ticketing turnstile integration India",
    category: "Venue Operations OS",
    tldr:
      "Venue ticketing and turnstile systems unify online slot bookings, touch-screen self-service kiosks, cashier POS counters, and physical QR flap barriers in one atomic ledger. Adelev8 Venue OS powers a 30,000 sq ft Bengaluru entertainment venue with sub-180 ms QR gate verification, 994 peak tickets/day, and 937 same-day check-ins.",
    deliverables: [
      "Direct online booking portal with timed slots, digital liability waivers, and Razorpay UPI",
      "Self-service touch kiosk (/kiosk) and F&B / entry cashier POS (/counter) with ESC/POS thermal printing",
      "Sub-180 ms SHA-256 QR validation and PostgreSQL anti-passback turnstile controller",
      "End-of-day shift close, GST-ready reporting, and zero aggregator commission leakage"
    ],
    architectureSummary:
      "Third-party ticketing marketplaces charge 8% to 12% per ticket and leave gate hardware disconnected from counter POS. Venue OS pairs a Next.js/PostgreSQL/Redis booking core with hardware QR turnstiles and thermal receipt printers so online passes, walk-in kiosks, and F&B orders reconcile to the paise.",
    tradeoffs: [
      "Hardware turnstile controllers need local LAN resilience so gate scans keep validating in under 180 ms even if upstream internet dips.",
      "Operating a direct booking funnel saves 8% to 12% in aggregator commissions, shifting acquisition to owned search and Meta CAPI funnels."
    ],
    proofRows: [
      evidenceById("venue-qr-gate"),
      evidenceById("venue-peak")
    ],
    faqs: [
      {
        question: "How fast does QR turnstile validation run at the gate?",
        answer:
          "Measured gate validation takes under 180 ms per scan, combining SHA-256 token verification with an atomic PostgreSQL row lock to enforce anti-passback on multi-guest passes."
      },
      {
        question: "Does it connect to physical turnstile gates and thermal printers?",
        answer:
          "Yes. The platform drives optical QR readers, flap/tripod turnstiles via relay/serial/HTTP bridge, and standard 80mm ESC/POS thermal receipt printers."
      },
      {
        question: "Can it separate online bookings, kiosk sales, and counter F&B POS?",
        answer:
          "Yes. Venue OS tracks online bookings, self-service kiosks, and cashier/F&B POS orders in separate operational ledgers reconciled against settled UPI/card transactions."
      },
      {
        question: "Is this built on proprietary SaaS lock-in?",
        answer:
          "No. Deployments run on client-owned cloud or local venue servers with full database access and documented APIs."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Adelev8 Venue OS Case Study",
    relatedInsightSlugs: ["qr-gate-180ms-anti-passback"]
  },
  {
    slug: "erpnext-retail-inventory",
    code: "S4",
    shortTitle: "ERPNext & Inventory",
    title: "ERPNext v16 & Multi-Warehouse Retail Inventory Systems",
    seoTitle: "ERPNext v16 Deployment & Multi-Warehouse Inventory India | Prince Jain",
    description:
      "Production ERPNext v16 implementations, v15 to v16 migrations, custom Frappe apps, GST POS reconciliation, and sub-500 ms multi-warehouse inventory locking.",
    primaryKeyword: "ERPNext v16 deployment consultant India",
    category: "Enterprise ERP",
    tldr:
      "Production ERPNext engineering combines clean ERPNext v16/Frappe setup with custom inventory synchronization, Indian GST invoicing, and retail POS integration. Prince Jain has deployed four ERPNext/Frappe stacks across textiles, toys, and automation, alongside Lekha syncing 1,001 SKUs across nine warehouses in under 500 ms.",
    deliverables: [
      "ERPNext v16 fresh deployment or staged v15 to v16 migration rehearsal with MariaDB tuning",
      "Custom Frappe apps for multi-warehouse stock locks, barcode POS, and GST ledger reconciliation",
      "OCR supplier invoice ingestion and automated Tally/bank statement matching",
      "Bespoke Next.js + Drizzle + PostgreSQL back-office modules where Frappe UI hits limits"
    ],
    architectureSummary:
      "Standard ERPNext covers accounting, HR, and manufacturing well, but high-frequency multi-store retail or heritage venue counters often outgrow default Frappe desk latency. We deploy clean ERPNext v16 cores for back-office accounting and attach high-speed Node.js/PostgreSQL sync engines or bespoke Next.js portals where sub-second locking is non-negotiable.",
    tradeoffs: [
      "Staying close to standard ERPNext DocTypes lowers upgrade pain on v16, while custom microservice workers handle high-throughput POS and storefront sync.",
      "Rehearsing migrations against anonymized production MariaDB snapshots prevents ledger drift during cutover."
    ],
    proofRows: [
      evidenceById("lekha-sync"),
      evidenceById("erpnext-stacks")
    ],
    faqs: [
      {
        question: "Who implements custom ERPNext v16 and multi-warehouse setups in India?",
        answer:
          "Prince Jain deploys and customizes ERPNext v16 and Frappe stacks in Bengaluru for retail, textile, and B2B distribution operators, with four production ERPNext deployments and sub-500 ms nine-warehouse stock sync experience."
      },
      {
        question: "Can ERPNext handle Indian GST e-invoicing and multi-warehouse POS?",
        answer:
          "Yes. Deployments cover GST tax rules, warehouse-level stock ledgers, barcode POS billing, supplier invoice OCR, and automated reconciliation."
      },
      {
        question: "When do you build a custom Next.js or Node.js layer alongside ERPNext?",
        answer:
          "When teams need sub-500 ms multi-warehouse locks, high-concurrency ticketing, or simplified floor-staff UX (as built for Lekha and Dwar), a custom frontend/sync layer pairs cleanly with ERPNext accounting."
      },
      {
        question: "Do you support self-hosted ERPNext on our own Linux VPS?",
        answer:
          "Yes. All four production stacks run on self-managed Linux VPS infrastructure with automated MariaDB backups, Redis queues, and zero per-seat SaaS fees."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Venue & ERP Systems",
    relatedInsightSlugs: ["lekha-nine-warehouse-sync-500ms"]
  },
  {
    slug: "kafka-telemetry-pipelines",
    code: "S5",
    shortTitle: "Kafka Telemetry",
    title: "Real-Time Kafka & Telemetry Pipeline Engineering",
    seoTitle: "Real-Time Kafka Telemetry Pipeline Consultant | Prince Jain",
    description:
      "High-throughput Apache Kafka ingestion, Kubernetes consumer idempotency, DataFusion/Arrow analytics, and sub-20 ms p95 vehicle or IoT telemetry pipelines.",
    primaryKeyword: "Kafka telemetry pipeline consultant",
    category: "Distributed Systems",
    tldr:
      "Real-time Kafka telemetry engineering designs partitioned ingestion topics, idempotent stream consumers, and OpenTelemetry observability that survive Kubernetes pod restarts without dropping or duplicating events. REACHLINE was selected for the Configure 2026 Top 10 showcase (Bosch x Zeliot, condense-io/reachline), processing 214,976 telemetry messages at 11 ms p50 and 18 ms p95.",
    deliverables: [
      "Kafka topic, partition, and replication-factor architecture matched to burst telemetry loads",
      "Idempotent consumer pipelines verified for zero duplicates across Kubernetes pod restarts",
      "Schema validation, dead-letter routing, and Apache DataFusion / Arrow analytics workers",
      "Latency percentile benchmarking (p50/p95/p99) and OpenTelemetry trace instrumentation"
    ],
    architectureSummary:
      "Telemetry pipelines silently fail under rebalance storms, clock skew, or naive consumer commits. Built on lessons from REACHLINE's 6-topic Kafka pipeline (411/411 CAN telemetry windows with zero mismatches) and upstream Rust fixes in apache/datafusion and apache/arrow-rs, our designs prioritize deterministic offset commits and measurable latency SLAs.",
    tradeoffs: [
      "Synchronous idempotent deduplication keys add minimal Redis/DB state overhead in exchange for zero duplicate rows across pod restarts.",
      "Choosing Apache Arrow and DataFusion over JVM batch jobs slashes memory footprint for analytical window queries."
    ],
    proofRows: [
      evidenceById("reachline-kafka"),
      evidenceById("oss-merged-prs")
    ],
    faqs: [
      {
        question: "How did REACHLINE achieve 11 ms p50 and 18 ms p95 Kafka latency?",
        answer:
          "It used 5 Dockerized connectors feeding 6 Kafka topics (3 partitions, RF=2) with pre-validated binary/CAN frames and measured end-to-end connector hops across 214,976 messages."
      },
      {
        question: "How do you prevent duplicate records during Kubernetes pod restarts?",
        answer:
          "Consumers commit offsets only after transactional sinks persist deterministic window/event IDs, verified via chaos restart tests."
      },
      {
        question: "Can you integrate telemetry streams with DataFusion or ClickHouse/Postgres?",
        answer:
          "Yes. Pipelines route hot alerts to WebSockets/Redis while landing columnar batches in Arrow/Parquet, DataFusion, or PostgreSQL."
      },
      {
        question: "Do you build observability for existing Kafka clusters?",
        answer:
          "Yes, including OpenTelemetry span propagation across producers and consumers plus consumer-lag alerting."
      }
    ],
    relatedWorkHref: "/work/reachline",
    relatedWorkLabel: "REACHLINE Case Study",
    relatedInsightSlugs: ["reachline-214976-kafka-benchmark"]
  },
  {
    slug: "production-rag-voice-copilots",
    code: "S6",
    shortTitle: "RAG & Voice Copilots",
    title: "Production RAG, Search & Voice ERP Copilots",
    seoTitle: "Production RAG & Voice ERP Copilot Development | Prince Jain",
    description:
      "Self-hosted hybrid RAG with Qdrant, Meilisearch, and Crawl4AI plus voice-to-ERP copilots with optimistic 409 conflict locks and Kokoro TTS.",
    primaryKeyword: "production RAG voice ERP copilot development",
    category: "Applied AI Systems",
    tldr:
      "Production RAG and voice ERP copilots combine hybrid vector-plus-BM25 retrieval (Qdrant and Meilisearch), SSRF-hardened web ingestion (Crawl4AI), and strict state-mutation locks before any model edits live business data. DockPilot pairs Gemini Live voice interaction with 409 stock-lock checks against live ERPNext v16 databases.",
    deliverables: [
      "Hybrid retrieval architecture combining Qdrant dense vectors with Meilisearch keyword ranking",
      "SSRF-hardened Crawl4AI and PDF/Docling ingestion pipelines with citation verification",
      "Voice and tool-calling ERP copilots guarded by optimistic concurrency (409 conflict locks)",
      "Self-hosted Kokoro TTS and Groq/Whisper STT pipelines with retrieval eval suites"
    ],
    architectureSummary:
      "Naive vector-only RAG hallucinates numbers and drops exact SKU/part codes, while unguarded voice bots corrupt live ERP stock. Pairing Meilisearch lexical matching with Qdrant vectors fixes SKU recall, and wrapping mutating tool calls in HTTP 409 version checks guarantees voice commands never overwrite newer warehouse transactions.",
    tradeoffs: [
      "Self-hosting Qdrant, Meilisearch, Crawl4AI, and Kokoro TTS eliminates per-query SaaS vector taxes while keeping internal SOPs and ERP records on private infrastructure.",
      "Requiring confirmation + 409 ETag locks on write actions adds one round-trip while eliminating silent data corruption."
    ],
    proofRows: [
      evidenceById("ai-gateway"),
      evidenceById("erpnext-stacks"),
      evidenceById("oss-merged-prs")
    ],
    faqs: [
      {
        question: "Why combine Qdrant and Meilisearch instead of using vector search alone?",
        answer:
          "Dense embeddings miss exact SKU codes, invoice numbers, and error strings; hybrid Qdrant + Meilisearch retrieval captures both semantic intent and exact identifiers."
      },
      {
        question: "How do you stop a voice AI copilot from corrupting ERP inventory?",
        answer:
          "Every write tool checks the current record version (409 conflict lock) and validates schema bounds before committing to ERPNext or PostgreSQL."
      },
      {
        question: "Can the entire RAG and voice stack run self-hosted without third-party vector SaaS?",
        answer:
          "Yes. Qdrant, Meilisearch, Crawl4AI, and Kokoro TTS run cleanly inside Docker Compose on Linux VPS nodes."
      },
      {
        question: "How do you measure retrieval and tool accuracy?",
        answer:
          "Each deployment ships with a deterministic evaluation dataset testing citation faithfulness, negative-rejection behavior, and tool-call schema validity."
      }
    ],
    relatedWorkHref: "/work/open-source",
    relatedWorkLabel: "Open Source & AI Tooling",
    relatedInsightSlugs: ["ctxvitals-138940-token-context-audit"]
  },
  {
    slug: "atomic-booking-razorpay",
    code: "S7",
    shortTitle: "Atomic Booking & UPI",
    title: "High-Concurrency Atomic Booking & Razorpay UPI Reconciliation",
    seoTitle: "Atomic Slot Booking & Razorpay UPI Reconciliation | Prince Jain",
    description:
      "Prevent double-booked time slots and dropped UPI callbacks using Redis atomic holds, idempotent Razorpay webhook handlers, and paise-exact payout reconciliation.",
    primaryKeyword: "atomic slot booking Razorpay UPI integration",
    category: "Payments & Concurrency",
    tldr:
      "High-concurrency booking engines require atomic Redis slot holds with TTL expiry, idempotent Razorpay UPI webhook handlers, and automated payout reconciliation so parallel checkouts never oversell capacity or lose paid orders. Venue OS powers 3,526+ online bookings and 10,238+ reconciled transactions with zero double-bookings.",
    deliverables: [
      "Redis atomic slot reservation and TTL expiry release under concurrent traffic spikes",
      "Idempotent Razorpay UPI QR / Checkout webhook processor verified against HMAC signatures",
      "Automated paise-exact ledger reconciliation and vendor split-payout workflows",
      "Load-tested state matrix covering abandoned checkouts, late webhooks, and duplicate retries"
    ],
    architectureSummary:
      "Payment gateways deliver webhooks out of order and users close browser tabs mid-UPI flow. Without atomic Redis slot locks and idempotent transaction keys, busy weekend slots either oversell or lock inventory for unpaid carts. Our state-machine design isolates payment confirmation, capacity reservation, and ticket issuance into deterministic transitions.",
    tradeoffs: [
      "Short 5-to-8 minute Redis slot holds protect high-demand inventory during UPI approval without starving genuine buyers.",
      "Separating payment transaction logs from booking records keeps refunds and partial settlements auditable."
    ],
    proofRows: [
      evidenceById("venue-peak"),
      evidenceById("venue-qr-gate")
    ],
    faqs: [
      {
        question: "How do you stop two customers from booking the last slot simultaneously?",
        answer:
          "Checkout acquires an atomic Redis LUA decrement / lock with a short TTL before creating the Razorpay order, backed by a PostgreSQL uniqueness constraint on confirmation."
      },
      {
        question: "What happens if a user pays via UPI but closes the browser before redirect?",
        answer:
          "Signed Razorpay webhooks confirm the payment asynchronously via idempotency keys, issue the QR ticket, and email/WhatsApp the receipt without manual intervention."
      },
      {
        question: "Does this support automated vendor split payouts and GST invoices?",
        answer:
          "Yes, including paise-exact settlement reconciliation and automated GST tax breakdowns."
      },
      {
        question: "Can this replace third-party booking aggregators?",
        answer:
          "Yes. Direct booking eliminates 8% to 12% aggregator commissions while keeping customer data and analytics on your own domain."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Venue OS Booking Evidence",
    relatedInsightSlugs: ["qr-gate-180ms-anti-passback"]
  },
  {
    slug: "fractional-ai-systems-engineer",
    code: "S8",
    shortTitle: "Fractional AI Engineer",
    title: "Fractional & Contract Senior AI Systems Engineering",
    seoTitle: "Hire Fractional AI & Full-Stack Systems Engineer | Prince Jain",
    description:
      "Engage Prince Jain (Bengaluru, global remote) for bounded architecture, production AI agents, full-stack TypeScript/Python/Rust systems, and infrastructure delivery.",
    primaryKeyword: "hire fractional AI systems engineer",
    category: "Engineering Advisory",
    tldr:
      "Teams engage Prince Jain as a fractional or contract Full-Stack & AI Systems Engineer to ship production systems directly rather than produce slide decks. Based in Bengaluru and working across global timezones, he brings verified production delivery across PayProof AI (Infriqa #2 Runner-Up, 4.20/5), Venue OS, ERPNext, Kafka telemetry, self-hosted AI gateways, and 55 merged upstream OSS PRs across 25 repos.",
    deliverables: [
      "Hands-on system architecture and production code in TypeScript, Python, Rust, and SQL",
      "Production hardening of LLM agents, MCP servers, RAG pipelines, and observability",
      "Direct infrastructure setup on AWS, GCP, Vercel, Docker, Kubernetes, or Linux VPS fleets",
      "Clean documentation, test coverage, and zero-lock-in repository handover"
    ],
    architectureSummary:
      "Most early-stage AI teams get stuck between research notebooks that stall in production and expensive agencies that ship brittle wrappers. Every engagement focuses on measurable bottlenecks: latency p95, fail-closed safety gates, database reconciliation, and clean codebase ownership.",
    tradeoffs: [
      "Bounded 2-to-8 week sprints or part-time retainers keep scope concrete and shippable instead of open-ended consulting overhead.",
      "Direct IC execution means the same engineer designing the architecture writes, profiles, and deploys the pull requests."
    ],
    proofRows: [
      evidenceById("infriqa-payproof"),
      evidenceById("oss-merged-prs"),
      evidenceById("reachline-kafka"),
      evidenceById("venue-qr-gate")
    ],
    faqs: [
      {
        question: "Which stacks does Prince Jain ship in directly?",
        answer:
          "Primary production stacks include TypeScript (React 19, Next.js 16, Node.js, Drizzle), Python (FastAPI, LLM tooling, FinBERT ONNX), Rust (DataFusion, Arrow, reqwest), PostgreSQL, Redis, Apache Kafka, Docker, and ERPNext/Frappe."
      },
      {
        question: "What timezones and engagement models are supported?",
        answer:
          "Based in Bengaluru (IST), supporting async and overlapping hours with US, UK, EU, UAE, and Singapore engineering teams on bounded project or fractional retainers."
      },
      {
        question: "How is code quality verified before handover?",
        answer:
          "Every deliverable ships with typechecks, deterministic tests, latency or token benchmarks, runbooks, and full repository ownership."
      },
      {
        question: "How do I start a scoping call or technical review?",
        answer:
          "Email mail@prince.sh with your repository context, bottleneck, and timeline, or reach out at +91 80056 34678."
      }
    ],
    relatedWorkHref: "/work/open-source",
    relatedWorkLabel: "Verified OSS & Production Record",
    relatedInsightSlugs: ["litellm-50657-bedrock-stream-reset", "reachline-214976-kafka-benchmark"]
  },
  {
    slug: "website-and-ecommerce-development",
    code: "S9",
    shortTitle: "Website & E-Commerce",
    title: "Full-Stack Website & D2C E-Commerce Development",
    seoTitle: "Website Development & D2C E-Commerce Engineering | Prince Jain",
    description:
      "Custom Next.js 16, React 19, and Shopify websites, booking portals, Razorpay/HDFC payment integrations, and iOS/macOS companion apps built in Bengaluru for global clients.",
    primaryKeyword: "website development Bengaluru",
    category: "Web & E-Commerce",
    tldr:
      "Prince Jain builds high-speed websites, D2C e-commerce storefronts, and custom web applications using Next.js 16, React 19, TypeScript, Drizzle ORM, PostgreSQL, and Shopify. Across 20+ client websites (including Saroj Jain, Livetree, Fastrack Karting, BMW KUN Exclusive Bengaluru, and the archived Bigg Bounce booking portal) and 7 public Apple App Store apps, every build prioritizes Core Web Vitals, direct checkout conversion, and clean ownership.",
    deliverables: [
      "SSR and static-prerendered Next.js 16 / React 19 websites and custom marketing architectures",
      "D2C Shopify storefronts, custom headless catalogs, and native iOS shopping companion apps",
      "Direct Razorpay UPI, HDFC Bank, and webhook-reconciled checkout flows with zero aggregator tax",
      "ERPNext/Lekha inventory sync, WhatsApp order notifications, and full source-code handover"
    ],
    architectureSummary:
      "Slow, template-bloated sites drop mobile conversions and leak ad spend. Our builds ship clean semantic HTML, SSR/prerendered metadata, optimized WebP assets, and strict backend reconciliation across PostgreSQL, Redis, and Shopify APIs so pages load fast under paid social and search bursts.",
    tradeoffs: [
      "Custom Next.js + Drizzle/PostgreSQL stacks give full control over booking rules, GST invoicing, and Core Web Vitals, whereas Shopify fits rapid D2C catalog management with custom app extensions.",
      "Prerendering core commercial and product routes eliminates client-side hydration stalls for crawlers and mobile shoppers on 4G connections."
    ],
    proofRows: [
      evidenceById("client-websites"),
      evidenceById("venue-peak"),
      evidenceById("lekha-sync")
    ],
    faqs: [
      {
        question: "What kind of websites and web applications does Prince Jain build?",
        answer:
          "Prince Jain builds custom marketing websites, D2C e-commerce storefronts, timed booking portals, B2B product catalogs, and full-stack SaaS dashboards across Next.js 16, React 19, TypeScript, PostgreSQL, and Shopify, with 20+ live client sites shipped."
      },
      {
        question: "Can you integrate Indian payment gateways and shipping or ERP stacks?",
        answer:
          "Yes. Production builds include Razorpay UPI QR and Checkout, HDFC payment gateways, GST invoicing, Shopify APIs, ERPNext v16, and multi-warehouse inventory sync."
      },
      {
        question: "Do clients receive mobile apps alongside their web storefront?",
        answer:
          "When needed, native SwiftUI iOS and macOS apps can sync with your storefront or operations backend, backed by 7 publicly listed apps on the Apple App Store."
      },
      {
        question: "Do clients own the repository, domain, and hosting infrastructure?",
        answer:
          "Yes. Everything deploys on your own Vercel, AWS, GCP, or Linux VPS accounts with full Git repository and documentation handover."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Venue OS & Live Client Platforms",
    relatedInsightSlugs: ["lekha-nine-warehouse-sync-500ms", "booking-pos-gate-ledger-reconciliation"]
  },
  {
    slug: "growth-marketing-seo-geo",
    code: "S10",
    shortTitle: "Marketing, Ads & SEO/GEO",
    title: "Performance Marketing, Google/Meta Ads & Technical SEO/GEO",
    seoTitle: "Performance Marketing, Meta CAPI & SEO/GEO Services | Prince Jain",
    description:
      "Google Skillshop certified Search & Shopping ads, server-side Meta CAPI attribution (10.08x-10.97x ROAS), and technical SEO, GEO, and AEO engineering across 27 GSC properties.",
    primaryKeyword: "performance marketing Google Ads Meta CAPI consultant India",
    category: "Growth & Search",
    tldr:
      "Prince Jain engineers full-funnel acquisition combining Google Ads Search and AI-Powered Shopping campaigns (Skillshop IDs 204989454 and 204978416), server-side Meta Conversions API (CAPI) tracking (10.08x-10.97x Purchase ROAS, 3.08%-3.77% CTR, 1.3M+ impressions, 31k+ link clicks, and 667+ CAPI purchases), and technical SEO/GEO/AEO proven across a 27-property Google Search Console portfolio.",
    deliverables: [
      "Server-side Meta Conversions API (CAPI) deduplication paired with pixel events for clean ROAS attribution",
      "Google Ads Search and AI-Powered Shopping campaign architecture, feed hygiene, and negative-keyword pruning",
      "Technical SEO, GEO (Generative Engine Optimization), and AEO (JSON-LD graphs, SSR HTML, llms.txt, sitemaps)",
      "Google Search Console audit, crawl-budget cleanup, and internal-link topology optimization"
    ],
    architectureSummary:
      "Browser-only ad pixels drop 20% to 40% of mobile conversions due to iOS privacy restrictions and redirect delays, starving ad bidding algorithms of purchase signals. Wiring server-side Meta CAPI and Google Enhanced Conversions directly into backend payment webhooks fixes attribution, while SSR prerendering and verified schema graphs compound organic rankings across Google and AI search.",
    tradeoffs: [
      "Server-side CAPI requires clean backend event_id deduplication and webhook latency discipline, eliminating client-side pixel drops in return.",
      "Technical SEO and GEO/AEO compounding takes weeks of indexation discipline rather than instant paid clicks, so pairing both channels protects unit economics."
    ],
    proofRows: [
      evidenceById("meta-capi"),
      evidenceById("gsc-27-properties"),
      evidenceById("client-websites")
    ],
    faqs: [
      {
        question: "What results has Prince Jain achieved with Meta Ads and server-side CAPI?",
        answer:
          "On Bigg Bounce campaigns, server-side Meta CAPI attribution recorded 10.08x to 10.97x Purchase ROAS, 3.08% to 3.77% CTR, 1.3M+ impressions, 31k+ link clicks, and 667+ CAPI-attributed ticket purchases."
      },
      {
        question: "What SEO and Google Search Console scale backs this service?",
        answer:
          "Prince Jain manages a 27-property Google Search Console portfolio, recording 31.1k clicks, 98.2k impressions, 31.6% average CTR, and 3.2 average position on biggbounce.com (event archive) plus 201k impressions on sarojjain.com."
      },
      {
        question: "What is GEO and AEO optimization on a website?",
        answer:
          "Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) combine static SSR HTML, verified Schema.org JSON-LD entity graphs, FAQ blocks, clean canonicals, and machine-readable endpoints like llms.txt so search engines and AI assistants cite accurate facts."
      },
      {
        question: "Does Prince Jain hold verified Google Ads certifications?",
        answer:
          "Yes. He holds current Google Digital Academy (Skillshop) certifications for Google Ads Search (ID 204989454) and AI-Powered Shopping ads (ID 204978416), valid Dec 2026 to Dec 2027."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Bigg Bounce Funnel & Venue OS",
    relatedInsightSlugs: ["booking-pos-gate-ledger-reconciliation"]
  },
  {
    slug: "mobile-app-development",
    code: "S11",
    shortTitle: "Mobile App Development",
    title: "iOS, Android & Cross-Platform Mobile App Development",
    seoTitle: "Mobile App Development (iOS & Android) Bengaluru | Prince Jain",
    description:
      "Native SwiftUI iOS and macOS apps plus cross-platform Android builds backed by 7 public Apple App Store releases, payment gateways, and production APIs.",
    primaryKeyword: "mobile app development Bengaluru India",
    category: "Mobile Engineering",
    tldr:
      "Prince Jain builds production iOS, macOS, and Android apps with native SwiftUI or cross-platform React Native stacks connected to custom REST/GraphQL backends, Shopify storefronts, and Razorpay or Apple In-App Purchase flows. Seven public apps are live on the Apple App Store (developer ID 1882069954), including Saroj Jain: Indian Ethnic Wear (v2.0), File Converter: PDF Image Video (v1.1), FocusPing, Zero-Power Player, Stress Ninja: Slice & Relax, DeSpot, and BLANK Truth: Food & Nutrition.",
    deliverables: [
      "Native SwiftUI iOS/macOS apps or React Native cross-platform Android and iOS builds",
      "Storefront, booking, and ERP backend integration with offline caching and push alerts",
      "Apple In-App Purchase, Razorpay UPI, and subscription receipt verification",
      "App Store Connect and Google Play submission, privacy manifests, and release CI"
    ],
    architectureSummary:
      "Consumer apps stall when store rejections, sluggish lists, or fragile payment webhooks block launches. Shipping 7 public Apple App Store releases end-to-end provides working templates for App Review compliance, SwiftUI performance, media pipelines, and clean API contracts synced with web storefronts.",
    tradeoffs: [
      "Native SwiftUI delivers crisp Apple-platform performance and low binary footprint, while React Native shares UI logic when simultaneous iOS and Android shipping takes priority.",
      "Designing App Store privacy labels and billing flows from week one avoids late-stage review rejections."
    ],
    proofRows: [
      evidenceById("client-websites"),
      evidenceById("lekha-sync")
    ],
    faqs: [
      {
        question: "How many live mobile apps has Prince Jain shipped?",
        answer:
          "Seven public iOS and macOS apps are live under Apple App Store developer ID 1882069954, including Saroj Jain: Indian Ethnic Wear (v2.0), File Converter: PDF Image Video (v1.1), FocusPing, Zero-Power Player, Stress Ninja: Slice & Relax, DeSpot, and BLANK Truth: Food & Nutrition."
      },
      {
        question: "Can you build both the mobile app and its web admin or storefront?",
        answer:
          "Yes. Through Adelev8, mobile apps ship alongside Next.js 16 web apps, Shopify catalogs, ERPNext v16 backends, and PostgreSQL APIs from one shared specification."
      },
      {
        question: "Do you handle App Store Connect and Google Play submissions?",
        answer:
          "Yes, including provisioning profiles, screenshots, privacy manifests, test builds, review notes, and post-launch crash tracking."
      },
      {
        question: "Which payment options do the mobile apps support?",
        answer:
          "Apps integrate Apple In-App Purchases, StoreKit subscriptions, Razorpay UPI, and server-verified webhook receipts."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Live Client Platforms",
    relatedInsightSlugs: ["nextjs-16-d2c-storefronts-razorpay-checkout"]
  },
  {
    slug: "brand-creative-social-growth",
    code: "S12",
    shortTitle: "Brand & Creative Growth",
    title: "Brand Strategy, Commercial Films & Social Media Growth",
    seoTitle: "Brand Strategy, Creative Production & Social Media | Prince Jain",
    description:
      "Commercial brand production, 4K launch films, 700+ retail and paid-social assets, and Meta/YouTube creative testing delivered in Bengaluru through Adelev8.",
    primaryKeyword: "brand strategy creative production social media agency Bengaluru",
    category: "Creative & Social",
    tldr:
      "Prince Jain and Adelev8 combine brand positioning, commercial video production, paid-social creative systems, and channel growth inside one team. Production credits cover 700+ ad and retail assets and 4K launch films at adelev8.com/creatives for BMW KUN Exclusive Bengaluru, Mulveer Jewellers, Saroj Jain, and Bigg Bounce.",
    deliverables: [
      "Brand identity guidelines, visual systems, and high-contrast storefront art direction",
      "4K launch films, short-form Reels/Shorts pipelines, and product photography direction",
      "Paid-social ad creative matrices tested against real Meta CAPI Purchase ROAS signals",
      "Consistent leadership and brand channel systems across Instagram, YouTube, LinkedIn, and X"
    ],
    architectureSummary:
      "Creative teams separated from media buyers and engineers produce attractive videos that fail to convert inside ad auctions. Running creative production directly alongside CAPI attribution and landing-page optimization turns every shoot into testable ad variants tied to measurable CTR and purchase efficiency.",
    tradeoffs: [
      "Structured multi-hook creative batches raise upfront production discipline while cutting wasted media spend on fatigued ads.",
      "Tying brand assets to a single design system keeps retail packaging, web storefronts, and paid ads visually coherent."
    ],
    proofRows: [
      evidenceById("brand-creative"),
      evidenceById("meta-capi")
    ],
    faqs: [
      {
        question: "What creative and film production work backs this service?",
        answer:
          "Over 700 ad and retail assets plus 4K launch films are archived at adelev8.com/creatives across BMW KUN Exclusive Bengaluru, Mulveer Jewellers, Saroj Jain, and Bigg Bounce."
      },
      {
        question: "How does creative direction connect to paid acquisition results?",
        answer:
          "Hooks, product demos, and static ads are mapped directly to Meta CAPI and Google Ads conversion events so winning angles scale quickly."
      },
      {
        question: "Do you handle social media growth for D2C and B2B brands?",
        answer:
          "Yes, including short-form Instagram Reels, YouTube Shorts, LinkedIn thought-leadership pipelines, and landing-page alignment."
      },
      {
        question: "Are raw assets and brand files handed over to clients?",
        answer:
          "Yes. All master files, editable templates, and final exports transfer to the client upon milestone sign-off."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Bigg Bounce Funnel & Creative",
    relatedInsightSlugs: ["meta-capi-server-attribution-google-search-seo"]
  },
  {
    slug: "full-service-web-app-marketing",
    code: "S13",
    shortTitle: "Full-Service Contracts",
    title: "Full-Service Website, App, Marketing & AI Growth Contracts",
    seoTitle: "Full-Service Web, App & Marketing Agency Bengaluru | Prince Jain",
    description:
      "End-to-end delivery combining websites, mobile apps, Google/Meta Ads, SEO/GEO/AEO, brand creative, CRM/ERP, and AI automation under one Bengaluru team.",
    primaryKeyword: "full service web app development and marketing agency Bengaluru",
    category: "End-to-End Retainers",
    tldr:
      "Businesses tired of coordinating separate web developers, app contractors, ad agencies, and SEO consultants engage Prince Jain and Adelev8 under one unified contract. One engineering-led team ships the website, mobile app, payment backend, CRM/ERP, Google/Meta Ads, technical SEO/GEO/AEO, and creative assets with shared analytics and full repository ownership.",
    deliverables: [
      "Unified roadmap spanning website, mobile app, backend APIs, ERPNext/CRM, and payments",
      "Full-funnel Google Ads, Meta CAPI performance marketing, and technical SEO/GEO/AEO",
      "Ongoing brand creative production, conversion rate experiments, and analytics reporting",
      "Single point of engineering accountability, direct Git handover, and transparent SLAs"
    ],
    architectureSummary:
      "Splitting websites, apps, tracking pixels, and ad campaigns across four vendors guarantees attribution drift and finger-pointing. Building the storefront, server-side CAPI webhook, Search Console topology, and creative test matrix under one roof keeps page speed, conversion tracking, and ad bidding tightly aligned.",
    tradeoffs: [
      "A unified retainer replaces multi-vendor coordination overhead with one prioritized sprint backlog.",
      "Weekly shipping focuses on the highest-impact bottleneck across engineering, SEO, or paid acquisition rather than vanity decks."
    ],
    proofRows: [
      evidenceById("client-websites"),
      evidenceById("meta-capi"),
      evidenceById("gsc-27-properties")
    ],
    faqs: [
      {
        question: "What services fit inside a single full-service contract?",
        answer:
          "Contracts can combine custom websites, D2C storefronts, iOS and Android mobile apps, Google Ads and Meta CAPI marketing, technical SEO/GEO/AEO, brand creative, CRM/ERPNext setups, and AI automation."
      },
      {
        question: "Who executes the work on a full-service retainer?",
        answer:
          "Prince Jain leads engineering, attribution, and technical delivery alongside the Adelev8 team (5 to 10 specialists) in Bengaluru, serving Indian and global clients."
      },
      {
        question: "Do clients keep full ownership of domains, ad accounts, and code?",
        answer:
          "Yes. All source repositories, cloud servers, ad accounts, Search Console properties, and creative masters belong to the client."
      },
      {
        question: "How do we start scoping a website, app, and marketing contract?",
        answer:
          "Use the scoping builder at prince.sh/contact, email mail@prince.sh, or call/WhatsApp +91 80056 34678 with your goals and timeline."
      }
    ],
    relatedWorkHref: "/work/venue-os",
    relatedWorkLabel: "Venue OS & Full-Stack Proof",
    relatedInsightSlugs: ["nextjs-16-d2c-storefronts-razorpay-checkout", "meta-capi-server-attribution-google-search-seo"]
  }
];

export const HOME_FAQS: FaqEntry[] = [
  {
    question: "Who is Prince Jain (princejain756 / princejainai / princej.sh)?",
    answer:
      "Prince Jain is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru (Bangalore), India. He is known online as princejain756 on GitHub and npm, princejainai on LinkedIn, X, and YouTube, and princej.sh on Instagram."
  },
  {
    question: "Can I hire Prince Jain for website development, mobile apps, or e-commerce builds?",
    answer:
      "Yes. Prince Jain has shipped 20+ client websites, D2C Shopify storefronts, custom Next.js 16 + PostgreSQL booking systems, Razorpay UPI integrations, and 7 public Apple App Store apps. See /solutions/website-and-ecommerce-development, /solutions/mobile-app-development, or /contact."
  },
  {
    question: "Does Prince Jain handle Google Ads, Meta Ads, creative production, and SEO/GEO/AEO marketing?",
    answer:
      "Yes. He holds Google Ads Search (204989454) and AI-Powered Shopping (204978416) certifications, engineered server-side Meta CAPI campaigns delivering 10.08x-10.97x Purchase ROAS (1.3M+ impressions, 667+ CAPI purchases), oversees 700+ creative assets via Adelev8, and manages a 27-property Google Search Console portfolio."
  },
  {
    question: "What AI infrastructure and backend engineering systems has Prince Jain built?",
    answer:
      "Production work includes Adelev8 Venue OS (<180 ms QR gate anti-passback), Dwar for Bangalore Palace, four ERPNext v16 / Frappe stacks, PayProof AI (2nd Place Runner-Up at Infriqa DBO Challenge Edition 1, 4.20/5 across 900+ participants), REACHLINE Kafka telemetry (Top 10 Official Showcase at Configure 2026), 26 npm AI/MCP CLIs, and 55 merged upstream PRs across 25 external repositories."
  },
  {
    question: "How do I contact or scope a project with Prince Jain?",
    answer:
      "Visit /contact to build a structured project brief, email mail@prince.sh, or reach out by phone or WhatsApp at +91 80056 34678."
  }
];

export const PHOTOS_PAGE_DATA = {
  seoTitle: "Official Photos, Press Kit & Identity | Prince Jain",
  description:
    "Download verified high-resolution photos, IPTC-tagged press headshots, speaking clippings, and copy-ready bios for Prince Jain, Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru.",
  h1: "Official Photos, Press Kit & Identity: Prince Jain",
  leadParagraph:
    "Canonical portraits, verified newspaper clippings, entity disambiguation facts, and copy-ready bios for Prince Jain (princejain756, princejainai, princej.sh), Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. All JPEG downloads carry embedded IPTC, XMP, and EXIF attribution metadata.",
  bios: [
    {
      label: "Short Bio (1 sentence)",
      text: "Prince Jain is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India, shipping client websites, mobile apps, performance marketing and SEO/GEO systems, and open-source AI tooling.",
    },
    {
      label: "Medium Bio (1 paragraph)",
      text: "Prince Jain (princejain756 on GitHub, npm, and Dev.to; princejainai on LinkedIn, X, YouTube, Peerlist, and Hashnode; princej.sh on Instagram) is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. He placed 2nd Runner-Up (4.20/5) out of 900+ participants at the Infriqa Design. Build. Operate. Challenge Edition 1 (PayProof AI), earned a Top 10 Official Showcase at Configure 2026 (REACHLINE), and has shipped 20+ client websites and D2C storefronts, 7 public Apple App Store apps, server-side Meta CAPI and Google Ads systems (10.08x-10.97x Purchase ROAS) across 27 Google Search Console properties, four ERPNext/Frappe deployments, Adelev8 Venue OS (sub-180 ms QR gate anti-passback), 26 published npm CLIs, and 55 merged upstream pull requests across 25 external repositories.",
    },
    {
      label: "Speaker / Press Bio",
      text: "Prince Jain is a Bengaluru-based Full-Stack & AI Systems Engineer at Adelev8 and B.Tech CS (AI) graduate of Jain (Deemed-to-be University) (2023). He writes technical notes on Medium (@prince.sh) and Dev.to, publishes developer CLIs on npm, maintains 7 public apps on the Apple App Store, and speaks on applied AI automation, production web engineering, and search visibility for businesses. Featured by Rajasthan Patrika and Maru Rajasthan in June 2026.",
    },
  ],
  disambiguation: [
    { label: "Canonical Name", value: "Prince Jain" },
    { label: "Verified Handles", value: "princejain756 (GitHub/npm/Dev.to), princejainai (LinkedIn/X/YouTube/Peerlist/Hashnode), princej.sh (Instagram)" },
    { label: "Current Role", value: "Full-Stack & AI Systems Engineer" },
    { label: "Organization", value: "Adelev8 (https://adelev8.com/)" },
    { label: "Location", value: "Bengaluru (Bangalore), Karnataka, India" },
    { label: "Education", value: "Jain (Deemed-to-be University), B.Tech CS (AI), 2019 to 2023" },
    { label: "Official Website", value: "https://www.prince.sh/" },
    { label: "Direct Contact", value: "mail@prince.sh · +91 80056 34678" },
  ],
  faqs: [
    {
      question: "Which photo should press, podcasts, and directories use for Prince Jain?",
      answer:
        "Use the canonical 1000x1000 studio headshot at prince.sh/media/prince-jain-full-stack-ai-engineer-bengaluru.jpg (or .webp). It embeds IPTC/XMP creator, credit, and copyright metadata pointing to https://www.prince.sh/photos."
    },
    {
      question: "How is Prince Jain of prince.sh distinguished from other professionals named Prince Jain?",
      answer:
        "This profile identifies Prince Jain, Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru (Bangalore), India, B.Tech CS (AI) graduate of Jain (Deemed-to-be University), reachable at prince.sh, github.com/princejain756, and linkedin.com/in/princejainai."
    },
    {
      question: "May conference organizers and news outlets republish these portraits?",
      answer:
        "Yes, with attribution to Prince Jain and a link to https://www.prince.sh/."
    },
    {
      question: "Where are Prince Jain's full service scopes and credentials listed?",
      answer:
        "Service scopes live at prince.sh/solutions, verified credentials and open-source records live at prince.sh/about and prince.sh/evidence, and project inquiries go through prince.sh/contact."
    }
  ] as FaqEntry[],
};

export const CONTACT_PAGE_DATA = {
  seoTitle: "Contact & Hire Prince Jain | Websites, Apps, Marketing & AI Systems",
  description:
    "Contact Prince Jain in Bengaluru for website and mobile app development, D2C e-commerce, Google/Meta Ads, technical SEO/GEO/AEO, brand creative, AI infrastructure, or full-service contracts.",
  h1: "Contact & Hire Prince Jain",
  leadParagraph:
    "Scope a website build, iOS/Android mobile app, D2C e-commerce platform, Google/Meta Ads and SEO/GEO engagement, brand creative package, venue ticketing or ERPNext system, or full-service engineering and marketing retainer directly with Prince Jain in Bengaluru (serving global remote teams).",
  faqs: [
    {
      question: "What project scopes can we start via /contact?",
      answer:
        "You can scope full-stack websites and D2C storefronts, iOS and Android mobile apps, Google/Meta Ads and technical SEO/GEO, brand creative and social media growth, MCP/AI agent reliability audits, self-hosted AI gateways, venue ticketing/POS/ERPNext systems, or full-service retainers."
    },
    {
      question: "How fast does Prince Jain respond to project inquiries?",
      answer:
        "Direct inquiries sent to mail@prince.sh or +91 80056 34678 typically receive a scoping reply within one business day across IST, UK/EU, US, and Singapore timezones."
    },
    {
      question: "Are engagements available on Upwork or direct contract?",
      answer:
        "Yes. Both direct contracting via Adelev8/Prince Jain and verified Upwork project catalogs are supported."
    }
  ] as FaqEntry[]
};
