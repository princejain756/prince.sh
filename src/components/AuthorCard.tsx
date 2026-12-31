import { ArrowRight, Mail } from "lucide-react";
import { ENTITY_IDENTITY } from "../data/seoPages";
import { PORTFOLIO_METRICS } from "../data/siteData";

interface AuthorCardProps {
  onNavigate: (path: string) => void;
}

export function AuthorCard({ onNavigate }: AuthorCardProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <aside
      aria-label="About the author"
      className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center"
    >
      <a href="/photos" onClick={(e) => go(e, "/photos")} className="shrink-0">
        <img
          src="/media/prince-jain-full-stack-ai-engineer-bengaluru.webp"
          alt="Prince Jain, Full-Stack and AI Systems Engineer at Adelev8 in Bengaluru, India"
          width={88}
          height={88}
          loading="lazy"
          decoding="async"
          className="h-[88px] w-[88px] rounded-xl border border-line bg-media object-cover object-top"
        />
      </a>
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <a
            href="/about"
            onClick={(e) => go(e, "/about")}
            className="text-[16px] font-semibold text-ink hover:underline"
          >
            {ENTITY_IDENTITY.name}
          </a>
          <span className="font-mono text-[12px] text-faint">
            {ENTITY_IDENTITY.jobTitle} · {ENTITY_IDENTITY.organizationName}, {ENTITY_IDENTITY.city}
          </span>
        </div>
        <p className="text-[13.5px] leading-[21px] text-muted">
          {PORTFOLIO_METRICS.mergedPrs} merged upstream PRs across {PORTFOLIO_METRICS.mergedPrsRepos} repos,{" "}
          {PORTFOLIO_METRICS.npmPackagesCount} npm CLIs, {PORTFOLIO_METRICS.clientWebsitesCount} client sites, and{" "}
          {PORTFOLIO_METRICS.appStorePublicCount} public App Store apps.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[13px]">
          <a
            href="/about"
            onClick={(e) => go(e, "/about")}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            About
          </a>
          <a
            href="/photos"
            onClick={(e) => go(e, "/photos")}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Official photos
          </a>
          <a
            href="/contact"
            onClick={(e) => go(e, "/contact")}
            className="inline-flex items-center gap-1 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            <Mail className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span>Hire / scope project</span>
            <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          </a>
          <a
            href="https://adelev8.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink"
          >
            Adelev8
          </a>
        </div>
      </div>
    </aside>
  );
}
