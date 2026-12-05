import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Copy, FileText, Mail } from "lucide-react";
import {
  ADDITIONAL_EXPERIENCE,
  APP_STORE_APPS,
  CERTIFICATIONS,
  CLIENT_PLATFORMS,
  FEATURED_PRS,
  NPM_PACKAGES,
  PRIMARY_EXPERIENCE,
  PROOF_INDEX,
  SITE_META,
} from "../data/siteData";
import { ClientsShowcase } from "../components/ClientsShowcase";
import { CredentialsAndSocialSection } from "../components/CredentialsAndSocialSection";
import { CountUpNumber, Reveal } from "../components/MotionPrimitives";
import { PlatformsDirectory } from "../components/PlatformsDirectory";
import { TalksAndDemosSection } from "../components/TalksAndDemosSection";
import { VenueEvidenceSwitcher } from "../components/VenueEvidenceSwitcher";

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleRoute = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  return (
    <main className="mx-auto max-w-[1120px] px-5 pb-20 pt-5 md:px-6 md:pt-8">
      {/* 1. HERO: 15-SECOND RECRUITER SCAN */}
      <section aria-labelledby="hero-heading" className="border-b border-line pb-7 md:pb-9">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="text-[13px] leading-[20px] text-muted">
              {SITE_META.context}
            </p>
            <h1
              id="hero-heading"
              className="mt-1.5 text-[36px] font-semibold leading-[40px] tracking-[-0.045em] text-ink md:text-[52px] md:leading-[56px]"
            >
              {SITE_META.name}
            </h1>
            <p className="mt-1.5 text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-ink/90 md:text-[24px] md:leading-[30px]">
              {SITE_META.role}
            </p>
            <p className="prose-measure mt-3.5 text-[16px] leading-[26px] text-muted">
              {SITE_META.pitch}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="#selected-work"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <span>View selected work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Copied {SITE_META.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                    <span>{SITE_META.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] text-muted">
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
              >
                LinkedIn
              </a>
              <a
                href={SITE_META.mercorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
              >
                Mercor Certified
              </a>
              <a
                href={SITE_META.instagramPersonalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
              >
                Instagram (@princej.sh)
              </a>
              <a
                href={SITE_META.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
              >
                YouTube
              </a>
              <a
                href="https://www.agensi.io/creators/prince-jain"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
              >
                Agensi
              </a>
            </div>
          </div>

          <div className="hidden md:col-span-5 md:flex md:flex-col md:justify-start md:pt-1">
            <div className="border-t border-line">
              {PROOF_INDEX.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleRoute(e, item.href)}
                  className="group flex min-h-[54px] items-center justify-between gap-4 border-b border-line px-2 py-2.5 transition-colors duration-150 hover:bg-row-hover"
                >
                  <div className="min-w-0">
                    <span className="text-[15px] font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                      {item.label}
                    </span>
                    <p className="numeral mt-0.5 text-[14px] leading-[20px] text-muted">
                      {item.proof}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
            <p className="mt-2 px-2 text-[13px] text-faint">
              {SITE_META.metricsDate}
            </p>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="border-b border-line pb-14 pt-7 md:pb-[72px] md:pt-9"
      >
        <div>
          <h2
            id="selected-work-heading"
            className="text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-ink md:text-[22px] md:leading-[28px]"
          >
            Selected work
          </h2>
        </div>

        {/* 01. ADELEV8 VENUE OS */}
        <article className="mt-4 border-t border-line pt-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-accent">
                Production systems, Adelev8
              </p>
              <h3 className="mt-1.5 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                <a
                  href="/work/venue-os"
                  onClick={(e) => handleRoute(e, "/work/venue-os")}
                  className="hover:text-accent"
                >
                  Adelev8 Venue OS
                </a>
              </h3>
              <p className="mt-3 text-[16px] leading-[26px] text-muted">
                Direct ticketing, touch kiosks, cashier POS, ESC/POS thermal printing, and hardware QR turnstiles built for Bigg Bounce, a 30,000 sq ft entertainment venue in Bengaluru.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-line py-4">
                <div>
                  <dt className="text-[13px] text-faint">QR gate check</dt>
                  <dd className="numeral mt-0.5 font-mono text-[15px] font-medium text-ink">
                    &lt; 180 ms
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-faint">Peak day tickets</dt>
                  <dd className="numeral mt-0.5 font-mono text-[15px] font-medium text-ink">
                    994 issued
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-faint">Same-day gate check-ins</dt>
                  <dd className="numeral mt-0.5 font-mono text-[15px] font-medium text-ink">
                    937 unique
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-faint">Production stack</dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-ink">
                    Next.js, Redis, Razorpay
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
                <a
                  href="/work/venue-os"
                  onClick={(e) => handleRoute(e, "/work/venue-os")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
                >
                  <span>Read Venue OS case study</span>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </a>
                <a
                  href="https://adelev8.com/tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-ink"
                >
                  <span>Adelev8 tech showcase</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <VenueEvidenceSwitcher />
            </div>
          </div>
        </article>

        {/* 02. REACHLINE */}
        <Reveal>
        <article className="mt-12 border-t border-line pt-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-accent">
                Configure 2026 official showcase, Zeliot Condense x Bosch MPS
              </p>
              <h3 className="mt-1.5 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                <a
                  href="/work/reachline"
                  onClick={(e) => handleRoute(e, "/work/reachline")}
                  className="hover:text-accent"
                >
                  REACHLINE
                </a>
              </h3>
              <p className="mt-3 text-[16px] leading-[26px] text-muted">
                Real-time heavy-duty thermal reach triage for NH-75 Shiradi Ghat built by Team Adelev8 Labs (CFG-44CH). Simulated vehicle CAN telemetry runs through live Condense Core Kafka pipelines, validated against 411 real Kenworth T660 CAN windows.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 sm:grid-cols-3">
                <div>
                  <dt className="text-[13px] text-faint">Sim (C1) to Reach (C3)</dt>
                  <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                    11 ms p50 / 18 ms p95
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-faint">Kafka consumed (sim run)</dt>
                  <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                    214,976 msgs
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-faint">K8s restart (C4 ledger)</dt>
                  <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                    0 duplicate orders
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
                <a
                  href="/work/reachline"
                  onClick={(e) => handleRoute(e, "/work/reachline")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
                >
                  <span>Read REACHLINE case study</span>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </a>
                <a
                  href="https://reachline.prince.sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  <span>Launch live app</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.condense.io/configure-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 hover:text-ink"
                >
                  <span>Bosch x Condense</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <a
                href="/work/reachline"
                onClick={(e) => handleRoute(e, "/work/reachline")}
                className="block overflow-hidden rounded-[8px] border border-line bg-media transition-opacity duration-150 hover:opacity-95"
              >
                <div className="aspect-video w-full">
                  <img
                    src="/captures/reachline-live.webp"
                    alt="REACHLINE live telemetry console mapping NH-75 Shiradi Ghat elevation, coolant temperature, and turnout reach windows"
                    width={1440}
                    height={810}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </a>
              <p className="mt-2.5 text-[13px] text-muted">
                411 of 411 Kenworth T660 CAN windows matched with zero mismatches across five Condense pipeline units and six Kafka topics.
              </p>
            </div>
          </div>
        </article>
        </Reveal>

        {/* 03. UPSTREAM OPEN SOURCE & AI AGENT TOOLING */}
        <Reveal delayMs={60}>
        <article className="mt-12 border-t border-line pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-[13px] font-medium text-accent">
                Upstream open source and npm CLI tooling
              </p>
              <h3 className="mt-1.5 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                <a
                  href="/work/open-source"
                  onClick={(e) => handleRoute(e, "/work/open-source")}
                  className="hover:text-accent"
                >
                  47 merged upstream changes across 21 repositories
                </a>
              </h3>
            </div>

            <div className="numeral flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-muted">
              <span>46 GitHub (20 repos) + 1 Gerrit merge (SQLAlchemy)</span>
              <span>17 npm CLIs (3,812 / 30d)</span>
              <span>
                <CountUpNumber target={2246} /> contributions (12m)
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-line">
            {FEATURED_PRS.map((pr) => (
              <a
                key={`${pr.repo}-${pr.number}`}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 gap-2 border-b border-line px-1 py-4 transition-colors duration-150 hover:bg-row-hover md:-mx-3 md:grid-cols-12 md:items-baseline md:gap-4 md:rounded-[6px] md:px-3"
              >
                <div className="md:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-[13px] font-medium text-ink group-hover:text-accent">
                    <span>
                      {pr.repo}#{pr.number}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-faint group-hover:text-accent" aria-hidden="true" />
                  </div>
                  <p className="numeral mt-0.5 font-mono text-[13px] text-faint">
                    {pr.stars} stars · merged {pr.mergedUtc}
                  </p>
                </div>
                <p className="text-[15px] leading-[22px] text-muted md:col-span-8">
                  {pr.causeAndFix}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
            <a
              href="/work/open-source"
              onClick={(e) => handleRoute(e, "/work/open-source")}
              className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
            >
              <span>Inspect all upstream PRs and 17 npm CLIs</span>
              <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </a>
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 hover:text-ink"
            >
              <span>GitHub profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
        </Reveal>
      </section>

      {/* 3. CLIENTS & DEPLOYED SYSTEMS */}
      <ClientsShowcase />

      {/* 4. PRESENTATIONS, TALKS & VIDEO DEMOS */}
      <TalksAndDemosSection />

      {/* 5. MERCOR, MICRO1, LINKEDIN EMBEDS & BOOKS */}
      <CredentialsAndSocialSection />

      {/* 6. ALL PLATFORMS & PROFILES DIRECTORY */}
      <PlatformsDirectory />

      {/* 7. EXPERIENCE & PROFILE */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-b border-line py-14 md:py-[72px]"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2
              id="experience-heading"
              className="text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-ink md:text-[24px] md:leading-[30px]"
            >
              Experience
            </h2>

            <div className="mt-6 border-t border-line">
              {PRIMARY_EXPERIENCE.map((item) => (
                <div
                  key={`${item.organization}-${item.period}`}
                  className="border-b border-line py-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[16px] font-semibold text-ink">
                      {item.role}{" "}
                      <span className="font-normal text-muted">
                        at {item.organization}
                      </span>
                    </h3>
                    <span className="numeral font-mono text-[13px] text-faint">
                      {item.period}
                    </span>
                  </div>
                  <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <details className="group mt-4 rounded-[6px] border border-line bg-surface">
              <summary className="flex min-h-[48px] cursor-pointer items-center justify-between px-4 py-3 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
                <span>Additional experience and education</span>
                <ChevronRight
                  className="h-4 w-4 text-muted transition-transform duration-150 group-open:rotate-90"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-line px-4 py-4">
                <div className="space-y-4">
                  {ADDITIONAL_EXPERIENCE.map((item) => (
                    <div
                      key={`${item.organization}-${item.period}`}
                      className="flex flex-col justify-between gap-1 border-b border-line pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline"
                    >
                      <div>
                        <p className="text-[14px] font-medium text-ink">
                          {item.role}, {item.organization}
                        </p>
                        <p className="mt-0.5 text-[14px] text-muted">{item.summary}</p>
                      </div>
                      <span className="numeral shrink-0 font-mono text-[12px] text-faint">
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
                    Education
                  </p>
                  <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="text-[14px] font-medium text-ink">
                        B.Tech in Computer Science (Artificial Intelligence)
                      </p>
                      <p className="text-[14px] text-muted">
                        Jain (Deemed-to-be University), Bengaluru
                      </p>
                    </div>
                    <span className="numeral font-mono text-[12px] text-faint">
                      2019 to 2023
                    </span>
                  </div>
                </div>
              </div>
            </details>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-[8px] border border-line bg-surface p-5">
              <div className="flex items-center gap-4">
                <img
                  src="/media/prince-portrait.webp"
                  alt="Prince Jain portrait"
                  width={160}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-20 shrink-0 rounded-[6px] border border-line object-cover object-top"
                />
                <div>
                  <p className="text-[16px] font-semibold text-ink">{SITE_META.name}</p>
                  <p className="text-[13px] text-muted">{SITE_META.role}</p>
                  <p className="mt-1 font-mono text-[12px] text-faint">
                    Bengaluru, India
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-line pt-4 text-[13px]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Languages &amp; Systems
                  </p>
                  <p className="mt-1 text-muted">
                    TypeScript, Python, Rust, Java, C, SQL, Apache DataFusion, Arrow, Kafka
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Web, Mobile &amp; Infra
                  </p>
                  <p className="mt-1 text-muted">
                    React 19, Next.js, Node.js, FastAPI, Swift, PostgreSQL, Redis, Docker, nginx, Linux
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    AI &amp; Hardware
                  </p>
                  <p className="mt-1 text-muted">
                    MCP protocol tooling, FinBERT ONNX, Optuna, ESC/POS, Razorpay UPI, QR turnstiles
                  </p>
                </div>
              </div>

              <a
                href={SITE_META.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-control bg-canvas px-4 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Open Resume PDF</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* 5. MORE WORK (4 INITIALLY CLOSED DISCLOSURES) */}
      <section
        id="more-work"
        aria-labelledby="more-work-heading"
        className="border-b border-line py-14 md:py-[72px]"
      >
        <h2
          id="more-work-heading"
          className="text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-ink md:text-[24px] md:leading-[30px]"
        >
          More work
        </h2>
        <p className="mt-1.5 text-[15px] text-muted">
          Expand any track below to inspect infrastructure, shipped App Store products, npm CLIs, and credentials.
        </p>

        <div className="mt-6 space-y-3">
          {/* Disclosure 1: Infrastructure, ERPs & Quant */}
          <details className="group rounded-[8px] border border-line bg-surface">
            <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
              <span>Infrastructure, ERPs, and Quant Research</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-90"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-line px-5 py-5 text-[15px] leading-[24px] text-muted">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="space-y-4 md:col-span-7">
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Five-Node Linux Fleet &amp; ERP Stacks
                    </h3>
                    <p className="mt-1">
                      Self-operated five-node Linux infrastructure running nginx, PM2, Docker, PostgreSQL, MariaDB, Redis, and systemd. Deployed four ERPNext and Frappe stacks across Meghdoot Textiles, Maninfini Trends, MyToyTree (with self-hosted mail), and Saroj Jain CRM.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Lekha Retail ERP &amp; Dwar Booking Platform
                    </h3>
                    <p className="mt-1">
                      Built{" "}
                      <a
                        href="https://lekha.adelev8.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                      >
                        Lekha Retail ERP
                      </a>{" "}
                      syncing 1,001 SKUs across nine warehouses with multi-store inventory locks under 500 ms (live at{" "}
                      <a
                        href="https://erp.mytoytree.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                      >
                        erp.mytoytree.com
                      </a>
                      ), and Dwar (Next.js, React 19, Drizzle ORM, PostgreSQL) for ticketing, QR gate checks, rosters, and GST reconciliation.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Quantiti Order-Routing &amp; Research Architecture
                    </h3>
                    <p className="mt-1">
                      Python execution platform routing live orders to Zerodha Kite across MCX, equity, and F&amp;O sleeves with automated kill-switches, reconciliation, per-fill slippage tracking, self-hosted FinBERT ONNX sentiment, and ephemeral Kaggle T4 / Vast.ai RTX 3090 research runs ({" "}
                      <a
                        href="https://quantiti.prince.sh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                      >
                        quantiti.prince.sh
                      </a>
                      ).
                    </p>
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-[6px] border border-line bg-media">
                    <div className="aspect-video w-full">
                      <img
                        src="/captures/quantiti-live.webp"
                        alt="Quantiti execution desk console displaying NSE, MCX, and NFO daemon state and risk gates"
                        width={1440}
                        height={810}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-[12px] text-faint">
                    Quantiti operator desk preview showing execution controls and walk-forward risk gates.
                  </p>
                </div>
              </div>
            </div>
          </details>

          {/* Disclosure 2: Apps and Client Commerce */}
          <details className="group rounded-[8px] border border-line bg-surface">
            <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
              <span>Apps and Client Commerce (6 Live App Store Releases)</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-90"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-line px-5 py-5 text-[15px] leading-[24px] text-muted">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-ink">
                  Apple App Store Releases
                </h3>
                <a
                  href={SITE_META.appStoreDevUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] text-accent underline decoration-accent/40 underline-offset-4"
                >
                  <span>Developer page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {APP_STORE_APPS.map((app) => (
                  <a
                    key={app.name}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[6px] border border-line px-3 py-2.5 transition-colors duration-150 hover:bg-row-hover"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-ink">
                        {app.name}
                      </p>
                      <p className="numeral font-mono text-[12px] text-faint">
                        {app.platform} · {app.version}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <h3 className="mt-6 text-[15px] font-semibold text-ink">
                Live Client Platforms Built
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CLIENT_PLATFORMS.map((c) => (
                  <a
                    key={c.name}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1 text-[13px] text-ink transition-colors duration-150 hover:bg-row-hover"
                  >
                    <span>{c.name}</span>
                    <ArrowUpRight className="h-3 w-3 text-faint" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </details>

          {/* Disclosure 3: CLI Tools, Research & Agensi */}
          <details className="group rounded-[8px] border border-line bg-surface">
            <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
              <span>CLI Tools (17 on npm), Research Builds, and Agensi</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-90"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-line px-5 py-5 text-[14px] leading-[22px] text-muted">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[15px] text-ink">
                  17 published npm packages with{" "}
                  <span className="numeral font-mono font-medium">3,812</span> downloads from 2026-11-05 to 2026-12-04.
                </p>
                <a
                  href={SITE_META.npmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] text-accent underline underline-offset-4"
                >
                  <span>npm profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-line font-mono text-[12px] text-faint">
                      <th className="py-2 pr-4 font-medium">Package</th>
                      <th className="py-2 pr-4 font-medium">Version</th>
                      <th className="py-2 pr-4 text-right font-medium">30d</th>
                      <th className="py-2 font-medium">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NPM_PACKAGES.map((pkg) => (
                      <tr key={pkg.name} className="border-b border-line last:border-b-0">
                        <td className="py-2 pr-4 font-mono font-medium text-ink">
                          <a
                            href={pkg.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-line underline-offset-4 hover:decoration-accent"
                          >
                            {pkg.name}
                          </a>
                        </td>
                        <td className="numeral py-2 pr-4 font-mono text-faint">
                          {pkg.version}
                        </td>
                        <td className="numeral py-2 pr-4 text-right font-mono text-ink">
                          {pkg.downloads30d}
                        </td>
                        <td className="py-2 text-muted">{pkg.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-[13px]">
                <a
                  href="https://maintaineros.prince.sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  MaintainerOS
                </a>
                <a
                  href="https://aegis-codelab.prince.sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  AEGIS-CBF Codelab
                </a>
                <a
                  href="https://dockpilot.adelev8.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  DockPilot
                </a>
                <a
                  href="https://github.com/princejain756/recalldrill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  RecallDrill
                </a>
                <a
                  href="https://www.agensi.io/skills/mcp-tax"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  Agensi: mcp-tax
                </a>
                <a
                  href="https://www.agensi.io/skills/postmortem-forge-incident-postmortem-rca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  Agensi: Postmortem Forge
                </a>
                <a
                  href="https://www.agensi.io/skills/geoscope-deterministic-geo-ai-seo-audit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-ink"
                >
                  Agensi: GeoScope
                </a>
              </div>
            </div>
          </details>

          {/* Disclosure 4: Writing, Talks, Press, and Certifications */}
          <details className="group rounded-[8px] border border-line bg-surface">
            <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
              <span>Writing, Talks, Press, and Certifications</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-90"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-line px-5 py-5 text-[14px] leading-[22px] text-muted">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="space-y-4 md:col-span-7">
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Technical Writing &amp; Books
                    </h3>
                    <p className="mt-1">
                      <a
                        href={SITE_META.mediumUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                      >
                        108+ articles on Medium (@prince.sh)
                      </a>{" "}
                      and{" "}
                      <a
                        href={SITE_META.devtoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                      >
                        22 technical posts on Dev.to
                      </a>
                      , alongside published books on Amazon KDP.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Speaking &amp; Press
                    </h3>
                    <p className="mt-1">
                      Keynote speaker on practical AI workflows for JITO Business Network and Swayam We Konnect in Bengaluru (covered by Rajasthan Patrika and Maru Rajasthan), and presenter for an enterprise AI automation session attended by 78 industry leaders.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">
                      Certifications &amp; Publications
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {CERTIFICATIONS.map((c) => (
                        <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-1.5 last:border-b-0">
                          <div>
                            <span className="font-medium text-ink">{c.name}</span>{" "}
                            <span className="text-muted">({c.issuer})</span>
                          </div>
                          {c.url ? (
                            <a
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="numeral font-mono text-[12px] text-accent underline underline-offset-4"
                            >
                              {c.code}
                            </a>
                          ) : (
                            <span className="numeral font-mono text-[12px] text-faint">
                              {c.code}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 self-start md:col-span-5">
                  <figure className="overflow-hidden rounded-[6px] border border-line bg-media">
                    <img
                      src="/press/patrika-news.webp"
                      alt="Rajasthan Patrika press coverage of Prince Jain's AI keynote session in Bengaluru"
                      width={480}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="px-2.5 py-1.5 font-mono text-[11px] text-faint">
                      Rajasthan Patrika (Jun 2026)
                    </figcaption>
                  </figure>
                  <figure className="overflow-hidden rounded-[6px] border border-line bg-media">
                    <img
                      src="/press/maru-rajasthan-news.webp"
                      alt="Maru Rajasthan coverage of Prince Jain's JITO Bengaluru AI workshop"
                      width={480}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="px-2.5 py-1.5 font-mono text-[11px] text-faint">
                      Maru Rajasthan (Jun 2026)
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </details>
        </div>
      </section>

      {/* 6. CONTACT & FOOTER */}
      <footer id="contact" className="pt-14 md:pt-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-ink md:text-[24px] md:leading-[30px]">
              Get in touch
            </h2>
            <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
              Open to full-time Senior / Staff Full-Stack and AI Systems engineering roles and high-ownership systems contracts.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Prince</span>
              </a>
              <a
                href={SITE_META.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-control bg-surface px-4 py-2.5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
              <span className="numeral font-mono text-[13px] text-muted">
                {SITE_META.phone}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
            <a href={SITE_META.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              LinkedIn
            </a>
            <a href={SITE_META.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              GitHub
            </a>
            <a href={SITE_META.mercorUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Mercor
            </a>
            <a href={SITE_META.instagramPersonalUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Instagram
            </a>
            <a href={SITE_META.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              YouTube
            </a>
            <a href={SITE_META.agensiCreatorUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Agensi
            </a>
            <a href={SITE_META.upworkUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Upwork
            </a>
            <a href={SITE_META.xUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              X
            </a>
            <a href={SITE_META.mediumUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Medium
            </a>
            <a href={SITE_META.devtoUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Dev.to
            </a>
            <a href={SITE_META.substackUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
              Substack
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:items-center">
          <p>Prince Jain, Bengaluru, India</p>
          <div className="flex flex-wrap gap-5">
            <a
              href={SITE_META.dossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-4 hover:text-ink"
            >
              Engineering dossier (princejain756.github.io)
            </a>
            <a
              href={SITE_META.legacyPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-4 hover:text-ink"
            >
              Earlier OS portfolio (w.prince.sh/website)
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
