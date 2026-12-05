import { Moon, Sun, ArrowUpRight } from "lucide-react";
import { SITE_META } from "../data/siteData";
import { type ThemeMode } from "../lib/theme";

interface HeaderProps {
  route: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

export function Header({ route, theme, onToggleTheme, onNavigate }: HeaderProps) {
  const isDark = theme === "dark";

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleSection = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (route !== "/") {
      onNavigate("/" + hash);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "auto" });
      window.history.replaceState(null, "", hash);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-4 py-3 sm:gap-3 md:px-6 md:py-3.5">
        <div className="flex shrink-0 items-center gap-4">
          <a
            href="/"
            onClick={(e) => handleLink(e, "/")}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap text-[14px] font-semibold tracking-tight text-ink transition-colors duration-150 hover:text-accent sm:text-[15px]"
          >
            <img
              src="/favicon-48.png"
              alt=""
              width={20}
              height={20}
              className="h-[18px] w-[18px] shrink-0 rounded-[4px] sm:h-[22px] sm:w-[22px]"
              aria-hidden="true"
            />
            <span>{SITE_META.name}</span>
          </a>

          <nav aria-label="Primary sections" className="hidden items-center gap-5 md:flex">
            <a
              href="/#selected-work"
              onClick={(e) => handleSection(e, "#selected-work")}
              className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
            >
              Work
            </a>
            <a
              href="/#demos"
              onClick={(e) => handleSection(e, "#demos")}
              className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
            >
              Demos
            </a>
            <a
              href="/#experience"
              onClick={(e) => handleSection(e, "#experience")}
              className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
            >
              Experience
            </a>
            <a
              href="/#more-work"
              onClick={(e) => handleSection(e, "#more-work")}
              className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
            >
              More
            </a>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href={SITE_META.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1.5 text-[12px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-150 hover:bg-row-hover hover:decoration-accent sm:px-2.5 sm:text-[14px]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          </a>

          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-md px-1.5 py-1.5 text-[12px] font-medium text-muted transition-colors duration-150 hover:bg-row-hover hover:text-ink sm:px-2.5 sm:text-[14px]"
          >
            GitHub
          </a>

          <a
            href="/#contact"
            onClick={(e) => handleSection(e, "#contact")}
            className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-md px-1.5 py-1.5 text-[12px] font-medium text-muted transition-colors duration-150 hover:bg-row-hover hover:text-ink sm:px-2.5 sm:text-[14px]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Dark mode"
            aria-pressed={isDark}
            className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors duration-150 hover:border-control hover:text-ink"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
