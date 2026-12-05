import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import type { ThemeMode } from "../lib/theme";
import { SITE_META } from "../data/siteData";
import { ScrollProgressBar } from "./MotionPrimitives";

interface HeaderProps {
  route: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

export function Header({ route, theme, onToggleTheme, onNavigate }: HeaderProps) {
  const isDark = theme === "dark";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const handleSection = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (route !== "/") {
      onNavigate(`/${hash}`);
      return;
    }
    const id = hash.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", hash);
    }
  };

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-2 px-4 sm:gap-4 md:px-6">
          <div className="flex min-w-0 items-center gap-6">
            <a
              href="/"
              onClick={(e) => handleNav(e, "/")}
              aria-label="Prince Jain Home"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap py-1 text-ink transition-opacity duration-150 hover:opacity-80"
            >
              <img
                src={isDark ? "/media/prince-wordmark-light.webp" : "/media/prince-wordmark-dark.webp"}
                alt="Prince Jain"
                width={118}
                height={30}
                className="h-6 w-auto object-contain sm:h-7"
              />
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
                href="/#clients"
                onClick={(e) => handleSection(e, "#clients")}
                className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
              >
                Clients
              </a>
              <a
                href="/#talks"
                onClick={(e) => handleSection(e, "#talks")}
                className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
              >
                Talks
              </a>
              <a
                href="/#credentials"
                onClick={(e) => handleSection(e, "#credentials")}
                className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
              >
                Credentials
              </a>
              <a
                href="/#profiles"
                onClick={(e) => handleSection(e, "#profiles")}
                className="text-[14px] text-muted transition-colors duration-150 hover:text-ink"
              >
                Profiles
              </a>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href={SITE_META.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2 py-1.5 text-[13px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-150 hover:bg-row-hover hover:decoration-accent sm:px-2.5 sm:text-[14px]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>

            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-md px-2.5 py-1.5 text-[14px] font-medium text-muted transition-colors duration-150 hover:bg-row-hover hover:text-ink sm:inline-flex"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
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

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Section menu"
              className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors duration-150 hover:border-control hover:text-ink md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile sections"
            className="border-t border-line bg-canvas px-4 py-2.5 md:hidden"
          >
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
              <a href="/#selected-work" onClick={(e) => handleSection(e, "#selected-work")} className="py-1 font-medium text-ink">
                Work
              </a>
              <a href="/#clients" onClick={(e) => handleSection(e, "#clients")} className="py-1 text-muted hover:text-ink">
                Clients
              </a>
              <a href="/#talks" onClick={(e) => handleSection(e, "#talks")} className="py-1 text-muted hover:text-ink">
                Talks &amp; Press
              </a>
              <a href="/#credentials" onClick={(e) => handleSection(e, "#credentials")} className="py-1 text-muted hover:text-ink">
                Credentials
              </a>
              <a href="/#profiles" onClick={(e) => handleSection(e, "#profiles")} className="py-1 text-muted hover:text-ink">
                Profiles
              </a>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-muted hover:text-ink sm:hidden"
              >
                GitHub
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
