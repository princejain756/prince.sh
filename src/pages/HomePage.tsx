import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Copy, FileText } from "lucide-react";
import {
  ADDITIONAL_EXPERIENCE,
  FEATURED_PRS,
  NPM_PACKAGES,
  PLATFORM_LINKS,
  PORTFOLIO_METRICS,
  PRIMARY_EXPERIENCE,
  SITE_META,
} from "../data/siteData";
import { HOME_FAQS, SOLUTIONS_DATA } from "../data/seoPages";
import { AppsShowcase } from "../components/AppsShowcase";
import { BrandMark } from "../components/BrandMark";
import { ClientsShowcase } from "../components/ClientsShowcase";
import { CredentialsAndSocialSection } from "../components/CredentialsAndSocialSection";
import { InquiryBuilder } from "../components/InquiryBuilder";
import { CountUpNumber, Reveal, SpotlightCard } from "../components/MotionPrimitives";
import { PlatformsDirectory } from "../components/PlatformsDirectory";
import { TalksAndDemosSection } from "../components/TalksAndDemosSection";
import { VenueEvidenceSwitcher } from "../components/VenueEvidenceSwitcher";

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [erpTab, setErpTab] = useState<"desk" | "departments">("desk");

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
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-5 md:px-6 md:pt-8">
      {/* 1. ARCHITECTURAL BENTO HERO */}
      <section aria-labelledby="hero-heading" className="border-b border-line pb-12 md:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          {/* Identity Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 md:p-8 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1 text-[12px] font-medium text-muted">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="sm:hidden">Bengaluru · Websites, Marketing &amp; AI Systems</span>
                  <span className="hidden sm:inline">Bengaluru, India · Client Systems, Growth &amp; Senior Engineering</span>
                </div>
                <BrandMark id="adelev8" size={30} framed />
              </div>

              <h1
                id="hero-heading"
                className="mt-4 text-[38px] font-semibold leading-[1.03] tracking-[-0.045em] text-ink sm:mt-5 sm:text-[56px] md:text-[64px]"
              >
                {SITE_META.name}
              </h1>

              <p className="mt-2 text-[17px] font-medium leading-[24px] tracking-[-0.015em] text-muted sm:mt-2.5 md:text-[21px]">
                {SITE_META.role}
              </p>

              <p className="mt-2.5 max-w-[590px] text-[14.5px] leading-[22px] text-muted sm:mt-3.5 sm:text-[16px] sm:leading-[25px]">
                {SITE_META.pitch}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                <a
                  href="#selected-work"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-[13.5px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90 sm:min-h-[42px] sm:px-5 sm:text-[14px]"
                >
                  <span>View selected work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="/solutions"
                  onClick={(e) => handleRoute(e, "/solutions")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-2 text-[13.5px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle sm:min-h-[42px] sm:text-[14px]"
                >
                  <span>Explore solutions</span>
                </a>

                <a
                  href="/contact"
                  onClick={(e) => handleRoute(e, "/contact")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-2 text-[13.5px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle sm:min-h-[42px] sm:text-[14px]"
                >
                  <span>Start a project</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-2 font-mono text-[12.5px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle sm:min-h-[42px] sm:text-[13px]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <span>Copied {SITE_META.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      <span>{SITE_META.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Mobile compact profile links so portrait fits cleanly inside initial viewport */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-3 text-[13px] font-medium text-muted sm:hidden">
              <a href={SITE_META.githubUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4">GitHub</a>
              <span aria-hidden="true">·</span>
              <a href={SITE_META.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4">LinkedIn</a>
              <span aria-hidden="true">·</span>
              <a href={SITE_META.mercorUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4">Mercor</a>
              <span aria-hidden="true">·</span>
              <a href="#profiles" className="text-ink underline decoration-line underline-offset-4">All {PLATFORM_LINKS.length} profiles</a>
            </div>

            <div className="mt-7 hidden flex-wrap items-center gap-2 border-t border-line pt-5 sm:flex">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="github" size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="linkedin" size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_META.mercorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="mercor" size={16} framed />
                <span>Mercor</span>
              </a>
              <a
                href={SITE_META.instagramPersonalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="instagram" size={15} />
                <span>@princej.sh</span>
              </a>
              <a
                href={SITE_META.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="youtube" size={15} branded />
                <span>YouTube</span>
              </a>
              <a
                href={SITE_META.agensiCreatorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="agensi" size={16} framed />
                <span>Agensi</span>
              </a>
              <a
                href={SITE_META.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <BrandMark id="npm" size={16} />
                <span>npm</span>
              </a>
            </div>
          </div>

          {/* Executive Studio Portrait Bento Panel */}
          <figure className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-4">
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-media sm:aspect-square lg:aspect-auto lg:h-full lg:min-h-[380px]">
              <img
                src="/media/prince-jain-full-stack-ai-engineer-bengaluru.webp"
                alt="Prince Jain, Full-Stack and AI Systems Engineer at Adelev8 in Bengaluru, India"
                width={1000}
                height={1000}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[50%_15%] lg:object-top"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-black/75 px-3.5 py-2.5 text-white backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-300">
                  <span>VERIFIED SHIPPED WORK</span>
                  <span>{PORTFOLIO_METRICS.metricsUpdatedDate}</span>
                </div>
                <p className="numeral mt-1 text-[13px] font-medium text-white">
                  {PORTFOLIO_METRICS.mergedPrs} Merged PRs · {PORTFOLIO_METRICS.npmPackagesCount} npm CLIs · {PORTFOLIO_METRICS.appStorePublicCount} App Store Apps
                </p>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Hero Row 2: 3-Column Live Proof Strip */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Proof 1: Adelev8 Venue OS */}
          <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-4">
            <div>
              <div className="overflow-hidden rounded-xl border border-line bg-media">
                <a
                  href="/work/venue-os"
                  onClick={(e) => handleRoute(e, "/work/venue-os")}
                  className="block"
                >
                  <img
                    src="/captures/venue-gate.webp"
                    alt="Adelev8 Venue OS QR turnstile verification showing first scan admitted and duplicate scan denied"
                    width={960}
                    height={540}
                    loading="eager"
                    decoding="sync"
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </a>
                <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-subtle/80 px-3 py-1.5 text-[11.5px] font-medium text-ink">
                  <div className="flex items-center gap-1.5 pr-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>4 guests admitted</span>
                  </div>
                  <div className="flex items-center gap-1.5 pl-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" aria-hidden="true" />
                    <span className="whitespace-nowrap">Denied (&lt; 180 ms)</span>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BrandMark id="biggbounce" size={30} framed />
                  <h2 className="text-[16px] font-semibold text-ink">Adelev8 Venue OS</h2>
                </div>
                <span className="numeral font-mono text-[11.5px] text-faint">937 gate check-ins</span>
              </div>
              <p className="mt-1 text-[13.5px] leading-[20px] text-muted">
                Direct ticketing, touch kiosks, cashier POS, and QR anti-passback turnstiles (30,000 sq ft, Bengaluru).
              </p>
            </div>

            <div className="mt-3 pt-1">
              <a
                href="/work/venue-os"
                onClick={(e) => handleRoute(e, "/work/venue-os")}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                <span>Read Venue OS case study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>

          {/* Proof 2: REACHLINE Telemetry */}
          <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-4">
            <div>
              <div className="overflow-hidden rounded-xl border border-line bg-media">
                <a
                  href="/work/reachline"
                  onClick={(e) => handleRoute(e, "/work/reachline")}
                  className="block"
                >
                  <img
                    src="/captures/reachline-live.webp"
                    alt="REACHLINE dispatch console mapping NH-75 Shiradi Ghat elevation and turnout reach margin"
                    width={960}
                    height={540}
                    loading="eager"
                    decoding="sync"
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </a>
                <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-subtle/80 px-3 py-1.5 text-[11.5px] font-medium text-ink">
                  <div className="flex items-center gap-1.5 pr-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span className="truncate">NH-75 Shiradi Ghat</span>
                  </div>
                  <div className="flex items-center gap-1.5 pl-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" aria-hidden="true" />
                    <span className="whitespace-nowrap">411 CAN windows</span>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BrandMark id="condense" size={26} framed />
                  <BrandMark id="bosch" size={16} />
                  <h2 className="text-[16px] font-semibold text-ink">REACHLINE</h2>
                </div>
                <span className="numeral font-mono text-[11.5px] text-faint">18 ms p95</span>
              </div>
              <p className="mt-1 text-[13.5px] leading-[20px] text-muted">
                Top 10 Official Showcase (condense-io/reachline) at Configure 2026 · Zeliot Condense x Bosch MPS Kafka telemetry across 214,976 msgs and 411 CAN windows.
              </p>
            </div>

            <div className="mt-3 pt-1">
              <a
                href="/work/reachline"
                onClick={(e) => handleRoute(e, "/work/reachline")}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                <span>Read REACHLINE case study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>

          {/* Proof 3: Open Source & Tooling Metrics */}
          <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-4">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-faint">
                Open Source &amp; CLIs
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <BrandMark id="litellm" size={24} framed />
                <BrandMark id="arize" size={24} framed />
                <BrandMark id="lancedb" size={24} framed />
                <BrandMark id="tokio" size={24} framed />
                <BrandMark id="agno" size={24} framed />
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-line py-3.5">
                <div>
                  <dt className="text-[11.5px] text-faint">Merged PRs</dt>
                  <dd className="numeral mt-0.5 font-mono text-[17px] font-semibold text-ink">
                    {PORTFOLIO_METRICS.mergedPrs}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] text-faint">12m GitHub</dt>
                  <dd className="numeral mt-0.5 font-mono text-[17px] font-semibold text-ink">
                    <CountUpNumber target={PORTFOLIO_METRICS.githubContributions12m} />
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] text-faint">npm 30d</dt>
                  <dd className="numeral mt-0.5 font-mono text-[17px] font-semibold text-ink">
                    {PORTFOLIO_METRICS.npmDownloads30d.toLocaleString("en-US")}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] text-faint">Agensi skills</dt>
                  <dd className="numeral mt-0.5 font-mono text-[17px] font-semibold text-ink">
                    {PORTFOLIO_METRICS.agensiPackagesCount} live
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-[13px] leading-[19px] text-muted">
                Upstream fixes across {PORTFOLIO_METRICS.mergedPrsRepos} repos ({PORTFOLIO_METRICS.githubMergedPrs} GitHub + 1 SQLAlchemy Gerrit), {PORTFOLIO_METRICS.npmPackagesCount} npm CLIs, and {PORTFOLIO_METRICS.agensiPackagesCount} agent skill packages.
              </p>
            </div>

            <div className="mt-3 pt-1">
              <a
                href="/work/open-source"
                onClick={(e) => handleRoute(e, "/work/open-source")}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                <span>Inspect PRs &amp; CLIs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 2. SELECTED WORK DEEP DIVES */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="border-b border-line pb-14 pt-12 md:pb-[72px] md:pt-16"
      >
        <span id="projects" className="block scroll-mt-24" aria-hidden="true" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
              Case studies &amp; measured builds
            </p>
            <h2
              id="selected-work-heading"
              className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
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
              <div className="flex flex-wrap items-center gap-2.5">
                <BrandMark id="adelev8" size={28} framed />
                <BrandMark id="biggbounce" size={28} framed />
                <span className="text-[13px] font-medium text-muted">
                  Production systems
                </span>
              </div>
              <h3 className="mt-3 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                <a
                  href="/work/venue-os"
                  onClick={(e) => handleRoute(e, "/work/venue-os")}
                  className="hover:underline"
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
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-control underline-offset-4 transition-colors duration-150 hover:decoration-ink"
                >
                  <span>Read Venue OS case study</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

        {/* 01B. PAYPROOF AI (INFRIQA #2) */}
        <Reveal>
          <article id="payproof-work" className="mt-12 border-t border-line pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BrandMark id="postgresql" size={20} />
                  <BrandMark id="python" size={18} />
                  <span className="text-[13px] font-medium text-muted">
                    2nd Place Runner-Up (4.20/5) · Infriqa DBO Challenge Edition 1 · 900+ Participants
                  </span>
                </div>
                <h3 className="mt-3 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  <a
                    href="/work/payproof-ai"
                    onClick={(e) => handleRoute(e, "/work/payproof-ai")}
                    className="hover:underline"
                  >
                    PayProof AI
                  </a>
                </h3>
                <p className="mt-3 text-[15px] leading-[25px] text-muted md:text-[16px] md:leading-[26px]">
                  Deterministic accounts-payable verification firewall built as a solo entry (Team princejain756). Untrusted LLMs extract structured invoice claims only, while a single row-locked PostgreSQL 16 transaction enforces bank-registry, quantity, and replay checks before authorizing payment.
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[13px] text-faint">Prompt tokens cut</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      -96.5% / -96.7%
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Mixed p50 latency</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      321.9 ms (22.7x)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Security holdout</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      80/80 · 0 leaks
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
                  <a
                    href="/work/payproof-ai"
                    onClick={(e) => handleRoute(e, "/work/payproof-ai")}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-control underline-offset-4 transition-colors duration-150 hover:decoration-ink"
                  >
                    <span>Read PayProof AI case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://payproof-ai-dev.infriqa.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    <span>Open live app</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://infriqa.ai/hackathon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 hover:text-ink"
                  >
                    <span>Infriqa leaderboard</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/princejain756/payproof-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 hover:text-ink"
                  >
                    <span>GitHub repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <a
                  href="/work/payproof-ai"
                  onClick={(e) => handleRoute(e, "/work/payproof-ai")}
                  className="block overflow-hidden rounded-2xl border border-line bg-media transition-opacity duration-150 hover:opacity-95"
                >
                  <div className="aspect-video w-full">
                    <img
                      src="/captures/payproof-live.webp"
                      alt="PayProof AI accounts payable verification desk blocking a short-shipped invoice with a spoofed beneficiary bank account"
                      width={1440}
                      height={810}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </a>
                <p className="mt-2.5 text-[13px] text-muted">
                  126 OTLP traces and 513 spans verified at 100% match rate on Infriqa AI Operations, backed by 290 pytest, 8/8 Node, and 7/7 Chromium E2E checks.
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 02. REACHLINE */}
        <Reveal>
          <article id="reachline-work" className="mt-12 border-t border-line pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BrandMark id="condense" size={24} framed />
                  <BrandMark id="bosch" size={18} />
                  <span className="text-[13px] font-medium text-muted">
                    Top 10 Showcase · Configure 2026 · Zeliot Condense x Bosch MPS
                  </span>
                </div>
                <h3 className="mt-3 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  <a
                    href="/work/reachline"
                    onClick={(e) => handleRoute(e, "/work/reachline")}
                    className="hover:underline"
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-control underline-offset-4 transition-colors duration-150 hover:decoration-ink"
                  >
                    <span>Read REACHLINE case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://reachline.prince.sh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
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
                  <a
                    href="https://github.com/condense-io/reachline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 hover:text-ink"
                  >
                    <span>condense-io/reachline repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <a
                  href="/work/reachline"
                  onClick={(e) => handleRoute(e, "/work/reachline")}
                  className="block overflow-hidden rounded-2xl border border-line bg-media transition-opacity duration-150 hover:opacity-95"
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
                <div className="flex items-center gap-2.5">
                  <BrandMark id="github" size={18} />
                  <BrandMark id="npm" size={20} />
                  <BrandMark id="agensi" size={20} framed />
                  <span className="text-[13px] font-medium text-muted">
                    Upstream open source, npm CLI suite &amp; Agensi agent packages
                  </span>
                </div>
                <h3 className="mt-2 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  <a
                    href="/work/open-source"
                    onClick={(e) => handleRoute(e, "/work/open-source")}
                    className="hover:underline"
                  >
                    {PORTFOLIO_METRICS.mergedPrs} merged upstream changes across {PORTFOLIO_METRICS.mergedPrsRepos} repositories
                  </a>
                </h3>
              </div>

              <div className="numeral flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-muted">
                <span>{PORTFOLIO_METRICS.githubMergedPrs} GitHub + 1 Gerrit (SQLAlchemy)</span>
                <span>
                  {PORTFOLIO_METRICS.npmPackagesCount} npm CLIs ({PORTFOLIO_METRICS.npmDownloads30d.toLocaleString("en-US")} / 30d)
                </span>
                <span>{PORTFOLIO_METRICS.githubContributions12m.toLocaleString("en-US")} contributions (12m)</span>
              </div>
            </div>

            <div className="mt-6 border-t border-line">
              {FEATURED_PRS.map((pr) => (
                <a
                  key={`${pr.repo}-${pr.number}`}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-2 border-b border-line px-1 py-4 transition-colors duration-150 hover:bg-row-hover md:-mx-3 md:grid-cols-12 md:items-center md:gap-4 md:rounded-xl md:px-3"
                >
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2.5 font-mono text-[13px] font-medium text-ink">
                      <BrandMark id={pr.brandId} size={24} framed />
                      <span className="truncate">
                        {pr.repo}#{pr.number}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint group-hover:text-ink" aria-hidden="true" />
                    </div>
                    <p className="numeral mt-1 pl-[34px] font-mono text-[12px] text-faint">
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
                className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
              >
                <span>Inspect all upstream PRs and {PORTFOLIO_METRICS.npmPackagesCount} npm CLIs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.agensiCreatorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-muted underline decoration-line underline-offset-4 hover:text-ink"
              >
                <BrandMark id="agensi" size={20} framed />
                <span>Agensi creator storefront ({PORTFOLIO_METRICS.agensiPackagesCount} live skill packages)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-muted underline decoration-line underline-offset-4 hover:text-ink"
              >
                <BrandMark id="npm" size={18} />
                <span>npm profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </Reveal>

        {/* 04. QUANTITI EXECUTION ENGINE */}
        <Reveal delayMs={60}>
          <article id="quantiti-work" className="mt-12 border-t border-line pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BrandMark id="quantiti" size={32} framed />
                  <span className="text-[13px] font-medium text-muted">
                    Quantitative execution &amp; GPU research
                  </span>
                </div>

                <h3 className="mt-3 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  Quantiti Execution Engine
                </h3>

                <p className="mt-3 text-[15px] leading-[24px] text-muted">
                  Live Zerodha Kite order-routing system across MCX, equity, and F&amp;O sleeves with automated kill-switches, reconciliation, per-fill slippage tracking, self-hosted FinBERT ONNX news sentiment, and ephemeral Kaggle dual-T4 / Vast.ai RTX 3090 Optuna research runs.
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[13px] text-faint">Execution sleeves</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      MCX · Equity · F&amp;O
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Research store</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      301 Parquet files
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Sentiment &amp; compute</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      FinBERT ONNX · T4 / 3090
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
                  <a
                    href="https://quantiti.prince.sh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
                  >
                    <span>Visit quantiti.prince.sh</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-line bg-media">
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

        {/* 05. LEKHA RETAIL ERP & 5-NODE LINUX FLEET */}
        <Reveal delayMs={80}>
          <article id="infra-work" className="mt-12 border-t border-line pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <BrandMark id="mytoytree" size={30} framed />
                  <BrandMark id="adelev8" size={28} framed />
                  <BrandMark id="docker" size={18} />
                  <span className="text-[13px] font-medium text-muted">
                    Multi-warehouse retail ERP &amp; 5-node Linux fleet
                  </span>
                </div>

                <h3 className="mt-3 text-[24px] font-semibold leading-[30px] tracking-[-0.025em] text-ink md:text-[26px] md:leading-[32px]">
                  Lekha Retail ERP &amp; Five-Node Fleet
                </h3>

                <p className="mt-3 text-[15px] leading-[24px] text-muted">
                  Self-operated Linux infrastructure running 51 Docker containers and 49 online PM2 processes across five hosts, powering{" "}
                  <a
                    href="https://lekha.adelev8.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    Lekha Retail ERP
                  </a>{" "}
                  in live production at{" "}
                  <a
                    href="https://erp.mytoytree.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    erp.mytoytree.com
                  </a>{" "}
                  (1,001 active SKUs synced across 9 warehouses under 500 ms, 1,826 catalog items, accounting, stock, CRM, and 14 MyToyTree operational departments), Dwar ticketing (Next.js 16) for Bangalore Palace, and {PORTFOLIO_METRICS.gscPropertiesCount} verified Google Search Console properties (31.1k clicks / 98.2k impressions at 31.6% CTR on biggbounce.com; 201k impressions on sarojjain.com).
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[13px] text-faint">Self-operated fleet</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      51 containers · 49 PM2
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Multi-warehouse sync</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      1,001 SKUs · 9 warehouses
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-faint">Production footprint</dt>
                    <dd className="numeral mt-0.5 font-mono text-[14px] font-medium text-ink">
                      1,826 items · 27 domains
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-[14px]">
                  <a
                    href="https://erp.mytoytree.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-ink underline decoration-control underline-offset-4 hover:decoration-ink"
                  >
                    <span>Live ERP (erp.mytoytree.com)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://lekha.adelev8.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-muted underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-ink"
                  >
                    <span>Lekha product overview (lekha.adelev8.com)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2" role="tablist" aria-label="MyToyTree ERP views">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={erpTab === "desk"}
                        onClick={() => setErpTab("desk")}
                        className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                          erpTab === "desk"
                            ? "bg-accent text-accent-ink"
                            : "text-muted hover:bg-subtle hover:text-ink"
                        }`}
                      >
                        ERP Desk
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={erpTab === "departments"}
                        onClick={() => setErpTab("departments")}
                        className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                          erpTab === "departments"
                            ? "bg-accent text-accent-ink"
                            : "text-muted hover:bg-subtle hover:text-ink"
                        }`}
                      >
                        Departments
                      </button>
                    </div>
                    <span className="font-mono text-[11px] text-faint">erp.mytoytree.com</span>
                  </div>
                  <div className="aspect-[16/10] w-full bg-media">
                    {erpTab === "desk" ? (
                      <img
                        src="/captures/mytoytree-erp-desk.webp"
                        alt="Live erp.mytoytree.com ERP Desk showing 1,826 items, accounting, stock, CRM, and MyToyTree 93/93 setup status"
                        width={1440}
                        height={900}
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <img
                        src="/captures/mytoytree-erp-departments.webp"
                        alt="Live erp.mytoytree.com department roster across 14 enabled MyToyTree teams"
                        width={1398}
                        height={690}
                        decoding="async"
                        className="h-full w-full object-cover object-left-top"
                      />
                    )}
                  </div>
                </div>
                <p className="mt-2.5 text-[13px] text-muted">
                  Live erp.mytoytree.com workspace showing 1,826 items, Accounting/Stock/CRM modules, 14 operational teams, and 93/93 setup checklist.
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* 2B. SERVICES & CLIENT SOLUTIONS STRIP */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-b border-line py-14 md:py-[72px]"
      >
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-medium text-accent">
                Client builds, growth marketing &amp; systems architecture
              </p>
              <h2
                id="services-heading"
                className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
              >
                Solutions &amp; client engagements
              </h2>
              <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
                Scoped engineering and growth engagements backed by {PORTFOLIO_METRICS.clientWebsitesCount} shipped client websites, Google Ads &amp; Meta CAPI attribution, ERPNext v16 stacks, and self-hosted AI infrastructure.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/solutions"
                onClick={(e) => handleRoute(e, "/solutions")}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
              >
                <span>All {SOLUTIONS_DATA.length} solutions</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleRoute(e, "/contact")}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[13px] font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                <span>Scope a project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            SOLUTIONS_DATA.find((s) => s.slug === "website-and-ecommerce-development"),
            SOLUTIONS_DATA.find((s) => s.slug === "growth-marketing-seo-geo"),
            SOLUTIONS_DATA.find((s) => s.slug === "mcp-reliability-audit"),
            SOLUTIONS_DATA.find((s) => s.slug === "venue-ticketing-pos"),
          ]
            .filter((s): s is (typeof SOLUTIONS_DATA)[number] => Boolean(s))
            .map((sol) => (
              <a
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                onClick={(e) => handleRoute(e, `/solutions/${sol.slug}`)}
                className="block h-full"
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 hover:border-control">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11.5px] uppercase tracking-wider text-faint">
                        {sol.code} · {sol.category}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2.5 text-[17px] font-semibold leading-[23px] text-ink">
                      {sol.shortTitle}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[21px] text-muted">
                      {sol.description}
                    </p>
                  </div>
                  <p className="mt-4 font-mono text-[11.5px] text-faint">
                    {sol.primaryKeyword}
                  </p>
                </SpotlightCard>
              </a>
            ))}
        </div>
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
              className="text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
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
                    <div className="flex flex-wrap items-center gap-3">
                      <BrandMark id={item.brandId} size={30} framed />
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
                  <p className="prose-measure mt-2.5 text-[15px] leading-[24px] text-muted">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <details className="group mt-4 rounded-2xl border border-line bg-surface">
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

            <details className="group mt-3 rounded-2xl border border-line bg-surface">
              <summary className="flex min-h-[48px] cursor-pointer items-center justify-between px-4 py-3 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-row-hover">
                <span className="inline-flex items-center gap-2">
                  <BrandMark id="npm" size={18} />
                  <span>Full npm CLI catalog ({PORTFOLIO_METRICS.npmPackagesCount} packages) &amp; Agensi listings</span>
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
                              className="underline decoration-line underline-offset-4 hover:decoration-ink"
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
            <SpotlightCard className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[12px] font-medium uppercase tracking-wider text-faint">
                Technical stack
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-line pb-4 text-ink">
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
                    React 19, Next.js 16, Shopify, Node.js, FastAPI, SwiftUI, PostgreSQL, Redis, Docker, nginx
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Growth, AI &amp; Payments
                  </p>
                  <p className="mt-1 text-muted">
                    Google Ads, Meta CAPI, SEO/GEO, MCP tooling, FinBERT ONNX, ESC/POS, Razorpay UPI, QR turnstiles
                  </p>
                </div>
              </div>

              <a
                href={SITE_META.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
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

      {/* 9. VERIFIED Q&A */}
      <section id="faq" aria-labelledby="home-faq-heading" className="border-b border-line py-14 md:py-[72px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">Entity, services &amp; verification</p>
            <h2
              id="home-faq-heading"
              className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
            >
              Frequently asked questions
            </h2>
          </div>
          <a
            href="/evidence"
            onClick={(e) => handleRoute(e, "/evidence")}
            className="text-[13px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Inspect evidence registry
          </a>
        </div>

        <div className="mt-6 space-y-3">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} open className="rounded-2xl border border-line bg-surface p-5">
              <summary className="cursor-pointer text-[16px] font-semibold text-ink">
                {faq.question}
              </summary>
              <p className="mt-2 text-[15px] leading-[24px] text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 10. CLIENT INQUIRY BUILDER */}
      <section id="contact" aria-labelledby="home-contact-heading" className="pt-14 md:pt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">Direct scoping &amp; engineering roles</p>
            <h2
              id="home-contact-heading"
              className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
            >
              Start a project or engineering sprint
            </h2>
          </div>
          <a
            href="/contact"
            onClick={(e) => handleRoute(e, "/contact")}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            <span>Open full /contact page</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <InquiryBuilder />
      </section>
    </main>
  );
}
