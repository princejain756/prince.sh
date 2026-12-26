import { Fragment, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpDown, ChevronDown, ChevronRight, Mail, Search } from "lucide-react";
import { MCP_INDEX_DATA, type McpServerRecord } from "../data/mcpIndexData";
import { SITE_META } from "../data/siteData";

interface McpIndexPageProps {
  onNavigate: (path: string) => void;
}

type FilterKey = "all" | "heavy" | "outputschema" | "warnerr" | "clean" | "archived";
type SortKey =
  | "rank"
  | "name"
  | "probed_tokens"
  | "tool_count"
  | "tokens_per_tool"
  | "schema_bytes"
  | "finding_score";
type SortDir = "asc" | "desc";

const FILTER_OPTIONS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All (25)" },
  { key: "heavy", label: ">10K Tokens" },
  { key: "outputschema", label: "outputSchema Advisories" },
  { key: "warnerr", label: "Errors / Warnings" },
  { key: "clean", label: "Clean (0 Findings)" },
  { key: "archived", label: "Archived Reference" },
];

const SORT_OPTIONS: Array<{ value: `${SortKey}:${SortDir}`; label: string }> = [
  { value: "probed_tokens:desc", label: "Pre-Prompt Tokens (High to Low)" },
  { value: "probed_tokens:asc", label: "Pre-Prompt Tokens (Low to High)" },
  { value: "tool_count:desc", label: "Tool Count (High to Low)" },
  { value: "schema_bytes:desc", label: "Schema Bytes (High to Low)" },
  { value: "tokens_per_tool:desc", label: "Tokens / Tool (High to Low)" },
  { value: "finding_score:desc", label: "Static Findings Severity" },
  { value: "name:asc", label: "Server Name (A to Z)" },
];

function fmt(n: number): string {
  return Number(n).toLocaleString("en-US");
}

function matchesFilter(s: McpServerRecord, filter: FilterKey): boolean {
  if (filter === "heavy") return s.probed_tokens >= 10000;
  if (filter === "outputschema") return s.outputschema_count > 0;
  if (filter === "warnerr") return s.has_err || s.has_warn;
  if (filter === "clean") return s.findings_len === 0;
  if (filter === "archived") return s.archived;
  return true;
}

function matchesQuery(s: McpServerRecord, q: string): boolean {
  if (!q) return true;
  const hay = [
    s.name,
    s.id,
    s.repo,
    s.version,
    s.notes,
    s.top_tools.map((t) => t.name).join(" "),
    s.findings.map((f) => `${f.rule || ""} ${f.tool || ""} ${f.detail || ""}`).join(" "),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

export function McpIndexPage({ onNavigate }: McpIndexPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [sortKey, setSortKey] = useState<SortKey>("probed_tokens");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [openIds, setOpenIds] = useState<string[]>([]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const maxTokens = useMemo(
    () => Math.max(...MCP_INDEX_DATA.servers.map((s) => s.probed_tokens)),
    []
  );

  const filteredServers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MCP_INDEX_DATA.servers.filter(
      (s) => matchesFilter(s, activeFilter) && matchesQuery(s, q)
    );
    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc" ? Number(av) - Number(bv) : Number(bv) - Number(av);
    });
  }, [searchQuery, activeFilter, sortKey, sortDir]);

  const shownTokens = useMemo(
    () => filteredServers.reduce((acc, s) => acc + s.probed_tokens, 0),
    [filteredServers]
  );

  const shownTools = useMemo(
    () => filteredServers.reduce((acc, s) => acc + s.tool_count, 0),
    [filteredServers]
  );

  const toggleRow = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleHeaderSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" || key === "rank" ? "asc" : "desc");
    }
  };

  const handleSelectSort = (value: string) => {
    const [k, d] = value.split(":") as [SortKey, SortDir];
    setSortKey(k);
    setSortDir(d);
  };

  const currentSelectValue = SORT_OPTIONS.some((opt) => opt.value === `${sortKey}:${sortDir}`)
    ? `${sortKey}:${sortDir}`
    : "probed_tokens:desc";

  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <a
          href="/"
          onClick={(e) => go(e, "/")}
          className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </a>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/solutions/mcp-reliability-audit"
            onClick={(e) => go(e, "/solutions/mcp-reliability-audit")}
            className="text-[13px] font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink"
          >
            MCP Reliability Audit
          </a>
          <a
            href="/diagnostic"
            onClick={(e) => go(e, "/diagnostic")}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[13px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <span>5-Day MCP Diagnostic</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <header className="space-y-4 border-b border-line pb-8">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-red-600 dark:text-red-400">
          Empirical MCP Benchmark · Updated 2026-11-29 (Audited 25 / 25 Servers)
        </p>
        <h1 className="max-w-[920px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[46px]">
          The Top 25 Official MCP Server Token &amp; Schema Tax Index
        </h1>
        <p className="max-w-[820px] text-[16px] leading-[26px] text-muted">
          Every official MCP server below was probed live over stdio against pinned package versions and commits using{" "}
          <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[13.5px] text-ink">ctxvitals</code>,{" "}
          <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[13.5px] text-ink">mcp-tax</code>, and{" "}
          <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[13.5px] text-ink">canimcp</code>. Before a
          user types a single prompt, these 25 servers inject{" "}
          <strong className="font-semibold text-ink">311,658 tokens</strong> across{" "}
          <strong className="font-semibold text-ink">688 tools</strong> and{" "}
          <strong className="font-semibold text-ink">1,246,594 schema bytes</strong> into model context.
        </p>
      </header>

      <section aria-label="Index Totals" className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
            Total Pre-Prompt Tokens
          </p>
          <p className="numeral mt-1.5 font-mono text-[26px] font-bold text-red-600 dark:text-red-400">
            311,658
          </p>
          <p className="mt-1 text-[12px] text-muted">Across all 25 audited MCP servers</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
            Total Declared Tools
          </p>
          <p className="numeral mt-1.5 font-mono text-[26px] font-bold text-ink">688</p>
          <p className="mt-1 text-[12px] text-muted">Avg 453.0 tokens per tool</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
            Raw Schema Footprint
          </p>
          <p className="numeral mt-1.5 font-mono text-[26px] font-bold text-ink">1,246,594 B</p>
          <p className="mt-1 text-[12px] text-muted">1217.4 KB JSON schema payload</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
            Sentry + Linear Alone
          </p>
          <p className="numeral mt-1.5 font-mono text-[26px] font-bold text-ink">132,915</p>
          <p className="mt-1 text-[12px] text-muted">42.6% of the entire 25-server index</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
            Static Compatibility Audit
          </p>
          <p className="numeral mt-1.5 font-mono text-[24px] font-bold text-ink">9E · 4W · 330A</p>
          <p className="mt-1 text-[12px] text-muted">0 root oneOf bugs · 16 clean servers</p>
        </div>
      </section>

      <section
        aria-label="Concentration finding"
        className="mt-6 rounded-2xl border border-line border-l-4 border-l-red-600 bg-surface p-5 dark:border-l-red-500"
      >
        <h2 className="text-[16px] font-semibold text-ink">
          Concentration Finding: 2 Servers Account for 42.6% of All Context Tax (132,915 / 311,658 Tokens)
        </h2>
        <p className="mt-2 text-[14px] leading-[22px] text-muted">
          <strong className="text-ink">Sentry MCP</strong> (72,333 tokens, 76 tools, 52.13% of bytes inside{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12.5px] text-ink">outputSchema</code>) and{" "}
          <strong className="text-ink">Linear MCP</strong> (60,582 tokens, 198 tools, 47.77% inside{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12.5px] text-ink">outputSchema</code>)
          together burn <strong className="text-ink">132,915 pre-prompt tokens</strong>. Add Firecrawl (35,416), GitHub
          (31,697 default / 67,910 with all toolsets), Brave Search (31,231 across only 9 tools, 21,546 in{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12.5px] text-ink">brave_place_search</code>{" "}
          alone), and Notion (19,054), and the top 6 servers consume{" "}
          <strong className="text-ink">250,313 tokens (80.3%)</strong> of the entire 25-server benchmark.
        </p>

        <div
          className="mt-4 flex h-6 w-full overflow-hidden rounded-md bg-subtle font-mono text-[11px] font-bold text-white"
          role="img"
          aria-label="Proportional share of pre-prompt tokens across top MCP servers"
        >
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "23.21%", backgroundColor: "#C83E2B" }}
            title="Sentry: 72,333 tokens"
          >
            Sentry 23.2%
          </div>
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "19.44%", backgroundColor: "#E05A2B" }}
            title="Linear: 60,582 tokens"
          >
            Linear 19.4%
          </div>
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "11.36%", backgroundColor: "#B45309" }}
            title="Firecrawl: 35,416 tokens"
          >
            Firecrawl 11.4%
          </div>
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "10.17%", backgroundColor: "#1D4ED8" }}
            title="GitHub: 31,697 tokens"
          >
            GitHub 10.2%
          </div>
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "10.02%", backgroundColor: "#2563EB" }}
            title="Brave: 31,231 tokens"
          >
            Brave 10.0%
          </div>
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "6.11%", backgroundColor: "#4F46E5" }}
            title="Notion: 19,054 tokens"
          >
            Notion 6.1%
          </div>
          <div
            className="flex items-center justify-center overflow-hidden whitespace-nowrap px-1"
            style={{ width: "19.68%", backgroundColor: "#0F766E" }}
            title="Other 19 servers: 61,345 tokens"
          >
            Other 19 (19.7%)
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#C83E2B" }} />
            Sentry (72,333)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#E05A2B" }} />
            Linear (60,582)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#B45309" }} />
            Firecrawl (35,416)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#1D4ED8" }} />
            GitHub (31,697)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#2563EB" }} />
            Brave Search (31,231)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#4F46E5" }} />
            Notion (19,054)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: "#0F766E" }} />
            Remaining 19 Servers (61,345)
          </span>
        </div>
      </section>

      <section aria-label="Filter and sort controls" className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-[260px] flex-1 max-w-[380px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
            aria-hidden="true"
          />
          <input
            id="searchInput"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search server, repo, tool name, or finding..."
            aria-label="Search MCP servers"
            className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-[14px] text-ink placeholder:text-faint focus:border-control focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter servers">
          {FILTER_OPTIONS.map((opt) => {
            const active = activeFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveFilter(opt.key)}
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line bg-surface text-muted hover:border-control hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[13px] text-muted">
          <label htmlFor="sortSelect" className="font-medium">
            Sort:
          </label>
          <select
            id="sortSelect"
            value={currentSelectValue}
            onChange={(e) => handleSelectSort(e.target.value)}
            className="rounded-xl border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-ink focus:border-control focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section aria-label="Top 25 MCP Leaderboard Table" className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table id="mcpTable" className="w-full border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-line bg-subtle text-[11.5px] uppercase tracking-wider text-faint">
              <th className="px-3.5 py-3 font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("rank")}
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  <span>#</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
              <th className="px-3.5 py-3 font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("name")}
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  <span>MCP Server &amp; Package</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
              <th className="px-3.5 py-3 text-right font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("probed_tokens")}
                  className="inline-flex items-center justify-end gap-1 hover:text-ink"
                >
                  <span>Pre-Prompt Tokens</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
              <th className="px-3.5 py-3 text-right font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("tool_count")}
                  className="inline-flex items-center justify-end gap-1 hover:text-ink"
                >
                  <span>Tools</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
              <th className="px-3.5 py-3 text-right font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("tokens_per_tool")}
                  className="inline-flex items-center justify-end gap-1 hover:text-ink"
                >
                  <span>Tok / Tool</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
              <th className="px-3.5 py-3 text-right font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("schema_bytes")}
                  className="inline-flex items-center justify-end gap-1 hover:text-ink"
                >
                  <span>Schema Bytes</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
              <th className="px-3.5 py-3 font-semibold whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleHeaderSort("finding_score")}
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  <span>canimcp / outputSchema Findings</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredServers.map((s) => {
              const pct = Math.max(1.5, Math.round((s.probed_tokens / maxTokens) * 1000) / 10);
              const fillColor =
                s.probed_tokens >= 15000
                  ? "#C83E2B"
                  : s.probed_tokens >= 4000
                  ? "#B45309"
                  : "#0F766E";
              const isOpen = openIds.includes(s.id);
              const repoUrl = `https://github.com/${s.repo}`;

              return (
                <Fragment key={s.id}>
                  <tr
                    onClick={() => toggleRow(s.id)}
                    className="cursor-pointer border-b border-line/70 transition-colors hover:bg-row-hover"
                  >
                    <td className="numeral px-3.5 py-3 font-mono text-faint">
                      <span className="inline-flex items-center gap-1">
                        {isOpen ? (
                          <ChevronDown className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                        )}
                        <span>{s.rank}</span>
                      </span>
                    </td>
                    <td className="px-3.5 py-3">
                      <span className="block font-semibold text-ink">{s.name}</span>
                      <span className="block font-mono text-[11.5px] text-faint">
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline decoration-line underline-offset-2 hover:text-ink"
                        >
                          {s.repo}
                        </a>{" "}
                        · {s.version}
                      </span>
                    </td>
                    <td className="numeral min-w-[140px] px-3.5 py-3 text-right font-mono">
                      <strong className="font-semibold text-ink">{fmt(s.probed_tokens)}</strong>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-subtle">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: fillColor }}
                        />
                      </div>
                    </td>
                    <td className="numeral px-3.5 py-3 text-right font-mono text-ink">
                      {fmt(s.tool_count)}
                    </td>
                    <td className="numeral px-3.5 py-3 text-right font-mono text-muted">
                      {fmt(s.tokens_per_tool)}
                    </td>
                    <td className="numeral px-3.5 py-3 text-right font-mono text-muted">
                      {fmt(s.schema_bytes)}
                    </td>
                    <td className="px-3.5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {s.error_count > 0 && (
                          <span className="rounded-full bg-red-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-red-700 dark:text-red-300">
                            {s.error_count} ERROR
                          </span>
                        )}
                        {s.warn_count > 0 && (
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                            {s.warn_count} WARN
                          </span>
                        )}
                        {s.outputschema_count > 0 && (
                          <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-800 dark:text-indigo-300">
                            {s.outputschema_count} outputSchema
                          </span>
                        )}
                        {s.findings_len === 0 && (
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                            CLEAN
                          </span>
                        )}
                        {s.archived && (
                          <span className="rounded-full border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-faint">
                            ARCHIVED
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>

                  {isOpen && (
                    <tr className="border-b border-line bg-subtle/60">
                      <td colSpan={7} className="px-5 py-4">
                        <p className="text-[13px] leading-[21px] text-ink">{s.notes}</p>
                        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
                              Heaviest Tools
                            </p>
                            {s.top_tools.length > 0 ? (
                              <ul className="mt-1.5 divide-y divide-line/60 font-mono text-[12px] text-muted">
                                {s.top_tools.map((t) => (
                                  <li key={t.name} className="py-1">
                                    <strong className="text-ink">{t.name}</strong>: {fmt(t.tokens)} tok ({fmt(t.bytes)} B)
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="mt-1.5 text-[12px] text-faint">No individual tool breakdown recorded.</p>
                            )}
                          </div>

                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
                              Static Findings &amp; Client Parity
                            </p>
                            {s.findings.length > 0 ? (
                              <ul className="mt-1.5 divide-y divide-line/60 font-mono text-[12px] text-muted">
                                {s.findings.map((f, idx) => {
                                  const sev = (f.severity || "info").toUpperCase();
                                  const target = f.tool
                                    ? ` [${f.tool}]`
                                    : f.count
                                    ? ` (${f.count} tools)`
                                    : "";
                                  return (
                                    <li key={`${f.rule}-${idx}`} className="py-1">
                                      <strong className="text-ink">
                                        {sev} · {f.rule}
                                        {target}
                                      </strong>{" "}
                                      ({f.client || ""}): {f.detail || ""}
                                    </li>
                                  );
                                })}
                              </ul>
                            ) : (
                              <p className="mt-1.5 text-[12px] text-faint">
                                Zero static compatibility findings in canimcp 0.1.0 corpus 2026.10.16.
                              </p>
                            )}
                          </div>

                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-faint">
                              Provenance
                            </p>
                            <div className="mt-1.5 space-y-1 font-mono text-[12px] text-muted">
                              <p>Commit: {s.commit || "n/a"}</p>
                              <p>Audited: {s.audited_at || "n/a"}</p>
                              <p>Root oneOf bugs: {s.root_oneof_bugs}</p>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </section>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-faint">
        <span>
          Showing {filteredServers.length} of {MCP_INDEX_DATA.totals.servers} servers ({fmt(shownTokens)} tokens,{" "}
          {fmt(shownTools)} tools)
        </span>
        <span>Click any row to inspect exact commit hash, top heaviest tools, and full static probe notes.</span>
      </div>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-6 md:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-faint">
              Fixed-Scope Engineering Audit
            </p>
            <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-ink">
              Running internal MCP servers in production?
            </h2>
            <p className="mt-2 max-w-[680px] text-[14.5px] leading-[23px] text-muted">
              I run a fixed-scope <strong className="text-ink">5-Day MCP &amp; Agent Reliability Diagnostic</strong>{" "}
              ($2,500 intro / $3,500 standard) covering pre-prompt token bloat, cross-client schema drops,
              shell-guardrail bypasses, and PR-ready patches targeting your actual repository.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/diagnostic"
              onClick={(e) => go(e, "/diagnostic")}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
            >
              <span>Read the 5-Day Spec</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_META.email}?subject=${encodeURIComponent("5-Day MCP & Agent Reliability Diagnostic")}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-line bg-canvas px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
            >
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>Email {SITE_META.email}</span>
            </a>
          </div>
        </div>
      </section>

      <aside className="mt-8 border-t border-line pt-6 text-[13px] leading-[21px] text-muted">
        <p>
          <strong className="text-ink">Methodology &amp; Verification:</strong> Data generated directly from{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">mcp_leaderboard.json</code>{" "}
          (25/25 audited servers, last updated 2026-11-29). Token counts reflect{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">tools/list</code> schema
          payload footprint over live stdio startup (default configuration; GitHub MCP also measured at 67,910 tokens /
          94 tools with all toolsets enabled). Static compatibility checks run via{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">canimcp 0.1.0</code> corpus{" "}
          <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[12px] text-ink">2026.10.16</code> targeting
          Claude Code and Codex schema parsers. Maintained by Prince Jain, Full-Stack &amp; AI Systems Engineer.
        </p>
      </aside>
    </main>
  );
}
