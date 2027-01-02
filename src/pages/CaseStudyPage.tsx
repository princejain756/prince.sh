import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { AuthorCard } from "../components/AuthorCard";
import { ALL_VERIFIED_PRS, NPM_PACKAGES, PORTFOLIO_METRICS, SITE_META, VIDEO_DEMOS } from "../data/siteData";
import { BrandMark } from "../components/BrandMark";
import { VenueEvidenceSwitcher } from "../components/VenueEvidenceSwitcher";
import { YouTubeFacade } from "../components/YouTubeFacade";

export type CaseStudySlug = "payproof-ai" | "venue-os" | "reachline" | "open-source";

interface CaseStudyPageProps {
  slug: CaseStudySlug;
  onNavigate: (path: string) => void;
}

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const payproofDemo = VIDEO_DEMOS.find((v) => v.id === "asszjyEA454") ?? VIDEO_DEMOS[0];
  const reachlineDemo = VIDEO_DEMOS.find((v) => v.id === "Goedkk9zhSo") ?? VIDEO_DEMOS[1];

  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-6 md:px-6 md:pt-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <a
          href="/#selected-work"
          onClick={(e) => go(e, "/")}
          className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to selected work</span>
        </a>
        <span className="font-mono text-[13px] text-faint">
          {slug === "payproof-ai"
            ? "Infriqa DBO Challenge Edition 1 · #2 Runner-Up (4.20/5)"
            : slug === "venue-os"
              ? "Production venue system · Bengaluru"
              : slug === "reachline"
                ? "Condense Core benchmark · 2026-11-29"
                : SITE_META.metricsDate}
        </span>
      </div>

      {slug === "payproof-ai" && (
        <article className="space-y-10">
          <header className="grid grid-cols-1 gap-8 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-medium text-muted">
                <BrandMark id="postgresql" size={20} />
                <BrandMark id="python" size={18} />
                <span>2nd Place Runner-Up (4.20/5) · Infriqa DBO Edition 1 · 900+ Participants</span>
              </div>
              <h1 className="mt-2.5 text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
                PayProof AI
              </h1>
              <p className="prose-measure mt-3.5 text-[17px] leading-[27px] text-muted">
                Deterministic accounts-payable verification firewall built as a solo entry (Team princejain756) by Prince Jain. An untrusted LLM extracts structured invoice claims, while a single row-locked, lease-fenced PostgreSQL 16 transaction enforces seven bank-registry and quantity checks before authorizing any payout.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-surface p-4 lg:col-span-5">
              <div>
                <dt className="text-[13px] text-faint">Competition rank</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">#2 of 900+ (4.20/5)</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Prompt tokens cut</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">-96.5% / -96.7%</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Mixed p50 latency</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">321.9 ms (22.7x)</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Security holdout</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">80/80 · 0 leaks</dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="payproof-desk-heading">
            <h2 id="payproof-desk-heading" className="mb-3 text-[19px] font-semibold text-ink">
              Forensic AP verification desk
            </h2>
            <div className="overflow-hidden rounded-2xl border border-line bg-media">
              <div className="aspect-video w-full">
                <img
                  src="/captures/payproof-live.webp"
                  alt="PayProof AI three-way verification desk holding an invoice after detecting a 4-case short shipment, beneficiary bank-account swap, and quarantined prompt-injection override"
                  width={1440}
                  height={810}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-2.5 text-[14px] text-muted">
              Live PayProof AI review desk comparing purchase order PO-7781 (48 cases), goods receipt GRN-4092 (44 cases received), vendor invoice INV-2026-8849, registered beneficiary bank account, and quarantined prompt-injection text.
            </p>
          </section>

          <section aria-labelledby="payproof-boundary-heading" className="rounded-2xl border border-line bg-surface p-5">
            <h2 id="payproof-boundary-heading" className="text-[16px] font-semibold text-ink">
              Hard trust boundary: AI extracts, PostgreSQL 16 authorizes
            </h2>
            <p className="mt-1 text-[14px] text-muted">
              Every invoice flows through three isolated layers so spoofed beneficiary accounts, short-shipped quantities, replay attacks, and embedded prompt injections authorize zero payout.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-line pt-4 md:grid-cols-3">
              <div>
                <p className="font-mono text-[13px] font-medium text-ink">1. Pre-LLM scrub &amp; pg_trgm retrieval</p>
                <p className="mt-1 text-[14px] text-muted">
                  64 KiB ingress cap, deterministic EDI and duplicate-replay short-circuiting, prompt-injection scrubber, and pg_trgm top-5 vendor retrieval cut prompt tokens by 90.0% beyond routing alone.
                </p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-medium text-ink">2. Privilege-separated roles</p>
                <p className="mt-1 text-[14px] text-muted">
                  Three isolated PostgreSQL 16 roles separate DDL migrations (payproof), zero-table API RPCs (payproof_api via 4 SECURITY DEFINER functions), and non-superuser worker DML (payproof_worker).
                </p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-medium text-ink">3. Atomic 7-check kernel</p>
                <p className="mt-1 text-[14px] text-muted">
                  One row-locked, lease-fenced transaction validates supplier, PO, receipt, math in integer minor units and exact Fraction quantities, bank registry hash, policy cap, and replay uniqueness (0 duplicate settlements).
                </p>
              </div>
            </div>
          </section>

          <section className="prose-measure space-y-6 border-t border-line pt-8">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Measured ablation &amp; operations telemetry</h2>
              <p className="mt-2 text-[16px] leading-[26px] text-muted">
                On Infriqa Managed Hosting (HEALTH 100%, RISK 0), the operated stack cut prompt tokens 96.5% against the unoptimized reference arm and 89.6% against routing-only while exporting 126 traces and 513 tagged OTLP spans at a 100% attestation match rate to Infriqa AI Operations. On the split-role production mirror across 72 scored cases (N = 18 per arm), pg_trgm retrieval reduced prompt tokens from 52,039 to 5,216 (96.7% lower than the 156,533-token reference arm) and sped mixed p50 latency 22.7x from 7,310.9 ms to 321.9 ms with 18/18 binary accuracy and zero PostgreSQL ledger discrepancies.
              </p>
            </div>

            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Verification gates</h2>
              <ul className="mt-3 space-y-3 text-[16px] leading-[26px] text-muted">
                <li>
                  <strong className="font-medium text-ink">80/80 seeded security holdout:</strong> 56 curated adversarial cases across 13 attack families plus 24 seeded mutations across 4 families executed under non-superuser payproof_worker with zero unauthorized releases.
                </li>
                <li>
                  <strong className="font-medium text-ink">Full CI and crash-recovery gates:</strong> 290 pytest tests, 8/8 Node frontend tests, 7/7 headless Chromium E2E checks across desktop and mobile viewports, SIGKILL and natural lease-expiry fencing tests, plus automated HEAD~1 git worktree rollback checks.
                </li>
                <li>
                  <strong className="font-medium text-ink">Zero false authorizations across live runs:</strong> Both the Managed Hosting canary and the 72-case equal-capacity mirror ablation recorded zero false authorizations and zero duplicate DB settlements.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Watch the 4:29 walkthrough</h2>
              <div className="mt-4">
                <YouTubeFacade demo={payproofDemo} />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-[14px]">
              <a
                href="https://payproof-ai-dev.infriqa.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-accent px-5 py-2 font-medium text-accent-ink"
              >
                <span>Open Infriqa Managed live app</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://payproof.prince.sh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>Split-role production mirror</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/princejain756/payproof-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>GitHub source &amp; benchmarks</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://infriqa.ai/hackathon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>Official Infriqa leaderboard</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://doi.org/10.5281/zenodo.25903113"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>Zenodo DOI benchmark paper</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </article>
      )}

      {slug === "venue-os" && (
        <article className="space-y-9">
          <header className="grid grid-cols-1 gap-6 border-b border-line pb-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-medium text-muted">
                <BrandMark id="adelev8" size={30} framed />
                <BrandMark id="biggbounce" size={32} framed />
                <span>Production systems</span>
              </div>
              <h1 className="mt-2.5 text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
                Adelev8 Venue OS
              </h1>
              <p className="prose-measure mt-3 text-[16px] leading-[25px] text-muted md:text-[17px] md:leading-[26px]">
                Full-Stack Software Engineer at Adelev8. End-to-end admission, kiosk, point-of-sale, payment reconciliation, and turnstile hardware platform built for Bigg Bounce, a 30,000 sq ft entertainment venue in Bengaluru.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-surface p-4 lg:col-span-5">
              <div>
                <dt className="text-[13px] text-faint">QR check (token + DB lock)</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">&lt; 180 ms</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Peak day tickets issued</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">994</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Same-day gate check-ins</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">937 unique</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Venue footprint</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">30,000 sq ft</dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="venue-evidence-heading">
            <h2 id="venue-evidence-heading" className="mb-3 text-[19px] font-semibold text-ink">
              Venue views
            </h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <VenueEvidenceSwitcher />
              </div>
              <aside className="rounded-2xl border border-line bg-surface p-5 lg:col-span-4">
                <p className="font-mono text-[12px] font-medium uppercase tracking-wider text-faint">
                  Gate Verification Mechanics
                </p>
                <dl className="mt-4 space-y-4 text-[14px]">
                  <div className="border-b border-line pb-3">
                    <dt className="font-semibold text-ink">First scan (ENTRY_GRANTED)</dt>
                    <dd className="mt-1 text-muted">
                      Validates SHA-256 QR token signature and admits 4 guests on Pass BB-948201 in one atomic PostgreSQL transaction.
                    </dd>
                  </div>
                  <div className="border-b border-line pb-3">
                    <dt className="font-semibold text-ink">Repeat scan (ENTRY_DENIED)</dt>
                    <dd className="mt-1 text-muted">
                      Anti-passback state lock rejects repeat use of an already redeemed pass in under 180 ms.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Captured terminal controls</dt>
                    <dd className="mt-1 text-muted">
                      Scan Again and Print Pass shown inside the preview image are captured operator console controls. Switch views using the three tabs above.
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          <section aria-labelledby="gate-boundary-heading" className="rounded-2xl border border-line bg-surface p-5">
            <h2 id="gate-boundary-heading" className="text-[16px] font-semibold text-ink">
              Gate scan path and timing boundary (&lt; 180 ms)
            </h2>
            <p className="mt-1 text-[14px] text-muted">
              Measured from gate API request receipt through payload signature check and PostgreSQL entry-state lock to turnstile response.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-line pt-4 md:grid-cols-3">
              <div>
                <p className="font-mono text-[13px] font-medium text-ink">1. Signed payload check</p>
                <p className="mt-1 text-[14px] text-muted">Verify SHA-256 QR token signature and active session slot window.</p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-medium text-ink">2. Atomic DB entry lock</p>
                <p className="mt-1 text-[14px] text-muted">First scan clears entry; repeat presentation hits ENTRY_DENIED anti-passback lock.</p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-medium text-ink">3. Gate relay signal</p>
                <p className="mt-1 text-[14px] text-muted">Return pass/deny result to Turnstile Gate A-02 controller and audit log.</p>
              </div>
            </div>
          </section>

          <section className="prose-measure space-y-6 border-t border-line pt-8">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">What I owned</h2>
              <p className="mt-2 text-[16px] leading-[26px] text-muted">
                Designed and built the direct web booking funnel, self-service lobby kiosks, cashier and F&amp;B POS terminals, ESC/POS thermal receipt printing, turnstile QR verification integration, dynamic Razorpay UPI reconciliation, digital safety waivers, and rain-day ticket transfers across 46 iterative PostgreSQL schema migrations.
              </p>
            </div>

            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Key engineering decisions</h2>
              <ul className="mt-3 space-y-3 text-[16px] leading-[26px] text-muted">
                <li>
                  <strong className="font-medium text-ink">Atomic slot holds in Redis:</strong> Pending Razorpay UPI checkouts reserve session capacity atomically with bounded expiry so weekend rushes cannot double-book sessions while payments settle asynchronously.
                </li>
                <li>
                  <strong className="font-medium text-ink">Sub-180 ms anti-passback gate checks:</strong> Turnstile gates validate signed SHA-256 QR payloads and transition entry state atomically so an already redeemed pass cannot be scanned twice in sequence.
                </li>
                <li>
                  <strong className="font-medium text-ink">Idempotent webhook &amp; POS ledger:</strong> Separate booking (3,526 online orders) and counter POS (7,116 orders) streams reconcile against Razorpay webhooks without dropping partial payments or thermal print retries.
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-[14px]">
              <a
                href="https://panel.adelev8.com/ops/sandbox"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-accent px-5 py-2 font-medium text-accent-ink"
              >
                <span>Test live sandbox</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://biggbounce.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>Event archive</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </article>
      )}

      {slug === "reachline" && (
        <article className="space-y-10">
          <header className="grid grid-cols-1 gap-8 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-muted">
                <BrandMark id="condense" size={22} framed />
                <BrandMark id="bosch" size={18} />
                <span>Top 10 Official Showcase (condense-io/reachline) · Configure 2026 · Zeliot Condense x Bosch MPS</span>
              </div>
              <h1 className="mt-2.5 text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
                REACHLINE
              </h1>
              <p className="prose-measure mt-3.5 text-[17px] leading-[27px] text-muted">
                Real-time heavy-duty thermal reach triage for NH-75 Shiradi Ghat, built by Team Adelev8 Labs (CFG-44CH) for Zeliot Condense and Bosch Mobility Platforms &amp; Solutions.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-surface p-4 lg:col-span-5">
              <div>
                <dt className="text-[13px] text-faint">Sim (C1) to Reach (C3)</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">11 ms p50 / 18 ms p95</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Sim (C1) to Edge SSE (C5)</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">13 ms p50 / 21 ms p95</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">Kafka consumed (sim run)</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">214,976 msgs</dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">K8s restart (C4 ledger)</dt>
                <dd className="numeral mt-0.5 font-mono text-[15px] font-semibold text-ink">0 duplicate orders</dd>
              </div>
            </dl>
          </header>

          <section>
            <div className="overflow-hidden rounded-2xl border border-line bg-media">
              <div className="aspect-video w-full">
                <img
                  src="/captures/reachline-live.webp"
                  alt="REACHLINE dispatch dashboard displaying NH-75 terrain, coolant temperature curve, and turnout reach margin"
                  width={1440}
                  height={810}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-2.5 text-[14px] text-muted">
              Live dispatch interface mapping vehicle elevation, coolant/oil temperatures, and safest downhill or climb turnout margin before thermal limits trigger.
            </p>
          </section>

          <section className="prose-measure space-y-6 border-t border-line pt-8">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Architecture &amp; measured checks</h2>
              <p className="mt-2 text-[16px] leading-[26px] text-muted">
                Five Dockerized Condense Core pipeline units (reachline-sim C1, reachline-gate C2, reachline-reach C3, reachline-ledger C4, and reachline-edge-api C5) process simulated CAN telemetry and fault triggers across six Kafka topics (three partitions each, replication factor 2). In the 2026-11-29 rolling benchmark (n = 300 window), all 411 CSU Kenworth T660 CAN windows matched with zero drift, and a live Kubernetes RollingUpdate restart on the C4 ledger pod produced zero duplicate work orders.
              </p>
            </div>

            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">Watch the pitch walkthrough</h2>
              <div className="mt-4">
                <YouTubeFacade demo={reachlineDemo} />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-[14px]">
              <a
                href="https://reachline.prince.sh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-accent px-5 py-2 font-medium text-accent-ink"
              >
                <span>Open live REACHLINE</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/condense-io/reachline"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>Official condense-io/reachline repo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.condense.io/configure-2026"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2 font-medium text-ink hover:border-control hover:bg-subtle"
              >
                <span>Official Configure 2026 showcase</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </article>
      )}

      {slug === "open-source" && (
        <article className="space-y-10">
          <header className="grid grid-cols-1 gap-8 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-muted">
                <BrandMark id="github" size={18} />
                <BrandMark id="npm" size={20} />
                <span>Upstream open source and npm tooling</span>
              </div>
              <h1 className="mt-2.5 text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
                Open Source &amp; Developer CLIs
              </h1>
              <p className="prose-measure mt-3.5 text-[17px] leading-[27px] text-muted">
                {PORTFOLIO_METRICS.mergedPrs} merged upstream changes across {PORTFOLIO_METRICS.mergedPrsRepos} external repositories ({PORTFOLIO_METRICS.githubMergedPrs} GitHub merges in {PORTFOLIO_METRICS.githubMergedPrsRepos} external repos plus 1 SQLAlchemy merge via Gerrit) alongside {PORTFOLIO_METRICS.npmPackagesCount} published npm CLIs for AI agent evaluation, MCP policy enforcement, and static code hygiene.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-surface p-4 lg:col-span-5">
              <div>
                <dt className="text-[13px] text-faint">Merged PRs</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">
                  {PORTFOLIO_METRICS.mergedPrs} ({PORTFOLIO_METRICS.mergedPrsRepos} repos)
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">12m contributions</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">
                  {PORTFOLIO_METRICS.githubContributions12m.toLocaleString("en-US")}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">npm packages</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">
                  {PORTFOLIO_METRICS.npmPackagesCount} CLIs
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-faint">npm 30d window</dt>
                <dd className="numeral mt-0.5 font-mono text-[16px] font-semibold text-ink">
                  {PORTFOLIO_METRICS.npmDownloads30d.toLocaleString("en-US")} downloads
                </dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="prs-heading">
            <h2 id="prs-heading" className="text-[24px] font-semibold tracking-[-0.025em] text-ink">
              Verified upstream merges
            </h2>
            <p className="mt-1 text-[14px] text-muted">
              Snapshot checked 2026-12-06 against GitHub API and SQLAlchemy Gerrit.
            </p>

            <div className="mt-4 border-t border-line">
              {ALL_VERIFIED_PRS.map((pr) => (
                <a
                  key={`${pr.repo}-${pr.number}`}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-2 border-b border-line px-1 py-4 transition-colors duration-150 hover:bg-row-hover md:-mx-3 md:grid-cols-12 md:items-center md:gap-4 md:rounded-xl md:px-3"
                >
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2.5 font-mono text-[13px] font-medium text-ink">
                      <BrandMark id={pr.brandId} size={22} framed />
                      <span className="truncate">
                        {pr.repo}#{pr.number}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint group-hover:text-ink" aria-hidden="true" />
                    </div>
                    <p className="numeral mt-1 pl-[32px] font-mono text-[12px] text-faint">
                      {pr.stars} stars · {pr.mergedUtc}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <p className="font-mono text-[12px] text-faint">{pr.title}</p>
                    <p className="mt-1 text-[15px] leading-[22px] text-muted">
                      {pr.causeAndFix}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section aria-labelledby="npm-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="npm-heading" className="inline-flex items-center gap-2.5 text-[24px] font-semibold tracking-[-0.025em] text-ink">
                <BrandMark id="npm" size={24} />
                <span>Published npm CLI suite ({PORTFOLIO_METRICS.npmPackagesCount} packages)</span>
              </h2>
              <a
                href={SITE_META.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                <span>View on npm</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-1 text-[14px] text-muted">
              Measured download window: {PORTFOLIO_METRICS.npmWindow} ({PORTFOLIO_METRICS.npmDownloads30d.toLocaleString("en-US")} total downloads).
            </p>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface p-4">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-line font-mono text-[12px] text-faint">
                    <th className="py-2 pr-4 font-medium">Package</th>
                    <th className="py-2 pr-4 font-medium">Version</th>
                    <th className="py-2 pr-4 text-right font-medium">30d downloads</th>
                    <th className="py-2 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {NPM_PACKAGES.map((pkg) => (
                    <tr key={pkg.name} className="border-b border-line last:border-b-0">
                      <td className="py-2.5 pr-4 font-mono font-medium text-ink">
                        <a
                          href={pkg.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-line underline-offset-4 hover:decoration-ink"
                        >
                          {pkg.name}
                        </a>
                      </td>
                      <td className="numeral py-2.5 pr-4 font-mono text-faint">
                        {pkg.version}
                      </td>
                      <td className="numeral py-2.5 pr-4 text-right font-mono text-ink">
                        {pkg.downloads30d}
                      </td>
                      <td className="py-2.5 text-muted">{pkg.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </article>
      )}

      {/* Next project & Hiring CTA bar */}
      <nav
        aria-label="Case study pagination"
        className="mt-14 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center"
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => go(e, "/contact")}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity hover:opacity-90"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SITE_META.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[14px] font-medium text-ink hover:border-control hover:bg-subtle"
          >
            <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
          <a
            href={`mailto:${SITE_META.email}`}
            className="inline-flex min-h-[42px] items-center gap-1.5 px-2 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            <span>{SITE_META.email}</span>
          </a>
        </div>

        <div>
          {slug === "payproof-ai" && (
            <a
              href="/work/venue-os"
              onClick={(e) => go(e, "/work/venue-os")}
              className="inline-flex min-h-[42px] items-center gap-2 text-[14px] font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
            >
              <span>Next: Adelev8 Venue OS</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {slug === "venue-os" && (
            <a
              href="/work/reachline"
              onClick={(e) => go(e, "/work/reachline")}
              className="inline-flex min-h-[42px] items-center gap-2 text-[14px] font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
            >
              <span>Next: REACHLINE telemetry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {slug === "reachline" && (
            <a
              href="/work/open-source"
              onClick={(e) => go(e, "/work/open-source")}
              className="inline-flex min-h-[42px] items-center gap-2 text-[14px] font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
            >
              <span>Next: Upstream Open Source</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {slug === "open-source" && (
            <a
              href="/work/payproof-ai"
              onClick={(e) => go(e, "/work/payproof-ai")}
              className="inline-flex min-h-[42px] items-center gap-2 text-[14px] font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
            >
              <span>Next: PayProof AI (Infriqa #2)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </nav>

      <AuthorCard onNavigate={onNavigate} />
    </main>
  );
}
