# Worker 5: 90-Day Editorial Calendar and Quality Gate

Prepared for: `https://www.prince.sh`

Date: 2026-12-09

Target worker host: `31.97.202.108`

## Executive decision

The publishing engine should produce production teardowns, not generic search articles. Each post gets one verified system, one failure mode, one measured result, one code or architecture block, and one commercial next step.

The calendar contains 45 topics. Five are P0 seed articles, 16 are P1, and 24 are P2. Thirty-nine topics fill the 13-week Monday, Wednesday, Friday schedule. Six stay in reserve for replacements, refreshes, or a later quarter.

The eight commercial pillars are:

1. `/solutions/mcp-reliability-audit`
2. `/solutions/self-hosted-ai-gateway`
3. `/solutions/venue-ticketing-pos`
4. `/solutions/erpnext-retail-inventory`
5. `/solutions/kafka-telemetry-pipelines`
6. `/solutions/production-rag-voice-copilots`
7. `/solutions/atomic-booking-razorpay`
8. `/solutions/fractional-ai-systems-engineer`

Pillar 8 uses `/hire-prince-jain` as its final conversion action. The solutions page carries the proof and engagement model. The hire page carries availability, fit criteria, and contact.

Automation is safe only when the model writes from a locked evidence pack and a deterministic gate can reject every unsupported claim. The engine described below does that. It does not browse during generation, invent citations, or publish after a governance failure.

## Evidence boundary

This plan uses live evidence supplied for the task and files read from the local site source. Operational counts and timings are treated as verified claims from those sources. No keyword volume forecast is included because no keyword-tool export was supplied for these exact terms.

The current Vite site has no server-side rendering. The crawler still sees an empty application shell on React routes. New articles therefore need static HTML output at build time. This editorial worker owns the JSON and Markdown contract. The prerender worker owns the site build integration.

The current `public/insights` directory contains 828 legacy HTML pages. The new engine must never link to that collection. New article URLs use clean paths under `/insights/<slug>`, not the legacy `.html` pattern.

The engine must not publish until the legacy fashion cluster and the polluted city-doorway pages are removed from the new crawl graph. Publishing clean articles beside 590 bridal reviews sends conflicting topical signals and wastes crawl budget.

## Editorial thesis

Every article should answer a buyer question before it tells a story.

The opening paragraph should state the failure, the system, the measured result, and who should care. The rest of the article should show how the result was produced and where the design breaks. The last section should link to the matching solution page with a specific reason to continue.

Each article must satisfy these editorial rules:

1. It names one real system or one real upstream change.
2. It includes one measured result from the evidence pack.
3. It explains one failure mode that a buyer can recognize in their own system.
4. It includes one benchmark table with at least three rows.
5. It includes one code, query, configuration, or architecture block.
6. It answers at least three likely buyer questions.
7. It cites at least two external primary sources.
8. It links to at least two internal proof or service pages.
9. It uses the exact entity string `Prince Jain` at least three times, including once in the first 180 words.
10. It never uses client revenue figures or executive-title positioning.

The article voice should be direct and technical. Use first person only for observations Prince Jain actually made. Use third person when the evidence is a public system, repository, pull request, or benchmark.

## Topic inventory

Priority labels mean:

- P0: publish first because the proof is strongest and the buyer pain is clearest.
- P1: strong diagnostic page for a named pillar.
- P2: supporting depth, comparison, or open-source credibility page.

### P0 seed articles

1. **P0, S1. The 138,940-Token Context Bill: How `ctxvitals` Finds Hidden MCP Cost.** Slug: `ctxvitals-138940-token-context-audit`. Proof anchor: `ctxvitals` measures token cost across MCP servers, skills, and rule files and grades the result A to F. Primary query: `MCP context bloat audit`.
2. **P0, S3. A 180 ms QR Gate: SHA-256 Tokens, Anti-Passback Locks, and the Repeat Scan.** Slug: `qr-gate-180ms-anti-passback`. Proof anchor: Adelev8 Venue OS verifies and locks admission in under 180 ms, rejects repeat scans, and reached 937 same-day gate check-ins. Primary query: `anti passback QR ticketing system`.
3. **P0, S4. Nine Warehouses Under 500 ms: The Sync Model Behind Lekha Retail ERP.** Slug: `lekha-nine-warehouse-sync-500ms`. Proof anchor: Lekha syncs 1,001 active SKUs across nine warehouses under 500 ms, with 1,826 catalog items and 14 operating departments. Primary query: `ERPNext multi warehouse inventory setup`.
4. **P0, S2. LiteLLM PR 50657: Why an Aborted Bedrock Stream Kept the Upstream Connection Open.** Slug: `litellm-50657-bedrock-stream-reset`. Proof anchor: merged `BerriAI/litellm` PR 50657 passes the response handle through the Bedrock Invoke iterator so early stream closure resets the byte source and connection. Primary query: `LiteLLM multi provider fallback setup`.
5. **P0, S5. 214,976 Kafka Messages at 11 ms p50: Inside the REACHLINE Benchmark.** Slug: `reachline-214976-kafka-benchmark`. Proof anchor: REACHLINE processed 214,976 Kafka messages at 11 ms p50 and 18 ms p95, with zero duplicate orders after a Kubernetes pod restart. Primary query: `Kafka telemetry pipeline consultant`.

### Pillar 1: MCP and agent reliability

6. **P1, S1. `canimcp` and the MCP Schema Quirks That Break One Client but Not Another.** Slug: `canimcp-client-schema-quirks`. Proof anchor: `canimcp` checks MCP server schemas against known client compatibility quirks. Primary query: `MCP tool schema compatibility audit`.
7. **P1, S1. `loopbrake`: Detecting the Repeated Edit and Tool Error Loop Before It Burns the Run.** Slug: `loopbrake-repeated-tool-errors`. Proof anchor: `loopbrake` detects repeated agent edits and tool errors and emits hooks to break loops. Primary query: `AI agent loop debugging service`.
8. **P2, S1. `compactsim`: Replaying Context Compaction Policies Before You Lose the Thread.** Slug: `compactsim-context-compaction-replay`. Proof anchor: `compactsim` profiles session logs and replays context compaction policies offline. Primary query: `AI agent context compaction tool`.
9. **P2, S1. `mcp-bouncer`: Per-Tool Allowlists, SSRF Guards, and Rate Limits for stdio MCP.** Slug: `mcp-bouncer-stdio-ssrf-allowlists`. Proof anchor: `mcp-bouncer` enforces per-tool allowlists, SSRF guards, and rate limits for stdio MCP servers. Primary query: `MCP security review service`.
10. **P2, S1. `repotrap`: Prompt Injection and Invisible Unicode Hidden in Repository Context.** Slug: `repotrap-invisible-unicode-prompt-injection`. Proof anchor: `repotrap` scans repositories and agent configs for prompt injection, invisible Unicode, and execution traps. Primary query: `MCP prompt injection audit`.

### Pillar 2: Self-hosted AI gateway

11. **P1, S2. Seventeen Providers, One Gateway: Failover Rules That Do Not Multiply Outages.** Slug: `17-provider-ai-gateway-failover`. Proof anchor: `ai.prince.sh` runs a self-hosted 17-provider gateway with Kokoro TTS and Phoenix OTLP traces. Primary query: `self hosted LLM gateway consultant`.
12. **P1, S2. Phoenix PR 17746: Why a Span Query Limit Returned the Wrong Traces.** Slug: `phoenix-17746-span-order-limit`. Proof anchor: `Arize-ai/phoenix` PR 17746 orders SpanQuery projections newest-first before applying the limit, with span ID and element position as tie breakers. Primary query: `AI gateway observability OpenTelemetry`.
13. **P2, S2. Coding Agents, vLLM, LiteLLM, Modal: A Private Coding Agent Route With a Real Fallback.** Slug: `coding-agent-vllm-litellm-modal-routing`. Proof anchor: the operating stack includes a self-hosted gateway, coding-agent CLI routers, vLLM, and Modal GPU paths. Primary query: `self hosted coding agent gateway`.
14. **P2, S2. `reqwest` PR 3118: A Read Timeout That Started One Frame Too Early.** Slug: `reqwest-3118-stream-read-timeout`. Proof anchor: `seanmonstar/reqwest` PR 3118 moves the per-frame read timeout start to the first poll of the next frame. Primary query: `LLM stream timeout debugging`.

### Pillar 3: Venue ticketing and POS

15. **P1, S3. ESC/POS Receipts Without Duplicate GST Prints.** Slug: `esc-pos-gst-receipt-idempotency`. Proof anchor: Venue OS prints admission bands and GST receipts through ESC/POS drivers and handled 7,116 counter and kiosk POS orders. Primary query: `kiosk POS system for entertainment venue`.
16. **P1, S3. Three Ledgers, One Visit: Booking, POS, and Gate Reconciliation.** Slug: `booking-pos-gate-ledger-reconciliation`. Proof anchor: Venue OS connects 3,526 online orders, 7,116 POS orders, 10,238 transactions, and gate check-ins in one operating system. Primary query: `event venue management software custom build`.
17. **P2, S3. Touch Kiosk to Turnstile: Where the Device Boundary Belongs in Venue OS.** Slug: `touch-kiosk-turnstile-device-boundary`. Proof anchor: Venue OS covers direct ticketing, touch kiosks, cashier POS, thermal printing, and hardware QR turnstiles at a 30,000 sq ft venue. Primary query: `custom venue ticketing system India`.
18. **P2, S3. 994 Tickets and 937 Check-ins: Capacity Math for a Peak Venue Day.** Slug: `994-tickets-937-checkins-capacity`. Proof anchor: Bigg Bounce issued 994 tickets and recorded 937 unique same-day gate check-ins at peak. Primary query: `amusement park ticketing software development`.

### Pillar 4: ERP and retail inventory

19. **P1, S4. Dwar Bangalore Palace: A GST Booking Ledger in Next.js 16, Drizzle, and Postgres.** Slug: `dwar-drizzle-gst-booking-ledger`. Proof anchor: Dwar is a Bangalore Palace ticketing, HR, and GST ERP built with Next.js 16, Drizzle, and Postgres. Primary query: `custom ERPNext implementation consultant India`.
20. **P1, S4. DockPilot 409: Stopping a Voice Agent From Writing Bad ERP Stock.** Slug: `dockpilot-409-erp-stock-lock`. Proof anchor: DockPilot uses Vertex AI Gemini Live, ADK, Model Armor guardrails, and idempotent 409 conflict locks against ERPNext v16. Primary query: `ERP voice copilot development`.
21. **P2, S4. Lekha and ERPNext v16: A Migration Decision Framework, Not a Feature Checklist.** Slug: `lekha-erpnext-v16-decision-framework`. Proof anchor: Lekha runs 1,001 SKUs across nine warehouses and the wider estate includes four ERPNext and Frappe deployments. Primary query: `ERPNext v16 implementation consultant India`.
22. **P2, S4. Four Frappe Stacks on Five Linux Nodes: Docker, PM2, and Upgrade Isolation.** Slug: `four-frappe-stacks-five-node-fleet`. Proof anchor: the production fleet runs 51 Docker containers and 49 PM2 processes across five hosts, including four ERPNext and Frappe deployments. Primary query: `Frappe ERP integration consultant`.
23. **P2, S4. Invoice OCR to ERPNext: Where Extraction Stops and Posting Begins.** Slug: `tesseract-ocr-erpnext-posting`. Proof anchor: delivered account work includes Tesseract OCR invoice pipelines, ERPNext deployments, and B2B automations. Primary query: `invoice OCR ERPNext automation`.
24. **P2, S4. 1,826 Items, 14 Departments: Permission Boundaries in a Retail ERP.** Slug: `1826-items-14-department-erp-permissions`. Proof anchor: the live retail workspace contains 1,826 catalog items, 14 operating departments, accounting, stock, CRM, and a 93 of 93 setup checklist. Primary query: `ERPNext custom app development`.

### Pillar 5: Kafka and telemetry

25. **P1, S5. Six Kafka Topics, Zero Duplicate Orders After a Pod Restart.** Slug: `six-topic-kafka-zero-duplicate-restart`. Proof anchor: REACHLINE used six Kafka topics with three partitions and replication factor two, then survived a Kubernetes RollingUpdate with zero duplicate work orders. Primary query: `Kafka telemetry pipeline architecture`.
26. **P1, S5. 411 of 411 CAN Windows: Matching Telemetry Without Drift.** Slug: `411-can-windows-zero-drift`. Proof anchor: the REACHLINE benchmark matched all 411 CSU Kenworth T660 CAN windows with zero mismatches across five Condense pipeline units. Primary query: `real time vehicle telemetry platform development`.
27. **P2, S5. DataFusion PR 26551: Correlated Columns Lost by an Optimizer Rewrite.** Slug: `datafusion-26551-correlated-columns`. Proof anchor: `apache/datafusion` PR 26551 preserves correlated column sets when removing a filter above an aliased derived table. Primary query: `DataFusion streaming analytics consultant`.
28. **P2, S5. Arrow PR 11845: Column-less Batches and the Row Count They Dropped.** Slug: `arrow-11845-columnless-batch-row-count`. Proof anchor: `apache/arrow-rs` PR 11845 rejects empty input and preserves row counts for column-less batches in `interleave_record_batch`. Primary query: `Arrow batch processing bugs`.

### Pillar 6: Production RAG and voice

29. **P1, S6. Qdrant and Meilisearch: A Hybrid Retrieval Split That Survives Real Queries.** Slug: `qdrant-meilisearch-hybrid-retrieval`. Proof anchor: the self-hosted stack includes Qdrant, Meilisearch, Crawl4AI, and Phoenix traces. Primary query: `self hosted RAG with Qdrant and Meilisearch`.
30. **P2, S6. Crawl4AI to Qdrant: The Ingestion Contract Before Embeddings.** Slug: `crawl4ai-qdrant-ingestion-contract`. Proof anchor: Crawl4AI is part of the self-hosted ingestion and retrieval stack. Primary query: `Crawl4AI ingestion pipeline consultant`.
31. **P2, S6. Kokoro TTS in a Private Gateway: Voice QA Before Latency Claims.** Slug: `kokoro-tts-private-gateway-voice-qa`. Proof anchor: Kokoro TTS runs inside the self-hosted AI gateway stack at `ai.prince.sh`. Primary query: `Kokoro TTS self hosted voice agent`.
32. **P2, S6. Phoenix PR 18220 and PR 18275: Dataset Deletion That Left Experiments Running.** Slug: `phoenix-18220-dataset-deletion`. Proof anchor: `Arize-ai/phoenix` PR 18220 stops active experiments before cascade deletion and PR 18275 batches evaluation trace deletion with cleanup failure logs. Primary query: `Arize Phoenix dataset cleanup bug`.

### Pillar 7: Razorpay and atomic booking

33. **P1, S7. Razorpay Webhooks Without a Split Ledger: Reconciliation Rules That Hold.** Slug: `razorpay-webhook-reconciliation-rules`. Proof anchor: Venue OS reconciles booking and POS payment streams against Razorpay webhooks while preserving partial payments and print retries. Primary query: `Razorpay webhook reconciliation service`.
34. **P1, S7. Redis Slot Holds: Expiry, Payment Timeout, and the Oversell Window.** Slug: `redis-slot-holds-expiry-window`. Proof anchor: Redis reserves session capacity while Razorpay UPI payment is pending, preventing weekend overselling. Primary query: `Redis slot locking implementation`.
35. **P2, S7. Booking ID Is Not POS ID: A Dual-Ledger Design for Venue Commerce.** Slug: `booking-id-pos-id-dual-ledger`. Proof anchor: Venue OS separates 3,526 online orders from 7,116 counter and kiosk orders while tying both to admission. Primary query: `high concurrency booking engine India`.
36. **P2, S7. UPI Failure Matrix: Retry, Refund, and Receipt States in Venue OS.** Slug: `upi-retry-refund-receipt-state-matrix`. Proof anchor: the system handles pending UPI payments, webhook reconciliation, repeated thermal printing, and admission state in one workflow. Primary query: `Razorpay UPI integration consultant`.

### Pillar 8: Engineering entity and hiring proof

37. **P1, S8. `rust-url` PR 1161: Backslashes in Ports and a Parser Edge Case.** Slug: `rust-url-1161-backslash-port`. Proof anchor: `servo/rust-url` PR 1161 restricts backslash port termination to special URL schemes so non-special parsing follows the specification. Primary query: `Rust URL parser bug`.
38. **P1, S8. AEGIS-CBF on QNX 8.0: A 100 ms Watchdog Around a 25 mm/s Speed Cap.** Slug: `aegis-cbf-qnx-watchdog`. Proof anchor: the research safety monitor enforces a 25.00 mm/s speed cap, 2.65 mm boundary, and 100 ms hardware watchdog on QNX 8.0. Primary query: `QNX safety monitor engineering`.
39. **P1, S8. 50 Merged Pull Requests: How Upstream Fixes Change Production Decisions.** Slug: `upstream-fixes-production-decisions`. Proof anchor: 50 merged changes across 24 external repositories, including LiteLLM, Phoenix, DataFusion, Arrow, LanceDB, reqwest, rust-url, oxc, SQLAlchemy, and ginkgo. Primary query: `senior full stack engineer for AI products`.

### Reserve topics

40. **P2, S1. `agent-trials`: Running the Same Coding Task Across Agent CLIs.** Slug: `agent-trials-coding-cli-benchmark`. Proof anchor: `agent-trials` runs one coding task suite across agent CLIs in clean copies and compares scores. Primary query: `compare AI coding agents`.
41. **P2, S8. `oxc` PR 28008: A `prefer-const` Fix That Broke Multi-Binding Declarations.** Slug: `oxc-28008-prefer-const-fixer`. Proof anchor: `oxc-project/oxc` PR 28008 checks every declarator before offering the autofix instead of reading only the final binding. Primary query: `oxc prefer const linter bug`.
42. **P2, S8. SQLAlchemy PR 13710: An `inspect()` Overload That Looked Nullable to Type Checkers.** Slug: `sqlalchemy-13710-inspect-overload`. Proof anchor: the change prioritizes the literal-true overload so default `inspect()` calls no longer look nullable to static type checkers. Primary query: `SQLAlchemy typing bug`.
43. **P2, S8. `petgraph` PR 1066: Exposing Edge Direction Without Losing the Original Reference.** Slug: `petgraph-1066-reversed-edge-accessors`. Proof anchor: `petgraph/petgraph` PR 1066 adds `is_reversed` and `unreversed` accessors to `MaybeReversedEdgeReference`. Primary query: `petgraph edge orientation`.
44. **P2, S8. Quantiti: FinBERT ONNX Sentiment at 7.60 ms Without a GPU Round Trip.** Slug: `quantiti-finbert-onnx-760ms`. Proof anchor: Quantiti runs self-hosted FinBERT ONNX sentiment at 7.60 ms beside live Zerodha Kite routing across MCX, equity, and F&O sleeves. Primary query: `FinBERT ONNX low latency`.
45. **P2, S6. LanceDB PR 4584: The Pagination Cast That Wrapped a Large Limit.** Slug: `lancedb-4584-pagination-cast`. Proof anchor: `lancedb/lancedb` PR 4584 replaces an unchecked unsigned-to-signed cast so oversized Node.js pagination limits fail cleanly. Primary query: `LanceDB pagination bug`.

## 90-day schedule

The first run starts on Monday, 2026-12-14. The schedule is exactly three publishes per week. A failed run skips its slot. It is not backfilled on another day.

Week 1, 2026-12-14: Mon topic 1, Wed topic 2, Fri topic 3.

Week 2, 2026-12-21: Mon topic 4, Wed topic 5, Fri topic 11.

Week 3, 2026-12-28: Mon topic 6, Wed topic 15, Fri topic 19.

Week 4, 2027-01-04: Mon topic 25, Wed topic 29, Fri topic 33.

Week 5, 2027-01-11: Mon topic 37, Wed topic 7, Fri topic 12.

Week 6, 2027-01-18: Mon topic 16, Wed topic 20, Fri topic 26.

Week 7, 2027-01-25: Mon topic 30, Wed topic 34, Fri topic 38.

Week 8, 2027-02-01: Mon topic 8, Wed topic 13, Fri topic 17.

Week 9, 2027-02-08: Mon topic 21, Wed topic 27, Fri topic 31.

Week 10, 2027-02-15: Mon topic 35, Wed topic 39, Fri topic 9.

Week 11, 2027-02-22: Mon topic 14, Wed topic 18, Fri topic 22.

Week 12, 2027-03-01: Mon topic 28, Wed topic 32, Fri topic 36.

Week 13, 2027-03-08: Mon topic 10, Wed topic 23, Fri topic 24.

The 39 scheduled topics cover all priorities. Reserve topics 40 to 45 replace a failed or time-sensitive slot. They do not create a fourth weekly post.

## Publishing phases

### Days 0 to 7: build and test

1. Create the content repository structure, JSON schemas, fact packs, renderer, and gate tests.
2. Verify the model endpoint on loopback.
3. Build the legacy-link deny list.
4. Wire the renderer to the static prerender build.
5. Run the gate against a known-good fixture and a known-bad fixture.
6. Confirm that a failed gate leaves the production deploy unchanged.

### Days 8 to 21: five P0 seeds

Topics 1 to 5 publish in the first five scheduled slots. Each article gets:

1. 1,400 to 1,800 visible words.
2. Four benchmark rows.
3. One source-linked code or architecture block.
4. Four FAQs.
5. Three internal links.
6. Three primary-source citations.
7. An entity sentence in the first 180 words.

This block establishes the new article template and gives search engines a clear replacement for the old polluted cluster.

### Days 22 to 60: diagnostic coverage

Publish the P1 diagnostic pages across all eight pillars. The goal is to catch buyers who know the symptom but not the service name. Examples include context bloat, repeated agent loops, duplicate receipts, Kafka restart duplicates, hybrid retrieval, cache expiry, and third-party OAuth or webhook failures.

Every article in this phase links to one solution page and one live proof page. No article links to another new article unless the technical relationship is direct.

### Days 61 to 90: entity depth and commercial pages

Publish the open-source, hiring, and decision-framework pages. These articles support the exact entity string `Prince Jain` and connect the production portfolio to the eight service pages.

Refresh the five P0 articles with:

1. One new internal link from a later teardown.
2. A short `Last verified` note when facts are rechecked.
3. An updated FAQ only when a real buyer question appears.
4. No date change unless the body changed.

## Engine architecture

Use a dedicated Linux user named `contentbot`. Keep the model endpoint bound to `127.0.0.1:4210`. The public internet must not reach port 4210.

Proposed directory layout on `31.97.202.108`:

```text
/srv/prince-content/
  app/
    run_cycle.mjs
    select_topic.mjs
    build_prompt.mjs
    call_model.mjs
    quality_gate.mjs
    render_article.mjs
    publish.mjs
    verify_live.mjs
  config/
    pillars.json
    approved_sources.json
    legacy_link_denylist.json
    gate_policy.json
  content/
    insights/
    facts/
    keyword_bank.json
    index.json
  state/
    runs.jsonl
    published.jsonl
    last_success.json
  build/
  logs/
  locks/
```

The site checkout can remain separate. `publish.mjs` copies approved JSON and rendered output into the site worktree, commits only those files, and pushes the deploy branch.

### Runtime sequence

1. Acquire an exclusive lock with `flock`.
2. Load `keyword_bank.json` and select the first due topic whose status is `scheduled` or `queued`.
3. Load the topic fact pack and approved source records.
4. Build the prompt from the fixed template and the fact pack.
5. Call the DeepSeek endpoint once.
6. Parse JSON. Reject any extra top-level keys.
7. Run the full quality gate.
8. If the only failures are structural, repair once with the gate report. Run the full gate again.
9. If any governance, citation, duplicate, or fact-lock check fails, stop and quarantine the draft.
10. Render HTML, JSON-LD, RSS, sitemap, `llms.txt`, and `llms-full.txt`.
11. Commit and push through the publisher.
12. Check the live URL, canonical tag, JSON-LD, and response status.
13. Append the run result to `state/runs.jsonl`.

### Model call

The endpoint is OpenAI-compatible for chat completions:

```js
const response = await fetch("http://127.0.0.1:4210/v1/chat/completions", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`
  },
  body: JSON.stringify({
    model: process.env.DEEPSEEK_MODEL,
    messages,
    temperature: 0.2,
    top_p: 0.85,
    max_tokens: 14000
  }),
  signal: AbortSignal.timeout(180000)
});
```

Read the model name from environment after probing `GET /v1/models`. Do not hardcode an alias that the gateway has not confirmed.

Determinism comes from the fact pack, fixed prompt version, fixed output schema, and gate. Sampling does not need to be perfectly repeatable because a failed draft never publishes.

### Prompt contract

The system prompt should contain:

1. The exact role: technical editor for Prince Jain's production engineering notes.
2. The allowed evidence records and source IDs.
3. The required JSON schema.
4. The article structure.
5. The internal link allowlist.
6. The prohibited claim classes.
7. The instruction to return JSON only.

The user prompt should contain:

1. Topic ID, title, slug, pillar, solution path, and primary keyword.
2. The target reader and the symptom they already recognize.
3. Three to five approved facts.
4. Three to five likely buyer questions.
5. Two internal proof links.
6. Two external primary sources.
7. The instruction to use no number outside the fact pack.
8. The word target.

Do not let the model add citations from memory. It may only use source IDs supplied in the prompt.

### Scheduling

Use systemd timers in the VPS local timezone.

`prince-content-draft.timer`

```ini
[Timer]
OnCalendar=Mon,Wed,Fri *-*-* 02:30:00 Asia/Kolkata
Persistent=true
RandomizedDelaySec=0
```

`prince-content-publish.timer`

```ini
[Timer]
OnCalendar=Mon,Wed,Fri *-*-* 07:30:00 Asia/Kolkata
Persistent=true
RandomizedDelaySec=0
```

The draft job has a 20-minute ceiling. The publish job has a 10-minute ceiling. A second timer at 04:15 retries a transient model failure. Structural repair is allowed once. There is no repair loop.

The current date in this plan is 2026-12-09, so the first timer fire is Monday, 2026-12-14.

### Idempotency

Build the run key from:

```text
sha256(topicId + "|" + scheduledDate + "|" + promptVersion + "|" + gateVersion)
```

If `state/published.jsonl` already contains the key, exit with success and publish nothing. If the same topic appears under another date, treat it as a duplicate.

Write each JSON file through a temporary file in the same directory, flush it, then rename it over the target. A crash cannot leave a half-written article.

### Failure policy

These failures may enter one structural repair pass:

1. Word count below 1,100.
2. Missing benchmark table row.
3. Missing code or architecture block.
4. Fewer than three FAQ objects.
5. FAQ answer below 40 words.
6. Fewer than two internal or external links.
7. Title or description outside length limits.

These failures never get an automatic repair:

1. Forbidden executive-title token.
2. Currency amount or client revenue claim.
3. Forbidden punctuation or policy vocabulary.
4. Unapproved citation.
5. Duplicate content above the trigram threshold.
6. Unverified number outside the fact pack.
7. Raw script or unsafe HTML.

After two consecutive governance failures, disable the draft timer and alert the operator. No article publishes from a quarantined run.

### Git and ownership

The commit author is Prince Jain. Do not add AI trailers, generated-with lines, or bot co-authors. The commit message should describe the content change:

```text
content: add ctxvitals context cost teardown
```

The publisher gets a repository-scoped deploy key. It does not get access to the other servers in the fleet. Secrets live in systemd credentials or a root-owned environment file readable only by `contentbot`.

### Monitoring

Write one JSON line per run with:

1. Run key.
2. Topic ID.
3. Start and end time.
4. Model and prompt version.
5. Gate version and pass state.
6. Word count.
7. Maximum trigram score.
8. Commit SHA.
9. Live URL.
10. Failure codes in deterministic order.

Keep 180 days of logs. Back up the content tree daily for 14 days. Raise an alert when:

1. The last successful publish is older than 96 hours.
2. Any governance check fails.
3. The live page returns a non-200 status.
4. The canonical URL does not match `https://www.prince.sh/insights/<slug>`.
5. The generated JSON-LD fails parsing.

## Build versus buy

The engine should not use a full CMS. The source of truth is JSON in Git. That keeps review, rollback, link checks, and deployment identical to code.

The renderer should be a small module in the existing Vite build. It reads approved JSON and emits static HTML into the prerender output. No database, no background admin panel, and no separate web app are needed.

The model call is the only nondeterministic step. Everything after it should be deterministic and testable.

## Data contracts

### `content/insights/<slug>.json`

This is the complete JSON Schema for one article:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://www.prince.sh/schemas/insight.schema.json",
  "title": "Prince.sh insight",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "schemaVersion",
    "slug",
    "status",
    "priority",
    "pillar",
    "solutionPath",
    "title",
    "seoTitle",
    "description",
    "canonical",
    "publishedAt",
    "updatedAt",
    "author",
    "entity",
    "primaryKeyword",
    "secondaryKeywords",
    "searchIntent",
    "proofClaims",
    "benchmarks",
    "bodyMarkdown",
    "faqs",
    "internalLinks",
    "externalCitations",
    "sourceIds",
    "tags",
    "quality",
    "distribution"
  ],
  "properties": {
    "schemaVersion": {
      "const": 1
    },
    "slug": {
      "type": "string",
      "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$",
      "minLength": 8,
      "maxLength": 80
    },
    "status": {
      "enum": ["review", "published", "archived"]
    },
    "priority": {
      "enum": ["P0", "P1", "P2"]
    },
    "pillar": {
      "enum": [
        "mcp-reliability",
        "self-hosted-ai-gateway",
        "venue-ticketing",
        "erp-retail",
        "kafka-telemetry",
        "rag-voice",
        "atomic-booking",
        "fractional-engineer"
      ]
    },
    "solutionPath": {
      "enum": [
        "/solutions/mcp-reliability-audit",
        "/solutions/self-hosted-ai-gateway",
        "/solutions/venue-ticketing-pos",
        "/solutions/erpnext-retail-inventory",
        "/solutions/kafka-telemetry-pipelines",
        "/solutions/production-rag-voice-copilots",
        "/solutions/atomic-booking-razorpay",
        "/solutions/fractional-ai-systems-engineer"
      ]
    },
    "title": {
      "type": "string",
      "minLength": 24,
      "maxLength": 72
    },
    "seoTitle": {
      "type": "string",
      "minLength": 20,
      "maxLength": 60
    },
    "description": {
      "type": "string",
      "minLength": 110,
      "maxLength": 165
    },
    "canonical": {
      "type": "string",
      "pattern": "^https://www\\.prince\\.sh/insights/[a-z0-9]+(?:-[a-z0-9]+)*$"
    },
    "publishedAt": {
      "type": "string",
      "format": "date-time"
    },
    "updatedAt": {
      "type": "string",
      "format": "date-time"
    },
    "author": {
      "type": "object",
      "additionalProperties": false,
      "required": ["name", "role", "url"],
      "properties": {
        "name": {
          "const": "Prince Jain"
        },
        "role": {
          "const": "Full-Stack & AI Systems Engineer"
        },
        "url": {
          "const": "https://www.prince.sh/"
        }
      }
    },
    "entity": {
      "type": "object",
      "additionalProperties": false,
      "required": ["name", "sameAs", "primaryProof"],
      "properties": {
        "name": {
          "const": "Prince Jain"
        },
        "sameAs": {
          "type": "array",
          "minItems": 4,
          "uniqueItems": true,
          "items": {
            "type": "string",
            "format": "uri"
          }
        },
        "primaryProof": {
          "type": "string",
          "format": "uri"
        }
      }
    },
    "primaryKeyword": {
      "type": "string",
      "minLength": 4,
      "maxLength": 80
    },
    "secondaryKeywords": {
      "type": "array",
      "minItems": 2,
      "maxItems": 8,
      "uniqueItems": true,
      "items": {
        "type": "string",
        "minLength": 3,
        "maxLength": 80
      }
    },
    "searchIntent": {
      "enum": ["informational", "commercial", "transactional", "hiring"]
    },
    "proofClaims": {
      "type": "array",
      "minItems": 1,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["claimId", "statement", "numbers", "sourceId"],
        "properties": {
          "claimId": {
            "type": "string",
            "pattern": "^[A-Z0-9_]+$"
          },
          "statement": {
            "type": "string",
            "minLength": 20,
            "maxLength": 320
          },
          "numbers": {
            "type": "array",
            "uniqueItems": true,
            "items": {
              "type": "string"
            }
          },
          "sourceId": {
            "type": "string"
          }
        }
      }
    },
    "benchmarks": {
      "type": "array",
      "minItems": 3,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["metric", "value", "unit", "system", "method", "sourceId"],
        "properties": {
          "metric": {
            "type": "string",
            "minLength": 3,
            "maxLength": 80
          },
          "value": {
            "type": "string",
            "minLength": 1,
            "maxLength": 40
          },
          "unit": {
            "type": "string",
            "minLength": 1,
            "maxLength": 24
          },
          "system": {
            "type": "string",
            "minLength": 2,
            "maxLength": 80
          },
          "method": {
            "type": "string",
            "minLength": 8,
            "maxLength": 160
          },
          "sourceId": {
            "type": "string"
          }
        }
      }
    },
    "bodyMarkdown": {
      "type": "string",
      "minLength": 1100
    },
    "faqs": {
      "type": "array",
      "minItems": 3,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["question", "answer"],
        "properties": {
          "question": {
            "type": "string",
            "minLength": 12,
            "maxLength": 180
          },
          "answer": {
            "type": "string",
            "minLength": 80,
            "maxLength": 800
          }
        }
      }
    },
    "internalLinks": {
      "type": "array",
      "minItems": 2,
      "uniqueItems": true,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["href", "label"],
        "properties": {
          "href": {
            "type": "string",
            "pattern": "^/"
          },
          "label": {
            "type": "string",
            "minLength": 3,
            "maxLength": 90
          }
        }
      }
    },
    "externalCitations": {
      "type": "array",
      "minItems": 2,
      "uniqueItems": true,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["url", "title", "sourceId"],
        "properties": {
          "url": {
            "type": "string",
            "format": "uri"
          },
          "title": {
            "type": "string",
            "minLength": 4,
            "maxLength": 120
          },
          "sourceId": {
            "type": "string"
          }
        }
      }
    },
    "sourceIds": {
      "type": "array",
      "minItems": 2,
      "uniqueItems": true,
      "items": {
        "type": "string"
      }
    },
    "tags": {
      "type": "array",
      "minItems": 3,
      "maxItems": 10,
      "uniqueItems": true,
      "items": {
        "type": "string",
        "minLength": 2,
        "maxLength": 40
      }
    },
    "quality": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "gateVersion",
        "checkedAt",
        "bodySha256",
        "wordCount",
        "maxTrigramJaccard",
        "checks"
      ],
      "properties": {
        "gateVersion": {
          "type": "string"
        },
        "checkedAt": {
          "type": "string",
          "format": "date-time"
        },
        "bodySha256": {
          "type": "string",
          "pattern": "^[a-f0-9]{64}$"
        },
        "wordCount": {
          "type": "integer",
          "minimum": 1100
        },
        "maxTrigramJaccard": {
          "type": "number",
          "minimum": 0,
          "maximum": 1
        },
        "checks": {
          "type": "array",
          "minItems": 1,
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": ["id", "status", "detail"],
            "properties": {
              "id": {
                "type": "string"
              },
              "status": {
                "enum": ["pass", "fail"]
              },
              "detail": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "distribution": {
      "type": "object",
      "additionalProperties": false,
      "required": ["rss", "sitemap", "llms"],
      "properties": {
        "rss": {
          "const": true
        },
        "sitemap": {
          "const": true
        },
        "llms": {
          "const": true
        }
      }
    }
  }
}
```

### `content/keyword_bank.json`

This is the complete JSON Schema for the editorial queue:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://www.prince.sh/schemas/keyword-bank.schema.json",
  "title": "Prince.sh keyword bank",
  "type": "object",
  "additionalProperties": false,
  "required": ["schemaVersion", "updatedAt", "pillars", "topics"],
  "properties": {
    "schemaVersion": {
      "const": 1
    },
    "updatedAt": {
      "type": "string",
      "format": "date-time"
    },
    "pillars": {
      "type": "array",
      "minItems": 8,
      "maxItems": 8,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["id", "name", "path", "primaryProof"],
        "properties": {
          "id": {
            "enum": [
              "mcp-reliability",
              "self-hosted-ai-gateway",
              "venue-ticketing",
              "erp-retail",
              "kafka-telemetry",
              "rag-voice",
              "atomic-booking",
              "fractional-engineer"
            ]
          },
          "name": {
            "type": "string"
          },
          "path": {
            "type": "string",
            "pattern": "^/solutions/"
          },
          "primaryProof": {
            "type": "string",
            "format": "uri"
          }
        }
      }
    },
    "topics": {
      "type": "array",
      "minItems": 40,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "priority",
          "status",
          "slug",
          "title",
          "pillar",
          "solutionPath",
          "primaryKeyword",
          "secondaryKeywords",
          "intent",
          "readerSymptom",
          "proofAnchors",
          "authorizedClaims",
          "forbiddenClaims",
          "sourceIds",
          "faqSeeds",
          "internalLinks",
          "externalCitations",
          "scheduledFor",
          "wordTarget",
          "promptVersion"
        ],
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^T[0-9]{3}$"
          },
          "priority": {
            "enum": ["P0", "P1", "P2"]
          },
          "status": {
            "enum": ["queued", "scheduled", "drafted", "blocked", "published", "retired"]
          },
          "slug": {
            "type": "string",
            "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$"
          },
          "title": {
            "type": "string",
            "minLength": 24,
            "maxLength": 72
          },
          "pillar": {
            "type": "string"
          },
          "solutionPath": {
            "type": "string",
            "pattern": "^/(solutions|hire-prince-jain)"
          },
          "primaryKeyword": {
            "type": "string"
          },
          "secondaryKeywords": {
            "type": "array",
            "minItems": 2,
            "uniqueItems": true,
            "items": {
              "type": "string"
            }
          },
          "intent": {
            "enum": ["informational", "commercial", "transactional", "hiring"]
          },
          "readerSymptom": {
            "type": "string",
            "minLength": 20,
            "maxLength": 240
          },
          "proofAnchors": {
            "type": "array",
            "minItems": 1,
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": ["system", "statement", "sourceId"],
              "properties": {
                "system": {
                  "type": "string"
                },
                "statement": {
                  "type": "string"
                },
                "sourceId": {
                  "type": "string"
                }
              }
            }
          },
          "authorizedClaims": {
            "type": "array",
            "minItems": 2,
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": ["claimId", "statement", "numbers", "sourceId"],
              "properties": {
                "claimId": {
                  "type": "string"
                },
                "statement": {
                  "type": "string"
                },
                "numbers": {
                  "type": "array",
                  "uniqueItems": true,
                  "items": {
                    "type": "string"
                  }
                },
                "sourceId": {
                  "type": "string"
                }
              }
            }
          },
          "forbiddenClaims": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "sourceIds": {
            "type": "array",
            "minItems": 2,
            "uniqueItems": true,
            "items": {
              "type": "string"
            }
          },
          "faqSeeds": {
            "type": "array",
            "minItems": 3,
            "items": {
              "type": "string"
            }
          },
          "internalLinks": {
            "type": "array",
            "minItems": 2,
            "uniqueItems": true,
            "items": {
              "type": "string",
              "pattern": "^/"
            }
          },
          "externalCitations": {
            "type": "array",
            "minItems": 2,
            "uniqueItems": true,
            "items": {
              "type": "string",
              "format": "uri"
            }
          },
          "scheduledFor": {
            "type": ["string", "null"],
            "format": "date"
          },
          "wordTarget": {
            "type": "integer",
            "minimum": 1100,
            "maximum": 2200
          },
          "promptVersion": {
            "type": "string"
          }
        }
      }
    }
  }
}
```

The renderer owns all presentation fields. The model never writes HTML, JSON-LD, canonical tags, sitemap entries, or RSS records directly.

