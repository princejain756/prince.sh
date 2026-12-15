export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ProofRow {
  metric: string;
  measured: string;
  boundary: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface SolutionSpec {
  slug: string;
  code: string;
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
  relatedWorkHref: "/work/venue-os" | "/work/reachline" | "/work/open-source";
  relatedWorkLabel: string;
  relatedInsightSlugs: string[];
}

export const ENTITY_IDENTITY = {
  name: "Prince Jain",
  alternateName: "princejain756",
  jobTitle: "Full-Stack & AI Systems Engineer",
  organizationName: "Adelev8",
  organizationUrl: "https://adelev8.com/",
  city: "Bengaluru",
  region: "Karnataka",
  country: "India",
  email: "mail@prince.sh",
  phone: "+91 80056 34678",
  canonicalOrigin: "https://www.prince.sh",
  portraitUrl: "https://www.prince.sh/media/prince-portrait.webp",
  canonicalBio:
    "Prince Jain is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. His production work spans Adelev8 Venue OS (sub-180 ms QR turnstiles, touch kiosks, and POS), Dwar for Mysore Palace, four ERPNext and Frappe deployments, real-time Kafka telemetry at REACHLINE, self-hosted 17-provider AI gateway infrastructure, 48+ merged upstream open-source pull requests, and 17 published npm developer CLIs.",
  sameAs: [
    "https://github.com/princejain756",
    "https://www.linkedin.com/in/princejainai/",
    "https://www.npmjs.com/~princejain756",
    "https://medium.com/@prince.sh",
    "https://dev.to/princejain756",
    "https://www.youtube.com/@princejain756",
    "https://x.com/princejain756",
    "https://apps.apple.com/us/developer/prince-jain/id1882069954",
    "https://princejain756.github.io",
    "https://w.prince.sh"
  ] as string[],
  knowsAbout: [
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

export const ABOUT_PAGE_DATA = {
  seoTitle: "About Prince Jain | Full-Stack & AI Systems Engineer",
  description:
    "Prince Jain is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India. Verified production systems, 48+ merged upstream OSS PRs, and 17 npm tools.",
  h1: "About Prince Jain",
  leadParagraph:
    "Prince Jain is a Full-Stack & AI Systems Engineer based in Bengaluru, India. At Adelev8, he builds venue ticketing, QR turnstile entry, retail ERPNext stacks, and self-hosted AI infrastructure. His public engineering record includes 48+ merged upstream pull requests across LiteLLM, Arize Phoenix, Apache DataFusion, Apache Arrow, LanceDB, and reqwest, plus 17 npm developer tools under github.com/princejain756.",
  highlights: [
    { label: "Location & Affiliation", value: "Bengaluru, India · Adelev8" },
    { label: "Upstream Open Source", value: "49 merged PRs across 23 repositories" },
    { label: "Developer Tooling", value: "17 npm CLIs · 1,774 downloads in 30 days" },
    { label: "Configure 2026 (Bosch x Zeliot)", value: "Top 10 Showcase (condense-io/reachline) · 11 ms p50" },
    { label: "Education", value: "B.Tech CS (AI), Jain University, 2023 (8.4 CGPA)" },
    { label: "Publishing & Apps", value: "7 public App Store apps · 8 KDP titles · 108+ Medium essays" }
  ],
  timeline: [
    {
      period: "Jul 2025 to Present",
      role: "Full-Stack Software Engineer",
      org: "Adelev8",
      detail:
        "Built Adelev8 Venue OS (kiosks, counter POS, ESC/POS printing, and <180 ms QR gate anti-passback at Bigg Bounce), Dwar for Mysore Palace (Next.js 16, React 19, Drizzle ORM, PostgreSQL), Lekha stock sync (<500 ms across 9 warehouses), and four ERPNext/Frappe deployments."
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
        "Built commerce infrastructure, an iOS App Store shopping app, an internal VTON diffusion pipeline, and structural SEO and Meta CAPI attribution systems."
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
      role: "Writer (Independent Contractor)",
      org: "Mercor",
      detail:
        "Authored domain evaluation tasks, rubric checks, and technical writing signals for AI training workflows."
    },
    {
      period: "Mar 2026 to Present",
      role: "Technical Creator & Host",
      org: "YouTube (@princejain756)",
      detail:
        "Produced 59 technical demos and systems breakdowns covering AI agent reliability, QNX 8.0 safety controllers, Kafka telemetry, and ERP lock protection."
    }
  ],
  faqs: [
    {
      question: "Who is Prince Jain at prince.sh?",
      answer:
        "Prince Jain is a Full-Stack & AI Systems Engineer at Adelev8 in Bengaluru, India (B.Tech CS AI, Jain University 2023). He maintains 17 open-source npm CLIs under princejain756 and ships production venue ticketing, ERPNext, Kafka, and self-hosted AI gateway systems."
    },
    {
      question: "What systems has Prince Jain shipped in production?",
      answer:
        "He architected Adelev8 Venue OS powering Bigg Bounce in Bengaluru (under 180 ms QR gate anti-passback, 994 peak-day tickets, 937 same-day check-ins), Dwar for Mysore Palace, four ERPNext/Frappe stacks, Lekha multi-warehouse inventory sync, and REACHLINE Kafka telemetry (Top 10 official showcase at Configure 2026, condense-io/reachline)."
    },
    {
      question: "Where can engineers verify Prince Jain's open-source code?",
      answer:
        "All public repositories, upstream pull requests, and CLI packages live at github.com/princejain756, npmjs.com/~princejain756, and prince.sh/work/open-source, with merged fixes in BerriAI/litellm, Arize-ai/phoenix, apache/datafusion, apache/arrow-rs, lancedb, servo/rust-url, tokio-rs/bytes, and seanmonstar/reqwest."
    },
    {
      question: "How can companies hire or contact Prince Jain?",
      answer:
        "Direct engineering and consulting inquiries go to mail@prince.sh or +91 80056 34678, with scoped engagements listed at prince.sh/solutions."
    }
  ] as FaqEntry[]
};

export const EVIDENCE_ROWS: ProofRow[] = [
  {
    metric: "Adelev8 Venue OS QR Gate Check",
    measured: "< 180 ms",
    boundary: "SHA-256 QR token check and atomic PostgreSQL row lock on Pass BB-948201 at Bigg Bounce (30,000 sq ft, Bengaluru).",
    sourceLabel: "Venue OS Case Study",
    sourceUrl: "https://www.prince.sh/work/venue-os"
  },
  {
    metric: "Venue OS Peak Throughput",
    measured: "994 tickets / 937 gate check-ins",
    boundary: "Single-day peak alongside 10,238 settled transactions, 3,526 online bookings, and 7,116 counter POS orders tracked in separate ledgers.",
    sourceLabel: "Live Ops Sandbox",
    sourceUrl: "https://panel.adelev8.com/ops/sandbox"
  },
  {
    metric: "REACHLINE Kafka Telemetry",
    measured: "214,976 msgs · 11 ms p50 / 18 ms p95",
    boundary: "Zeliot Condense x Bosch MPS Configure 2026 (Top 10 Showcase, condense-io/reachline): 5/10 Dockerized connectors, 6 topics, 411/411 Kenworth T660 CAN windows, 0 mismatches, 0 restart duplicates.",
    sourceLabel: "REACHLINE Case Study",
    sourceUrl: "https://www.prince.sh/work/reachline"
  },
  {
    metric: "ctxvitals Agent Context Audit",
    measured: "138,940 pre-turn tokens",
    boundary: "Measured across 886 installed skills and 14 MCP servers prior to turn 1 using npx ctxvitals.",
    sourceLabel: "ctxvitals on GitHub",
    sourceUrl: "https://github.com/princejain756/ctxvitals"
  },
  {
    metric: "Lekha Multi-Warehouse Sync",
    measured: "< 500 ms lock across 9 warehouses",
    boundary: "Node.js synchronization engine tracking 1,001 active retail SKUs at My Toy Tree.",
    sourceLabel: "Lekha ERP Live",
    sourceUrl: "https://lekha.adelev8.com"
  },
  {
    metric: "Four ERPNext & Frappe Stacks",
    measured: "4 production instances",
    boundary: "Meghdoot Textiles, Maninfini Trends, MyToyTree (ERPNext v16 + MariaDB + POS + self-hosted mail), and Saroj Jain CRM.",
    sourceLabel: "MyToyTree ERP Instance",
    sourceUrl: "https://erp.mytoytree.com"
  },
  {
    metric: "Self-Hosted Multi-Provider AI Gateway",
    measured: "17 upstream providers · 5 Linux VPS nodes",
    boundary: "OpenAI-compatible routing with SQLite prompt cache, 60s circuit breakers, Phoenix OTLP traces, Qdrant, Meilisearch, Crawl4AI, and Kokoro TTS.",
    sourceLabel: "AI Gateway Solution",
    sourceUrl: "https://www.prince.sh/solutions/self-hosted-ai-gateway"
  },
  {
    metric: "Upstream Open-Source PRs",
    measured: "48+ merged PRs across 21+ repositories",
    boundary: "Merged code in litellm, Arize Phoenix, DataFusion, Arrow Rust, LanceDB, rust-url, tokio-rs/bytes, reqwest, oxc, petgraph, SQLAlchemy, and Ginkgo.",
    sourceLabel: "Open Source Dossier",
    sourceUrl: "https://www.prince.sh/work/open-source"
  },
  {
    metric: "Published npm Developer CLIs",
    measured: "17 packages · 3,812 downloads / 30d",
    boundary: "Zero-dependency diagnostics including ctxvitals, compactsim, loopbrake, canimcp, mcp-bouncer, mcp-tax, agent-trials, ruleherd, and slopsieve.",
    sourceLabel: "npm Profile",
    sourceUrl: "https://www.npmjs.com/~princejain756"
  },
  {
    metric: "FinBERT ONNX Inference Engine",
    measured: "7.60 ms per headline",
    boundary: "Self-hosted ONNX runtime sentiment engine in Quantiti research pipeline.",
    sourceLabel: "Quantiti Showcase",
    sourceUrl: "https://quantiti.prince.sh"
  }
];

export const SOLUTIONS_DATA: SolutionSpec[] = [
  {
    slug: "mcp-reliability-audit",
    code: "S1",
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
      EVIDENCE_ROWS[3],
      EVIDENCE_ROWS[8],
      EVIDENCE_ROWS[7]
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
          "Most single-product MCP and agent stacks receive the ranked findings report, patched schemas, and CI regression harness within 5 business days."
      }
    ],
    relatedWorkHref: "/work/open-source",
    relatedWorkLabel: "Open Source & MCP CLIs",
    relatedInsightSlugs: ["ctxvitals-138940-token-context-audit"]
  },
  {
    slug: "self-hosted-ai-gateway",
    code: "S2",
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
      EVIDENCE_ROWS[6],
      EVIDENCE_ROWS[7]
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
      EVIDENCE_ROWS[0],
      EVIDENCE_ROWS[1]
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
      EVIDENCE_ROWS[4],
      EVIDENCE_ROWS[5]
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
      EVIDENCE_ROWS[2],
      EVIDENCE_ROWS[7]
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
      EVIDENCE_ROWS[6],
      EVIDENCE_ROWS[5],
      EVIDENCE_ROWS[7]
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
      EVIDENCE_ROWS[1],
      EVIDENCE_ROWS[0]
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
    title: "Fractional & Contract Senior AI Systems Engineering",
    seoTitle: "Hire Fractional AI & Full-Stack Systems Engineer | Prince Jain",
    description:
      "Engage Prince Jain (Bengaluru, global remote) for bounded architecture, production AI agents, full-stack TypeScript/Python/Rust systems, and infrastructure delivery.",
    primaryKeyword: "hire fractional AI systems engineer",
    category: "Engineering Advisory",
    tldr:
      "Teams engage Prince Jain as a fractional or contract Full-Stack & AI Systems Engineer to ship production systems directly rather than produce slide decks. Based in Bengaluru and working across global timezones, he brings verified production delivery across Venue OS, ERPNext, Kafka telemetry, self-hosted AI gateways, and 48+ merged upstream OSS PRs.",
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
      EVIDENCE_ROWS[7],
      EVIDENCE_ROWS[2],
      EVIDENCE_ROWS[0]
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
  }
];
