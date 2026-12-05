import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { SITE_META } from "../data/siteData";
import type { ThemeMode } from "../lib/theme";
import { BrandMark } from "./BrandMark";
import { ScrollProgressBar } from "./MotionPrimitives";

interface HeaderProps {
  route: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { href: "/#selected-work", id: "#selected-work", label: "Work" },
  { href: "/#clients", id: "#clients", label: "Clients" },
  { href: "/#apps", id: "#apps", label: "Apps" },
  { href: "/#talks", id: "#talks", label: "Talks" },
  { href: "/#credentials", id: "#credentials", label: "Credentials" },
  { href: "/#profiles", id: "#profiles", label: "Profiles" },
] as const;

export function Header({ route, theme, onToggleTheme, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate("/");
  };

  const handleSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (route !== "/") {
      onNavigate(`/${id}`);
      return;
    }
    const target = document.querySelector(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const isDark = theme === "dark";

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/92 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1216px] items-center justify-between gap-4 px-5 md:px-6">
          <a
            href="/"
            onClick={handleHome}
            className="inline-flex h-10 shrink-0 items-center transition-opacity duration-150 hover:opacity-80"
            aria-label="Prince Jain Home"
          >
            <img
              src={isDark ? "/media/prince-wordmark-light.webp" : "/media/prince-wordmark-dark.webp"}
              alt="Prince Jain"
              width={136}
              height={32}
              className="h-7 w-auto object-contain sm:h-8"
            />
          </a>

          <nav aria-label="Primary sections" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleSection(e, item.id)}
                className="text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={SITE_META.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[14px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-150 hover:bg-row-hover hover:decoration-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>

            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[14px] font-medium text-muted transition-colors duration-150 hover:bg-row-hover hover:text-ink md:inline-flex"
            >
              <BrandMark id="github" size={16} />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              className="hidden min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-md border border-control/60 bg-surface text-ink transition-colors duration-150 hover:border-accent md:inline-flex"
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
              aria-label="Open menu"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-md border border-control/60 bg-surface px-2.5 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-accent md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-line bg-surface px-5 py-3 md:hidden"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSection(e, item.id)}
                  className="py-1 font-medium text-ink hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 font-medium text-muted hover:text-ink"
              >
                <BrandMark id="github" size={15} />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas px-2.5 py-1 text-[13px] font-medium text-ink"
              >
                {isDark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{isDark ? "Light mode" : "Dark mode"}</span>
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
