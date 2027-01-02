import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { SITE_META } from "../data/siteData";
import { BrandMark } from "./BrandMark";

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-6 md:py-14">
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
            <p className="mt-3 text-[22px] font-semibold leading-[28px] tracking-[-0.025em] text-ink md:text-[26px]">
              Websites, growth systems &amp; AI engineering
            </p>
            <p className="prose-measure mt-2 text-[14.5px] leading-[23px] text-muted">
              Full-Stack &amp; AI Systems Engineer at Adelev8 in Bengaluru. Available for website and D2C e-commerce builds, Google/Meta Ads and SEO/GEO, venue POS and ERPNext systems, and senior engineering roles.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => go(e, "/contact")}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Start a project</span>
              </a>
              <a
                href={SITE_META.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="font-mono text-[13px] text-muted underline decoration-line underline-offset-4 hover:text-ink"
              >
                {SITE_META.email}
              </a>
              <a
                href={`tel:${SITE_META.phone.replace(/\s+/g, "")}`}
                className="numeral font-mono text-[13px] text-muted hover:text-ink"
              >
                {SITE_META.phone}
              </a>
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

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[13px] text-faint lg:flex-row lg:items-center">
          <p>Prince Jain · Bengaluru, India (princejain756 · princejainai · princej.sh)</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/" onClick={(e) => go(e, "/")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Home
            </a>
            <a href="/about" onClick={(e) => go(e, "/about")} className="underline decoration-line underline-offset-4 hover:text-ink">
              About
            </a>
            <a href="/photos" onClick={(e) => go(e, "/photos")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Photos
            </a>
            <a href="/solutions" onClick={(e) => go(e, "/solutions")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Solutions
            </a>
            <a href="/mcp-index" onClick={(e) => go(e, "/mcp-index")} className="underline decoration-line underline-offset-4 hover:text-ink">
              MCP Index
            </a>
            <a href="/diagnostic" onClick={(e) => go(e, "/diagnostic")} className="underline decoration-line underline-offset-4 hover:text-ink">
              5-Day Diagnostic
            </a>
            <a href="/work/payproof-ai" onClick={(e) => go(e, "/work/payproof-ai")} className="underline decoration-line underline-offset-4 hover:text-ink">
              PayProof AI
            </a>
            <a href="/work/venue-os" onClick={(e) => go(e, "/work/venue-os")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Venue OS
            </a>
            <a href="/work/reachline" onClick={(e) => go(e, "/work/reachline")} className="underline decoration-line underline-offset-4 hover:text-ink">
              REACHLINE
            </a>
            <a href="/work/open-source" onClick={(e) => go(e, "/work/open-source")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Open Source
            </a>
            <a href="/evidence" onClick={(e) => go(e, "/evidence")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Evidence
            </a>
            <a href="/insights" onClick={(e) => go(e, "/insights")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Insights
            </a>
            <a href="/contact" onClick={(e) => go(e, "/contact")} className="underline decoration-line underline-offset-4 hover:text-ink">
              Contact
            </a>
            <a
              href={SITE_META.dossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 hover:text-ink"
            >
              <span>GitHub Dossier</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={SITE_META.legacyPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 hover:text-ink"
            >
              <span>w.prince.sh</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
