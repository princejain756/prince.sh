import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { AuthorCard } from "../components/AuthorCard";
import { SOLUTIONS_DATA, type SolutionSpec } from "../data/seoPages";
import { SITE_META } from "../data/siteData";

interface SolutionsPageProps {
  slug: string | null;
  onNavigate: (path: string) => void;
}

export function SolutionsPage({ slug, onNavigate }: SolutionsPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const active: SolutionSpec | undefined = slug
    ? SOLUTIONS_DATA.find((item) => item.slug === slug)
    : undefined;

  if (slug && active) {
    return (
      <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
          <a
            href="/solutions"
            onClick={(e) => go(e, "/solutions")}
            className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All engineering solutions</span>
          </a>
          <span className="font-mono text-[13px] text-faint">
            {active.code} · {active.category}
          </span>
        </div>

        <article className="space-y-10">
          <header className="space-y-4 border-b border-line pb-8">
            <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
              {active.category} · {active.primaryKeyword}
            </p>
            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[46px]">
              {active.title}
            </h1>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[12px] uppercase tracking-wider text-faint">Direct Summary</p>
              <p className="mt-2 text-[16px] leading-[26px] text-ink">{active.tldr}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="/contact"
                onClick={(e) => go(e, "/contact")}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Scope this solution</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(`Scope inquiry: ${active.title}`)}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <span>Email {SITE_META.email}</span>
              </a>
              <a
                href={active.relatedWorkHref}
                onClick={(e) => go(e, active.relatedWorkHref)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <span>{active.relatedWorkLabel}</span>
                <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
              {active.slug === "mcp-reliability-audit" && (
                <>
                  <a
                    href="/diagnostic"
                    onClick={(e) => go(e, "/diagnostic")}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
                  >
                    <span>5-Day Diagnostic ($2,500 intro)</span>
                    <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </a>
                  <a
                    href="/mcp-index"
                    onClick={(e) => go(e, "/mcp-index")}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
                  >
                    <span>Top 25 MCP Index</span>
                    <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          </header>

          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-6">
              <h2 className="text-[20px] font-semibold text-ink">Concrete Deliverables</h2>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-[24px] text-muted">
                {active.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-6">
              <h2 className="text-[20px] font-semibold text-ink">Architecture &amp; Tradeoffs</h2>
              <p className="mt-3 text-[15px] leading-[24px] text-muted">{active.architectureSummary}</p>
              <ul className="mt-4 space-y-2 text-[14px] leading-[22px] text-muted">
                {active.tradeoffs.map((t) => (
                  <li key={t} className="border-l-2 border-line pl-3">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="proof-heading">
            <h2 id="proof-heading" className="mb-3 text-[20px] font-semibold text-ink">
              Verified Production Proof
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-line text-[12px] uppercase tracking-wider text-faint">
                    <th className="px-4 py-3 font-medium">System</th>
                    <th className="px-4 py-3 font-medium">Measured Value</th>
                    <th className="px-4 py-3 font-medium">Boundary</th>
                    <th className="px-4 py-3 font-medium">Reference</th>
                  </tr>
                </thead>
                <tbody>
                  {active.proofRows.map((row) => (
                    <tr key={row.metric} className="border-b border-line/70 last:border-b-0">
                      <td className="px-4 py-3 font-semibold text-ink">{row.metric}</td>
                      <td className="numeral px-4 py-3 font-mono text-ink">{row.measured}</td>
                      <td className="px-4 py-3 text-muted">{row.boundary}</td>
                      <td className="px-4 py-3">
                        <a
                          href={row.sourceUrl}
                          onClick={(e) => {
                            if (row.sourceUrl.startsWith("https://www.prince.sh/")) {
                              go(e, row.sourceUrl.replace("https://www.prince.sh", ""));
                            }
                          }}
                          className="inline-flex items-center gap-1 font-medium text-ink underline decoration-line underline-offset-4"
                        >
                          <span>{row.sourceLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="mb-4 text-[20px] font-semibold text-ink">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {active.faqs.map((faq) => (
                <details key={faq.question} open className="rounded-2xl border border-line bg-surface p-5">
                  <summary className="cursor-pointer text-[16px] font-semibold text-ink">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-[15px] leading-[24px] text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <AuthorCard onNavigate={onNavigate} />
        </article>
      </main>
    );
  }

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
        <span className="font-mono text-[13px] text-faint">
          {SOLUTIONS_DATA.length} Scoped Engineering &amp; Growth Offerings
        </span>
      </div>

      <header className="space-y-3 border-b border-line pb-8">
        <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
          Prince Jain · Web, Growth &amp; Systems Solutions
        </p>
        <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
          Website Development, Marketing &amp; AI Systems Solutions
        </h1>
        <p className="prose-measure text-[16px] leading-[26px] text-muted">
          Scoped engineering and growth engagements backed by 20+ shipped websites, verified Google/Meta Ads and Search Console results, production venue and ERP stacks, and open-source AI developer CLIs.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="/contact"
            onClick={(e) => go(e, "/contact")}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity hover:opacity-90"
          >
            <span>Open project scoping builder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/mcp-index"
            onClick={(e) => go(e, "/mcp-index")}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <span>Top 25 MCP Index</span>
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
          <a
            href="/diagnostic"
            onClick={(e) => go(e, "/diagnostic")}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <span>5-Day MCP Diagnostic</span>
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {SOLUTIONS_DATA.map((item) => (
          <a
            key={item.slug}
            href={`/solutions/${item.slug}`}
            onClick={(e) => go(e, `/solutions/${item.slug}`)}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors duration-150 hover:border-control hover:bg-subtle"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[12px] uppercase tracking-wider text-faint">
                  {item.code} · {item.category}
                </span>
                <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
              <h2 className="mt-2.5 text-[20px] font-semibold tracking-tight text-ink">{item.title}</h2>
              <p className="mt-2 text-[14px] leading-[22px] text-muted">{item.description}</p>
            </div>
            <p className="mt-4 font-mono text-[12px] text-faint">Target: {item.primaryKeyword}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
