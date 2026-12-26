import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ENTITY_IDENTITY, EVIDENCE_ROWS } from "../data/seoPages";

interface EvidencePageProps {
  onNavigate: (path: string) => void;
}

export function EvidencePage({ onNavigate }: EvidencePageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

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
        <span className="font-mono text-[13px] text-faint">Verified Production &amp; Benchmark Registry</span>
      </div>

      <article className="space-y-8">
        <header className="space-y-3 border-b border-line pb-7">
          <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
            {ENTITY_IDENTITY.name} · Evidence Ledger
          </p>
          <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
            Engineering Evidence Registry
          </h1>
          <p className="prose-measure text-[16px] leading-[26px] text-muted">
            Every metric published across prince.sh links back to a bounded measurement scope, repository diff, or live system. Operational bookings, POS counter orders, and payment transactions are reported in separate ledgers and never summed together.
          </p>
        </header>

        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-wider text-faint">
                <th className="px-4 py-3 font-medium">System / Claim</th>
                <th className="px-4 py-3 font-medium">Measured Value</th>
                <th className="px-4 py-3 font-medium">Scope &amp; Boundary</th>
                <th className="px-4 py-3 font-medium">Verification</th>
              </tr>
            </thead>
            <tbody>
              {EVIDENCE_ROWS.map((row) => (
                <tr key={row.metric} className="border-b border-line/70 last:border-b-0">
                  <td className="px-4 py-3.5 font-semibold text-ink">{row.metric}</td>
                  <td className="numeral px-4 py-3.5 font-mono text-ink">{row.measured}</td>
                  <td className="px-4 py-3.5 text-muted">{row.boundary}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <a
                      href={row.sourceUrl}
                      target={row.sourceUrl.startsWith("https://www.prince.sh/") ? undefined : "_blank"}
                      rel={row.sourceUrl.startsWith("https://www.prince.sh/") ? undefined : "noopener noreferrer"}
                      onClick={(e) => {
                        if (row.sourceUrl.startsWith("https://www.prince.sh/")) {
                          go(e, row.sourceUrl.replace("https://www.prince.sh", ""));
                        }
                      }}
                      className="inline-flex items-center gap-1 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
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

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="/solutions"
            onClick={(e) => go(e, "/solutions")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <span>Explore Solutions</span>
          </a>
          <a
            href="/contact"
            onClick={(e) => go(e, "/contact")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity hover:opacity-90"
          >
            <span>Scope a Project</span>
          </a>
        </div>
      </article>
    </main>
  );
}
