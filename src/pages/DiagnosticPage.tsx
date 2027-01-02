import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { PORTFOLIO_METRICS, SITE_META } from "../data/siteData";

interface DiagnosticPageProps {
  onNavigate: (path: string) => void;
}

const BOOK_MAILTO =
  "mailto:mail@prince.sh?subject=5-Day%20MCP%20%26%20Agent%20Reliability%20Diagnostic&body=Hi%20Prince%2C%0A%0AWe%20want%20to%20scope%20a%205-Day%20MCP%20%26%20Agent%20Reliability%20Diagnostic.%0A%0ARepo%20or%20stack%3A%20%0AClients%20targeted%20(Claude%20Code%2C%20Cursor%2C%20Codex%2C%20custom)%3A%20%0AMain%20symptom%3A%20";

export function DiagnosticPage({ onNavigate }: DiagnosticPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="mx-auto max-w-[1060px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <a
          href="/"
          onClick={(e) => go(e, "/")}
          className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </a>
        <div className="flex flex-wrap items-center gap-4 text-[13px]">
          <a
            href="/mcp-index"
            onClick={(e) => go(e, "/mcp-index")}
            className="font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink"
          >
            Top 25 MCP Index
          </a>
          <a
            href="/solutions/mcp-reliability-audit"
            onClick={(e) => go(e, "/solutions/mcp-reliability-audit")}
            className="font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink"
          >
            MCP Audit Spec
          </a>
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <header className="space-y-4 border-b border-line pb-8">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-red-600 dark:text-red-400">
          Fixed-Scope Engineering Audit · Zero Retainer Lock-In
        </p>
        <h1 className="max-w-[820px] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[48px]">
          5-Day MCP &amp; Agent Reliability Diagnostic
        </h1>
        <p className="max-w-[760px] text-[16.5px] leading-[27px] text-muted">
          When an AI coding workflow slows down, misses tools silently, or burns through token budgets, the cause is
          almost always schema bloat, client parser mismatches, compaction loss, or unguarded shell retries. In five
          business days, I audit your live MCP servers and agent runtime, quantify every failure mode, and hand your
          team PR-ready patches with regression tests.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={BOOK_MAILTO}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Book via mail@prince.sh</span>
          </a>
          <a
            href="/mcp-index"
            onClick={(e) => go(e, "/mcp-index")}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <span>Inspect the 25-Server MCP Benchmark</span>
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
          <span className="rounded-full border border-line bg-subtle px-3.5 py-2 font-mono text-[12.5px] font-semibold text-ink">
            $2,500 intro (first 2 teams) · $3,500 standard
          </span>
        </div>
      </header>

      <section aria-labelledby="failure-modes-heading" className="mt-10">
        <h2
          id="failure-modes-heading"
          className="border-b border-line pb-2.5 text-[22px] font-semibold tracking-tight text-ink"
        >
          Measured Failure Modes Behind This Audit
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="numeral font-mono text-[26px] font-bold text-red-600 dark:text-red-400">138,940</p>
            <p className="mt-1 text-[13px] font-semibold text-ink">Pre-Prompt Tokens Measured</p>
            <p className="mt-1 text-[12.5px] leading-[19px] text-muted">
              Captured via <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[11.5px] text-ink">ctxvitals</code>{" "}
              across 886 skills and 14 MCP servers before prompt zero.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="numeral font-mono text-[26px] font-bold text-red-600 dark:text-red-400">311,658</p>
            <p className="mt-1 text-[13px] font-semibold text-ink">Tokens Across 25 Official MCPs</p>
            <p className="mt-1 text-[12.5px] leading-[19px] text-muted">
              688 tools and 1,246,594 schema bytes audited; Sentry (72,333) + Linear (60,582) = 42.6%.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="numeral font-mono text-[26px] font-bold text-red-600 dark:text-red-400">78 / 199</p>
            <p className="mt-1 text-[13px] font-semibold text-ink">Shell Guardrail Bypasses (39.2%)</p>
            <p className="mt-1 text-[12.5px] leading-[19px] text-muted">
              Observed in live session traces audited with{" "}
              <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[11.5px] text-ink">loopbrake</code> when
              write tools were constrained.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="numeral font-mono text-[26px] font-bold text-ink">{PORTFOLIO_METRICS.mergedPrs} PRs</p>
            <p className="mt-1 text-[13px] font-semibold text-ink">Merged Upstream Across {PORTFOLIO_METRICS.mergedPrsRepos} Repos</p>
            <p className="mt-1 text-[12.5px] leading-[19px] text-muted">
              Production fixes shipped in LiteLLM, Arize Phoenix, Apache DataFusion, reqwest, and Agno.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="mt-10">
        <h2 id="scope-heading" className="border-b border-line pb-2.5 text-[22px] font-semibold tracking-tight text-ink">
          Exact 5-Day Scope &amp; Deliverables
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-line bg-subtle text-[12px] uppercase tracking-wider text-faint">
                <th className="w-[96px] px-4 py-3 font-semibold">Schedule</th>
                <th className="w-[260px] px-4 py-3 font-semibold">Audit Stage &amp; Tooling</th>
                <th className="px-4 py-3 font-semibold">Concrete Engineering Deliverable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              <tr>
                <td className="px-4 py-3.5 align-top font-mono font-bold text-ink whitespace-nowrap">Day 1</td>
                <td className="px-4 py-3.5 align-top">
                  <strong className="text-ink">Pre-Prompt Context Tax &amp; Compaction Audit</strong>
                  <div className="mt-1 font-mono text-[12px] text-faint">ctxvitals · compactsim</div>
                </td>
                <td className="px-4 py-3.5 align-top text-muted">
                  Full byte-level and token-level inventory of every MCP server, tool definition,{" "}
                  <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12.5px] text-ink">outputSchema</code>{" "}
                  block, and system skill injected before turn 1, plus replay verification of which constraints survive
                  session compaction.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 align-top font-mono font-bold text-ink whitespace-nowrap">Day 2</td>
                <td className="px-4 py-3.5 align-top">
                  <strong className="text-ink">Cross-Client Schema &amp; Permission Matrix</strong>
                  <div className="mt-1 font-mono text-[12px] text-faint">mcp-tax · canimcp · mcp-bouncer</div>
                </td>
                <td className="px-4 py-3.5 align-top text-muted">
                  Live stdio/HTTP parity probes against Claude Code, Codex, Cursor, and custom SDK clients, flagging
                  root combinators,{" "}
                  <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12.5px] text-ink">
                    enum-in-composition
                  </code>{" "}
                  parser warnings, missing root types, and over-broad tool write scopes.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 align-top font-mono font-bold text-ink whitespace-nowrap">Day 3</td>
                <td className="px-4 py-3.5 align-top">
                  <strong className="text-ink">Guardrail Bypass &amp; Stream Retry Stress Test</strong>
                  <div className="mt-1 font-mono text-[12px] text-faint">loopbrake · provider stream traces</div>
                </td>
                <td className="px-4 py-3.5 align-top text-muted">
                  Controlled test runs exposing shell-escape writes, infinite tool-retry loops, dropped streamed
                  tool-call chunks, and unclosed upstream HTTP/aiohttp connections during early aborts.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 align-top font-mono font-bold text-ink whitespace-nowrap">Day 4</td>
                <td className="px-4 py-3.5 align-top">
                  <strong className="text-ink">PR-Ready Remediation Patches</strong>
                  <div className="mt-1 font-mono text-[12px] text-faint">Minimal diffs + regression tests</div>
                </td>
                <td className="px-4 py-3.5 align-top text-muted">
                  Clean, reviewable pull-request branches trimming schema bloat (often 40% to 70% token reduction via
                  toolset scoping and concise schemas), fixing strict-client parser errors, and adding deterministic CI
                  checks.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 align-top font-mono font-bold text-ink whitespace-nowrap">Day 5</td>
                <td className="px-4 py-3.5 align-top">
                  <strong className="text-ink">Before/After Benchmark &amp; Team Handoff</strong>
                  <div className="mt-1 font-mono text-[12px] text-faint">Written report + 45-min walkthrough</div>
                </td>
                <td className="px-4 py-3.5 align-top text-muted">
                  Side-by-side token footprint, latency, and pass-rate comparison before and after fixes, plus a
                  prioritized 30-day reliability backlog your internal engineers own outright.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="sample-output-heading" className="mt-10">
        <h2
          id="sample-output-heading"
          className="border-b border-line pb-2.5 text-[22px] font-semibold tracking-tight text-ink"
        >
          Redacted Sample Audit Output
        </h2>
        <pre
          aria-label="Redacted sample audit report"
          className="mt-4 overflow-x-auto rounded-2xl border border-line bg-[#111317] p-5 font-mono text-[12.5px] leading-[1.6] text-[#E5E7EB]"
        >
          <code>
            <span className="text-[#9CA3AF]">
              {"# Diagnostic Excerpt (Redacted Client Repo: internal-mcp-gateway v1.8.2)\n"}
              {"# Tools: ctxvitals + mcp-tax + canimcp + loopbrake\n\n"}
            </span>
            {"[1] PRE-PROMPT CONTEXT TAX\n"}
            {"    Before patch:  64 tools | 238,410 schema bytes | "}
            <span className="text-[#F87171]">{"59,603 tokens"}</span>
            {" injected before user prompt\n"}
            {"    Top offender:  outputSchema declarations on 58/64 tools = 121,840 bytes (51.1% of payload)\n"}
            {"    After patch:   18 scoped default tools (toolsets split) | 52,180 bytes | "}
            <span className="text-[#34D399]">{"13,045 tokens (-78.1%)"}</span>
            {"\n\n[2] CROSS-CLIENT SCHEMA PARITY (canimcp)\n    "}
            <span className="text-[#F87171]">{"ERROR"}</span>
            {'  claude-code 2.1.295 : 3 tools omitted root "type": "object" (broken zod-to-json-schema export)\n    '}
            <span className="text-[#FBBF24]">{"WARN"}</span>
            {"   codex 0.162.0       : 2 tools nested enum inside anyOf/oneOf (6.4 KB schema rejected on strict parser)\n"}
            {"    Fix:   Normalized root object schemas + flattened union enums in PR #1 (6 unit tests added)\n\n"}
            {"[3] GUARDRAIL & STREAM RELIABILITY (loopbrake)\n    "}
            <span className="text-[#FBBF24]">{"BYPASS"}</span>
            {" 19 / 52 write attempts fell back to bash heredocs when file_edit returned schema validation error\n    "}
            <span className="text-[#FBBF24]">{"LEAK"}</span>
            {"   Early client abort left upstream provider stream socket open (same lifecycle pattern as LiteLLM #50657)\n"}
            {"    Fix:   Added bounded retry cap + explicit connection reset on stream close in PR #2"}
          </code>
        </pre>
      </section>

      <section aria-labelledby="track-record-heading" className="mt-10">
        <h2
          id="track-record-heading"
          className="border-b border-line pb-2.5 text-[22px] font-semibold tracking-tight text-ink"
        >
          Verifiable Engineering Track Record
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-[16px] font-semibold text-ink">{PORTFOLIO_METRICS.mergedPrs} Merged Upstream OSS PRs ({PORTFOLIO_METRICS.mergedPrsRepos} External Repos)</h3>
            <p className="mt-1.5 text-[13.5px] text-muted">
              Inspectable code accepted by production maintainers across Python, Rust, TypeScript, Go, and Java:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13.5px] leading-[21px] text-muted">
              <li>
                <a
                  href="https://github.com/BerriAI/litellm/pull/50657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  BerriAI/litellm #50657
                </a>
                : aiohttp connection reset on early Bedrock Invoke stream close.
              </li>
              <li>
                <a
                  href="https://github.com/Arize-ai/phoenix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  Arize-ai/phoenix (7 merged PRs)
                </a>
                : evaluator timing determinism, tracing, and test reliability (#17746 to #18275).
              </li>
              <li>
                <a
                  href="https://github.com/apache/datafusion/pull/26551"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  apache/datafusion #26551
                </a>
                : window aggregation filter safety guard.
              </li>
              <li>
                <a
                  href="https://github.com/seanmonstar/reqwest/pull/3118"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  seanmonstar/reqwest #3118
                </a>
                : body-frame read_timeout timer fix.
              </li>
              <li>
                <a
                  href="https://github.com/agno-agi/agno/pull/11526"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  agno-agi/agno #11526
                </a>
                : preserve all tool calls in streamed Hugging Face chunks.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-[16px] font-semibold text-ink">Production Systems Under Physical Constraints</h3>
            <p className="mt-1.5 text-[13.5px] text-muted">
              Real operational engineering rather than toy demo wrappers:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13.5px] leading-[21px] text-muted">
              <li>
                <strong className="text-ink">Adelev8 Venue OS</strong> (
                <a
                  href="https://panel.adelev8.com/ops/sandbox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  live sandbox
                </a>
                ): sub-180ms QR gate anti-passback, touch kiosks, and atomic slot capacity across 10,238 recorded
                transactions (3,526 bookings, 7,116 POS orders, 994 peak-day tickets, 937 gate check-ins).
              </li>
              <li>
                <strong className="text-ink">REACHLINE</strong> (
                <a
                  href="https://www.condense.io/configure-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4"
                >
                  Configure 2026 Featured
                </a>
                ): 214,976 Kafka messages consumed at 11ms p50 connector latency with zero duplicates across Kubernetes
                pod restarts.
              </li>
              <li>
                <strong className="text-ink">24 Published npm CLIs</strong>: zero-dependency agent diagnostics including{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">ctxvitals</code>,{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">compactsim</code>,{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">mcp-tax-cli</code>,{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">mcp-bouncer</code>,{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">canimcp</code>,{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">loopbrake</code>, and{" "}
                <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">agent-trials</code>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-heading" className="mt-10">
        <h2
          id="pricing-heading"
          className="border-b border-line pb-2.5 text-[22px] font-semibold tracking-tight text-ink"
        >
          Transparent Engagement Structure
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border-2 border-ink bg-surface p-5">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
              Start Here · 5 Business Days
            </p>
            <h3 className="mt-1.5 text-[18px] font-semibold text-ink">MCP &amp; Agent Diagnostic</h3>
            <p className="numeral mt-1 font-mono text-[21px] font-bold text-ink">$2,500 intro / $3,500 std</p>
            <p className="mt-2 text-[13.5px] leading-[21px] text-muted">
              Low-friction fixed-scope audit with no long-term commitment. First 2 engineering teams receive the $2,500
              intro rate.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] text-ink">
              <li>Full token, schema, and compaction audit</li>
              <li>Cross-client compatibility matrix</li>
              <li>PR-ready remediation patches + tests</li>
              <li>45-minute technical handoff call</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-faint">
              Optional Follow-On · 2 to 4 Weeks
            </p>
            <h3 className="mt-1.5 text-[18px] font-semibold text-ink">Fixed-Scope Rescue Build</h3>
            <p className="numeral mt-1 font-mono text-[21px] font-bold text-ink">$10,000 to $25,000</p>
            <p className="mt-2 text-[13.5px] leading-[21px] text-muted">
              For teams that want full implementation of the diagnostic roadmap shipped directly to production.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] text-muted">
              <li>Toolset decomposition &amp; remote OAuth MCP migration</li>
              <li>Deterministic state/retry orchestration</li>
              <li>Arize Phoenix / OpenTelemetry eval pipelines</li>
              <li>CI regression gates on every pull request</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-faint">
              Optional Ongoing · Monthly
            </p>
            <h3 className="mt-1.5 text-[18px] font-semibold text-ink">Agent Reliability Retainer</h3>
            <p className="numeral mt-1 font-mono text-[21px] font-bold text-ink">$4,000 to $8,000 / mo</p>
            <p className="mt-2 text-[13.5px] leading-[21px] text-muted">
              Ongoing evaluation maintenance and senior IC reliability engineering for shipping teams.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] text-muted">
              <li>Model-upgrade regression verification</li>
              <li>MCP schema drift &amp; token-budget CI guards</li>
              <li>2 shipped reliability patches per month</li>
              <li>Async Slack/GitHub engineering review</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="book-heading" className="mt-10 rounded-2xl border border-line bg-surface p-6 md:p-8">
        <h2 id="book-heading" className="text-[22px] font-semibold tracking-tight text-ink">
          Book a 5-Day Diagnostic
        </h2>
        <p className="mt-2 max-w-[720px] text-[14.5px] leading-[24px] text-muted">
          Send a short email with your repository (or stack description), the MCP clients your users run (Claude Code,
          Cursor, Codex, or custom runtime), and the main failure mode you are seeing. I reply directly with an initial
          scope confirmation within 24 hours.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${SITE_META.email}?subject=${encodeURIComponent("5-Day MCP & Agent Reliability Diagnostic")}`}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {SITE_META.email}</span>
          </a>
          <a
            href="/mcp-index"
            onClick={(e) => go(e, "/mcp-index")}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-line bg-canvas px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <span>View Top 25 MCP Index</span>
          </a>
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-canvas px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <span>Inspect GitHub PRs</span>
            <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
        </div>
      </section>

      <aside className="mt-8 border-t border-line pt-6 text-[13px] text-muted">
        Prince Jain · Full-Stack &amp; AI Systems Engineer · Bengaluru, India (working with US/EU engineering teams) ·{" "}
        <a href={`mailto:${SITE_META.email}`} className="underline decoration-line underline-offset-4 hover:text-ink">
          {SITE_META.email}
        </a>{" "}
        ·{" "}
        <a href="/" onClick={(e) => go(e, "/")} className="underline decoration-line underline-offset-4 hover:text-ink">
          https://www.prince.sh
        </a>
      </aside>
    </main>
  );
}
