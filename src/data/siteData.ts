export interface ProofItem {
  number: string;
  label: string;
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

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
}

export const SITE_META = {
  name: "Prince Jain",
  role: "Full-Stack & AI Systems Engineer",
  context: "Adelev8, Bengaluru, India",
  pitch:
    "I build software that runs venues, processes vehicle telemetry, and supports AI developer tools.",
  email: "mail@prince.sh",
  phone: "+91 80056 34678",
  resumePath: "/Prince-Jain-Resume.pdf",
  githubUrl: "https://github.com/princejain756",
  linkedinUrl: "https://www.linkedin.com/in/princejainai/",
  xUrl: "https://x.com/princejain756",
  youtubeUrl: "https://www.youtube.com/@princejain756",
  mediumUrl: "https://medium.com/@prince.sh",
  devtoUrl: "https://dev.to/princejain756",
  npmUrl: "https://www.npmjs.com/~princejain756",
  dossierUrl: "https://princejain756.github.io",
  legacyPortfolioUrl: "https://w.prince.sh/website",
  operatingSiteUrl: "https://w.prince.sh",
  appStoreDevUrl: "https://apps.apple.com/us/developer/prince-jain/id1882069954",
  agensiUrl: "https://www.agensi.io",
  metricsDate: "Verified metrics as of 2026-12-06",
} as const;

export const PROOF_INDEX: ProofItem[] = [
  {
    number: "01",
    label: "Adelev8 Venue OS",
    proof: "QR gate check < 180 ms (token verify + DB entry lock)",
    href: "/work/venue-os",
  },
  {
    number: "02",
    label: "REACHLINE",
    proof: "18 ms p95 Kafka pipeline (214,976 simulated msgs)",
    href: "/work/reachline",
  },
  {
    number: "03",
    label: "Upstream Open Source",
    proof: "47 merged PRs across 21 external repositories",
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
    provenance: "Live production storefront (biggbounce.com)",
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

export const FEATURED_PRS: UpstreamPR[] = [
  {
    repo: "BerriAI/litellm",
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
    number: 18220,
    title: "fix(datasets): stop running experiments when deleting a dataset",
    stars: "12.5k",
    mergedUtc: "2026-12-01",
    causeAndFix:
      "Stopped active experiments before cascade deletion in the shared dataset cleanup path and caught runs started concurrently during removal.",
    url: "https://github.com/Arize-ai/phoenix/pull/18220",
  },
  {
    repo: "tokio-rs/bytes",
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
    number: 28008,
    title: "fix(linter/eslint/prefer-const): skip fixers if any declarator is reassigned",
    stars: "23.8k",
    mergedUtc: "2026-10-21",
    causeAndFix:
      "Checked every declarator in a multi-binding statement before offering the prefer-const autofix rather than reading only the final binding.",
    url: "https://github.com/oxc-project/oxc/pull/28008",
  },
  {
    repo: "petgraph/petgraph",
    number: 1066,
    title: "feat(visit): expose is_reversed and unreversed accessors on MaybeReversedEdgeReference",
    stars: "4.1k",
    mergedUtc: "2026-11-29",
    causeAndFix:
      "Exposed edge orientation and original-reference accessors on the undirected graph adapter wrapper.",
    url: "https://github.com/petgraph/petgraph/pull/1066",
  },
  {
    repo: "apache/arrow-rs",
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
    number: 13710,
    title: "Fix Any overloads for inspect() raiseerr handling (merged via Gerrit 7122)",
    stars: "12.3k",
    mergedUtc: "Gerrit 7122",
    causeAndFix:
      "Prioritized the literal-true overload so default inspect() calls no longer look nullable to static type checkers.",
    url: "https://github.com/sqlalchemy/sqlalchemy/pull/13710",
  },
];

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

export const VIDEO_DEMOS: VideoDemo[] = [
  {
    id: "Goedkk9zhSo",
    title: "REACHLINE: Configure 2026 Pitch Demo",
    subtitle: "Kafka, Condense, Bosch MPS",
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
    subtitle: "QNX 8.0, C, Control Barrier Functions",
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
    subtitle: "Vertex AI Gemini Live, ADK, ERPNext",
    summary:
      "Shows barge-in Hinglish voice receiving paired with Model Armor guardrails and idempotent 409 conflict locks against ERPNext v16.",
    poster: "/posters/Y9OdrxT6xio.webp",
    youtubeUrl: "https://www.youtube.com/watch?v=Y9OdrxT6xio",
    liveUrl: "https://dockpilot.adelev8.com",
    liveLabel: "Open DockPilot",
  },
];

export const PRIMARY_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer",
    organization: "Adelev8",
    period: "Jul 2025 to Present",
    location: "Bengaluru, India",
    summary:
      "Architected Adelev8 Venue OS (direct ticketing, touch kiosks, cashier POS, ESC/POS printing, and <180 ms QR anti-passback turnstiles at Bigg Bounce), building the Dwar Mysore Palace booking and operations platform, and operating a five-node Linux server fleet.",
  },
  {
    role: "Quantitative Software Engineer",
    organization: "Quantiti",
    period: "May 2024 to Present",
    summary:
      "Built live brokerage order-routing software to Zerodha Kite across MCX, equity, and F&O sleeves with automated kill-switches, reconciliation, per-fill slippage tracking, self-hosted FinBERT ONNX sentiment, and ephemeral GPU Optuna research on Kaggle and Vast.ai.",
  },
  {
    role: "Growth Systems Engineer (Consulting)",
    organization: "Saroj Jain",
    period: "Jun 2025 to Present",
    summary:
      "Built the D2C commerce stack, shipped the Saroj Jain iOS app on the Apple App Store, and deployed an eight-service self-hosted CRM plus internal diffusion try-on tooling.",
  },
  {
    role: "Software Engineer & Platform Consultant",
    organization: "Maninfini Automation",
    period: "Jul 2025 to Present",
    summary:
      "Delivered Tesseract OCR document pipelines, voice-to-text training tools, and B2B automation workflows for pharma, jewelry, and textile clients; led practical AI sessions for enterprise groups.",
  },
];

export const ADDITIONAL_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Writer (Contract)",
    organization: "Mercor",
    period: "Oct 2026 to Present",
    summary: "Contributed structured writing and evaluation signals for AI model training.",
  },
  {
    role: "Technical Creator & Host",
    organization: "YouTube (@princejain756)",
    period: "Mar 2026 to Present",
    summary:
      "Published 47 technical walkthroughs (1.2K subscribers, 6,926 views) covering distributed systems, QNX safety monitors, Kafka telemetry, and agent reliability.",
  },
  {
    role: "AI & Operations Manager",
    organization: "Meghdoot Textiles",
    period: "Jul 2025 to Dec 2025",
    summary:
      "Built custom CRM, ERP, and HRMS pipelines, mentored an HR lead, and automated retailer WhatsApp workflows.",
  },
  {
    role: "Data Scientist / ML Engineer (Intern)",
    organization: "Wipro",
    period: "Dec 2023 to Jan 2024",
    summary: "Trained regression and classification models; named Top Performer in the final month.",
  },
  {
    role: "Consultant (Intern)",
    organization: "Scaler",
    period: "Aug 2023 to Sep 2023",
    summary: "Advised software engineering candidates on career transitions (#2 Best Performer in CSAT).",
  },
  {
    role: "Operations & Data Analyst",
    organization: "HDKK",
    period: "Aug 2018 to Jan 2023",
    summary: "Built distribution forecasting models (87% accuracy) and MongoDB storage pipelines.",
  },
];

export const APP_STORE_APPS = [
  {
    name: "Saroj Jain: Indian Ethnic Wear",
    version: "v2.0",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/saroj-jain-indian-ethnic-wear/id6762641871",
  },
  {
    name: "File Converter: PDF Image Video",
    version: "v1.1",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/file-converter-pdf-image-video/id6764447378",
  },
  {
    name: "Stress Ninja: Slice & Relax",
    version: "v1.1",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/stress-ninja-slice-relax/id6821326075",
  },
  {
    name: "FocusPing",
    version: "v1.0",
    platform: "iOS",
    url: "https://apps.apple.com/us/app/focusping/id6780233586",
  },
  {
    name: "Zero-Power Player",
    version: "v1.0",
    platform: "macOS & iOS",
    url: "https://apps.apple.com/us/app/zero-power-player/id6816212859?mt=12",
  },
  {
    name: "DeSpot",
    version: "v0.1.0",
    platform: "macOS",
    url: "https://apps.apple.com/us/app/despot/id6822864997?mt=12",
  },
];

export const CLIENT_PLATFORMS = [
  { name: "Bigg Bounce", url: "https://biggbounce.com" },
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
    name: "AI & Operations Head Certification",
    issuer: "micro1",
    code: "Verified",
    url: "",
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
