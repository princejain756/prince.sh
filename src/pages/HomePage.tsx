import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Copy, FileText, Mail } from "lucide-react";
import {
  ADDITIONAL_EXPERIENCE,
  NPM_PACKAGES,
  PRIMARY_EXPERIENCE,
  FEATURED_PRS,
  SITE_META,
} from "../data/siteData";
import { AppsShowcase } from "../components/AppsShowcase";
import { BrandMark } from "../components/BrandMark";
import { ClientsShowcase } from "../components/ClientsShowcase";
import { CredentialsAndSocialSection } from "../components/CredentialsAndSocialSection";
import { CountUpNumber, Reveal, SpotlightCard } from "../components/MotionPrimitives";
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
    <main className="mx-auto max-w-[1216px] px-5 pb-20 pt-4 md:px-6 md:pt-9">
      {/* 1. EDITORIAL HERO + PORTRAIT + LEAD WORK STRIP */}
      <section aria-labelledby="hero-heading" className="border-b border-line pb-7 md:pb-10">
        <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 text-[13px] font-medium text-accent">
              <BrandMark id="adelev8" size={24} framed />
              <span>{SITE_META.context}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display mt-1.5 text-[48px] leading-[46px] tracking-[-0.03em] text-ink md:mt-2 md:text-[84px] md:leading-[80px]"
            >
              {SITE_META.name}
            </h1>

            <p className="mt-1.5 text-[18px] font-semibold leading-[24px] tracking-[-0.015em] text-ink/90 md:mt-2 md:text-[22px] md:leading-[28px]">
              {SITE_META.role}
            </p>

            <p className="mt-2.5 max-w-[540px] text-[15px] leading-[23px] text-muted md:mt-3 md:text-[17px] md:leading-[26px]">
              {SITE_META.pitch}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 md:mt-5">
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

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px] text-ink">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                <BrandMark id="github" size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                <BrandMark id="linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_META.mercorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                <BrandMark id="mercor" size={16} framed />
                <span>Mercor</span>
              </a>
              <a
                href={SITE_META.instagramPersonalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                <BrandMark id="instagram" size={16} />
                <span>@princej.sh</span>
              </a>
              <a
                href={SITE_META.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                <BrandMark id="youtube" size={16} branded />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-[448px] overflow-hidden rounded-[10px] border border-line bg-media">
              <img
                src="/media/prince-portrait.webp"
                alt="Prince Jain, Full-Stack and AI Systems Engineer in Bengaluru"
                width={800}
                height={600}
                loading="eager"
                decoding="sync"
                className="h-[164px] w-full object-cover object-[50%_18%] sm:h-[248px] md:h-[312px]"
              />
            </div>
          </div>
        </div>

        {/* Immediate Lead Work Anchor Row */}
        <div className="mt-5 grid grid-cols-1 items-center gap-5 rounded-[10px] border border-line bg-surface p-4 md:mt-7 lg:grid-cols-12 lg:p-5">
          <div className="order-2 overflow-hidden rounded-[8px] border border-line bg-media lg:order-1 lg:col-span-6">
            <a
              href="/work/venue-os"
              onClick={(e) => handleRoute(e, "/work/venue-os")}
              className="block"
            >
              <img
                src="/captures/venue-gate.webp"
                alt="Adelev8 Venue OS turnstile QR gate verification admitting first pass and blocking duplicate scans"
                width={960}
                height={540}
                loading="eager"
                decoding="sync"
                className="aspect-video w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              />
            </a>
            <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-canvas/90 px-3 py-2 text-[12px]">
              <div className="flex items-center gap-1.5 pr-2 font-medium text-ink">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                <span>4 guests admitted</span>
              </div>
              <div className="flex items-center gap-1.5 pl-3 font-medium text-ink">
                <span className="h-2 w-2 shrink-0 rounded-full bg-rose-600 dark:bg-rose-400" aria-hidden="true" />
                <span>Repeat entry denied</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <BrandMark id="adelev8" size={26} framed />
              <BrandMark id="biggbounce" size={26} framed />
              <span className="font-mono text-[12px] font-medium text-accent">
                Lead Production System
              </span>
            </div>
            <h2 className="mt-2 text-[20px] font-semibold leading-[26px] text-ink md:text-[22px] md:leading-[28px]">
              Adelev8 Venue OS
            </h2>
            <p className="numeral mt-1 font-mono text-[12px] font-medium text-ink">
              4 guests admitted · Repeat scan denied{" "}
              <span className="whitespace-nowrap">(&lt; 180 ms)</span>
            </p>
            <p className="mt-2 text-[14px] leading-[21px] text-muted md:text-[15px] md:leading-[23px]">
              Ticketing, self-service kiosks, cashier POS, and turnstile hardware running live at Bigg Bounce (30,000 sq ft, Bengaluru).
            </p>
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
              <a
                href="/work/venue-os"
                onClick={(e) => handleRoute(e, "/work/venue-os")}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-[14px] font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
              >
                <span>Read Venue OS case study</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="numeral font-mono text-[12px] text-faint">994 peak day tickets</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="border-b border-line pb-14 pt-10 md:pb-[72px] md:pt-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">Case studies &amp; measured builds</p>
            <h2
              id="selected-work-heading"
              className="font-display mt-1.5 text-[34px] leading-[38px] text-ink md:text-[44px] md:leading-[46px]"
            >
              Selected work
            </h2>
          </div>
          <p className="font-mono text-[12px] text-faint">{SITE_META.metricsDate}</p>
        </div>

        {/* 01. ADELEV8 VENUE OS */}
        <article className="mt-6 border-t border-line pt-7">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2">
                <BrandMark id="adelev8" size={22} framed />
                <BrandMark id="biggbounce" size={22} framed />
                <span className="text-[13px] font-medium text-accent">
                  Production systems · Adelev8
                </span>
              </div>
              <h3 className="mt-2 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                <a
                  href="/work/venue-os"
                  onClick={(e) => handleRoute(e, "/work/venue-os")}
                  className="hover:text-accent"
                >
                  Adelev8 Venue OS
                </a>
              </h3>
              <p className="mt-3 text-[15px] leading-[25px] text-muted md:text-[16px] md:leading-[26px]">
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
          <article id="reachline-work" className="mt-12 border-t border-line pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2">
                  <BrandMark id="condense" size={22} framed />
                  <BrandMark id="bosch" size={18} />
                  <span className="text-[13px] font-medium text-accent">
                    Configure 2026 official showcase · Zeliot Condense x Bosch MPS
                  </span>
                </div>
                <h3 className="mt-2 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  <a
                    href="/work/reachline"
                    onClick={(e) => handleRoute(e, "/work/reachline")}
                    className="hover:text-accent"
                  >
                    REACHLINE
                  </a>
                </h3>
                <p className="mt-3 text-[15px] leading-[25px] text-muted md:text-[16px] md:leading-[26px]">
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
                    <span>Configure 2026 listing</span>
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

        {/* 03. UPSTREAM OPEN SOURCE, NPM CLIs & AGENSI */}
        <Reveal delayMs={50}>
          <article id="oss-work" className="mt-12 border-t border-line pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <BrandMark id="github" size={18} />
                  <BrandMark id="npm" size={20} />
                  <BrandMark id="agensi" size={18} framed />
                  <span className="text-[13px] font-medium text-accent">
                    Upstream open source, npm CLI suite &amp; Agensi agent packages
                  </span>
                </div>
                <h3 className="mt-2 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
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
                <span>46 GitHub + 1 Gerrit (SQLAlchemy)</span>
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
                  className="group grid grid-cols-1 gap-2 border-b border-line px-1 py-4 transition-colors duration-150 hover:bg-row-hover md:-mx-3 md:grid-cols-12 md:items-center md:gap-4 md:rounded-[6px] md:px-3"
                >
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2.5 font-mono text-[13px] font-medium text-ink group-hover:text-accent">
                      <BrandMark id={pr.brandId} size={22} framed />
                      <span className="truncate">
                        {pr.repo}#{pr.number}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint group-hover:text-accent" aria-hidden="true" />
                    </div>
                    <p className="numeral mt-1 pl-[32px] font-mono text-[12px] text-faint">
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
                href={SITE_META.agensiCreatorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink"
              >
                <BrandMark id="agensi" size={16} framed />
                <span>Agensi creator storefront (12 live skill packages)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink"
              >
                <BrandMark id="npm" size={18} />
                <span>npm profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </Reveal>

        {/* 04. QUANTITI, LEKHA RETAIL ERP & 5-NODE LINUX FLEET */}
        <Reveal delayMs={60}>
          <article id="infra-work" className="mt-12 border-t border-line pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2">
                  <BrandMark id="quantiti" size={22} framed />
                  <BrandMark id="mytoytree" size={22} framed />
                  <BrandMark id="docker" size={18} />
                  <span className="text-[13px] font-medium text-accent">
                    Quantitative infrastructure, multi-warehouse ERPs &amp; 5-node Linux fleet
                  </span>
                </div>

                <h3 className="mt-2 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  Quantiti Execution Engine &amp; Self-Operated Infrastructure
                </h3>

                <div className="mt-3 space-y-3 text-[15px] leading-[24px] text-muted">
                  <p>
                    <strong className="font-medium text-ink">Quantiti:</strong> Live Zerodha Kite order-routing system across MCX, equity, and F&amp;O sleeves with automated kill-switches, reconciliation, per-fill slippage tracking, self-hosted FinBERT ONNX news sentiment, and ephemeral Kaggle dual-T4 / Vast.ai RTX 3090 research runs ({" "}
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
                  <p>
                    <strong className="font-medium text-ink">Five-Node Fleet &amp; Lekha ERP:</strong> Self-operated Linux infrastructure running 51 Docker containers and 49 online PM2 processes across five hosts, powering{" "}
                    <a
                      href="https://lekha.adelev8.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                    >
                      Lekha Retail ERP
                    </a>{" "}
                    (1,001 SKUs synced across 9 warehouses under 500 ms at{" "}
                    <a
                      href="https://erp.mytoytree.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                    >
                      erp.mytoytree.com
                    </a>
                    ), Dwar ticketing, and 27 verified web properties (~23K organic clicks in trailing 3m Search Console).
                  </p>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[13px] text-faint">Self-operated fleet</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      51 containers · 49 PM2
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Lekha multi-store sync</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      1,001 SKUs · 9 warehouses
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Research &amp; SEO fleet</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      301 Parquet · ~23K clicks
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[8px] border border-line bg-media">
                  <div className="aspect-video w-full">
                    <img
                      src="/captures/quantiti-live.webp"
                      alt="Quantiti execution desk console displaying NSE, MCX, and NFO daemon state and risk gates"
                      width={1440}
                      height={810}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-[13px] text-muted">
                  Quantiti operator console showing live sleeve switches, kill-switch gates, and walk-forward safeguards.
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* 3. CLIENTS & DEPLOYED PLATFORMS */}
      <ClientsShowcase />

      {/* 4. SHIPPED APPLE APP STORE APPS */}
      <AppsShowcase />

      {/* 5. PRESENTATIONS, TALKS & VIDEO DEMOS */}
      <TalksAndDemosSection />

      {/* 6. MERCOR, MICRO1, LINKEDIN EMBEDS & PUBLISHED WORK */}
      <CredentialsAndSocialSection />

      {/* 7. EXPERIENCE, TECHNICAL STACK & COMPLETE CLI INVENTORY */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-b border-line py-14 md:py-[72px]"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2
              id="experience-heading"
              className="font-display text-[34px] leading-[38px] text-ink md:text-[44px] md:leading-[46px]"
            >
              Experience &amp; education
            </h2>

            <div className="mt-6 border-t border-line">
              {PRIMARY_EXPERIENCE.map((item) => (
                <div
                  key={`${item.organization}-${item.period}`}
                  className="border-b border-line py-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <BrandMark id={item.brandId} size={32} framed />
                      <h3 className="text-[16px] font-semibold text-ink">
                        {item.role}{" "}
                        <span className="font-normal text-muted">
                          at {item.organization}
                        </span>
                      </h3>
                    </div>
                    <span className="numeral font-mono text-[13px] text-faint">
                      {item.period}
                    </span>
                  </div>
                  <p className="prose-measure mt-2.5 pl-[44px] text-[15px] leading-[24px] text-muted">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <details className="group mt-4 rounded-[8px] border border-line bg-surface">
              <summary className="flex min-h-[48px] cursor-pointer items-center justify-between px-4 py-3 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
                <span>Additional experience and education (Mercor, Wipro, Scaler, Jain University)</span>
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
                      className="flex flex-col justify-between gap-2 border-b border-line pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <BrandMark id={item.brandId} size={28} framed className="mt-0.5" />
                        <div>
                          <p className="text-[14px] font-medium text-ink">
                            {item.role}, {item.organization}
                          </p>
                          <p className="mt-0.5 text-[14px] text-muted">{item.summary}</p>
                        </div>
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
                  <div className="mt-2.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <BrandMark id="jain-university" size={28} framed />
                      <div>
                        <p className="text-[14px] font-medium text-ink">
                          B.Tech in Computer Science (Artificial Intelligence · 8.4 CGPA)
                        </p>
                        <p className="text-[14px] text-muted">
                          Jain (Deemed-to-be University), Bengaluru
                        </p>
                      </div>
                    </div>
                    <span className="numeral font-mono text-[12px] text-faint">
                      2019 to 2023
                    </span>
                  </div>
                </div>
              </div>
            </details>

            <details className="group mt-3 rounded-[8px] border border-line bg-surface">
              <summary className="flex min-h-[48px] cursor-pointer items-center justify-between px-4 py-3 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
                <span className="inline-flex items-center gap-2">
                  <BrandMark id="npm" size={18} />
                  <span>Full npm CLI catalog (17 packages) &amp; Agensi listings</span>
                </span>
                <ChevronRight
                  className="h-4 w-4 text-muted transition-transform duration-150 group-open:rotate-90"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-line px-4 py-4">
                <div className="overflow-x-auto">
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
                          <td className="numeral py-2 pr-4 font-mono text-faint">{pkg.version}</td>
                          <td className="numeral py-2 pr-4 text-right font-mono text-ink">
                            {pkg.downloads30d}
                          </td>
                          <td className="py-2 text-muted">{pkg.summary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-4 text-[13px]">
                  <a href="https://maintaineros.prince.sh" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    MaintainerOS
                  </a>
                  <a href="https://aegis-codelab.prince.sh" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    AEGIS-CBF Codelab
                  </a>
                  <a href="https://dockpilot.adelev8.com" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    DockPilot
                  </a>
                  <a href="https://github.com/princejain756/recalldrill" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    RecallDrill
                  </a>
                  <a href="https://www.agensi.io/skills/mcp-tax" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    Agensi: mcp-tax
                  </a>
                  <a href="https://www.agensi.io/skills/postmortem-forge-incident-postmortem-rca" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    Agensi: Postmortem Forge
                  </a>
                  <a href="https://www.agensi.io/skills/geoscope-deterministic-geo-ai-seo-audit" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    Agensi: GeoScope
                  </a>
                  <a href="https://www.doi.org/10.56726/IRJMETS39834" target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
                    IRJMETS Research Paper
                  </a>
                </div>
              </div>
            </details>
          </div>

          <aside className="lg:col-span-4">
            <SpotlightCard className="rounded-[10px] border border-line bg-surface p-5">
              <p className="font-mono text-[12px] font-medium uppercase tracking-wider text-accent">
                Technical stack
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-b border-line pb-4 text-ink">
                <BrandMark id="typescript" size={18} />
                <BrandMark id="python" size={18} />
                <BrandMark id="rust" size={18} />
                <BrandMark id="react" size={18} />
                <BrandMark id="nextjs" size={18} />
                <BrandMark id="fastapi" size={18} />
                <BrandMark id="postgresql" size={18} />
                <BrandMark id="redis" size={18} />
                <BrandMark id="kafka" size={18} />
                <BrandMark id="docker" size={18} />
              </div>

              <div className="mt-4 space-y-3.5 text-[13px]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Languages &amp; Data Engines
                  </p>
                  <p className="mt-1 text-muted">
                    TypeScript, Python, Rust, Java, C, Swift, SQL, Apache DataFusion, Arrow, Kafka
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Product, Mobile &amp; Fleet
                  </p>
                  <p className="mt-1 text-muted">
                    React 19, Next.js 15, Node.js, FastAPI, SwiftUI, PostgreSQL, Redis, Docker, nginx
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    AI, Hardware &amp; Payments
                  </p>
                  <p className="mt-1 text-muted">
                    MCP tooling, FinBERT ONNX, Optuna, ESC/POS, Razorpay UPI, QR turnstiles, Zerodha Kite
                  </p>
                </div>
              </div>

              <a
                href={SITE_META.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Open Resume PDF</span>
              </a>
            </SpotlightCard>
          </aside>
        </div>
      </section>

      {/* 8. EVERY VERIFIED PROFILE & STOREFRONT */}
      <PlatformsDirectory />

      {/* 9. CONTACT & FOOTER */}
      <footer id="contact" className="pt-14 md:pt-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <img
              src="/media/prince-wordmark-dark.webp"
              alt="Prince Jain"
              width={136}
              height={32}
              className="h-7 w-auto object-contain dark:hidden"
            />
            <img
              src="/media/prince-wordmark-light.webp"
              alt="Prince Jain"
              width={136}
              height={32}
              className="hidden h-7 w-auto object-contain dark:block"
            />
            <h2 className="font-display mt-3 text-[34px] leading-[38px] text-ink md:text-[42px] md:leading-[44px]">
              Get in touch
            </h2>
            <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
              Open to Senior Full-Stack &amp; AI Systems engineering roles and high-ownership infrastructure contracts.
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

          <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-[14px]">
            <a href={SITE_META.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="linkedin" size={14} />
              <span>LinkedIn</span>
            </a>
            <a href={SITE_META.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="github" size={14} />
              <span>GitHub</span>
            </a>
            <a href={SITE_META.mercorUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="mercor" size={14} framed />
              <span>Mercor</span>
            </a>
            <a href={SITE_META.instagramPersonalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="instagram" size={14} />
              <span>Instagram</span>
            </a>
            <a href={SITE_META.youtubeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="youtube" size={14} branded />
              <span>YouTube</span>
            </a>
            <a href={SITE_META.agensiCreatorUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="agensi" size={14} framed />
              <span>Agensi</span>
            </a>
            <a href={SITE_META.upworkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="upwork" size={14} />
              <span>Upwork</span>
            </a>
            <a href={SITE_META.xUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted underline decoration-line underline-offset-4 hover:text-ink">
              <BrandMark id="x" size={14} />
              <span>X</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:items-center">
          <p>Prince Jain · Bengaluru, India</p>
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
