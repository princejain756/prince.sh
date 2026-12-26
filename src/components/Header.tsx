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
  { href: "/#selected-work", id: "#selected-work", label: "Work", isRoute: false },
  { href: "/solutions", id: "/solutions", label: "Solutions", isRoute: true },
  { href: "/mcp-index", id: "/mcp-index", label: "MCP Index", isRoute: true },
  { href: "/insights", id: "/insights", label: "Insights", isRoute: true },
  { href: "/about", id: "/about", label: "About", isRoute: true },
  { href: "/contact", id: "/contact", label: "Contact", isRoute: true },
] as const;

export function Header({ route, theme, onToggleTheme, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate("/");
  };

  const handleSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (item.isRoute) {
      onNavigate(item.href);
      return;
    }
    if (route !== "/") {
      onNavigate(item.href);
      return;
    }
    const target = document.querySelector(item.id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const isDark = theme === "dark";

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 md:px-6">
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
              className="h-7 w-auto object-contain"
            />
          </a>

          <nav aria-label="Primary sections" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                item.isRoute && (route === item.href || route.startsWith(`${item.href}/`));
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSection(e, item)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-150 hover:bg-subtle hover:text-ink ${
                    active ? "bg-subtle text-ink" : "text-muted"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SITE_META.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>

            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-muted transition-colors duration-150 hover:bg-subtle hover:text-ink md:inline-flex"
            >
              <BrandMark id="github" size={15} />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-150 hover:border-control hover:bg-subtle md:inline-flex"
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
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-control md:hidden"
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
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSection(e, item)}
                  className="py-1 font-medium text-ink hover:text-muted"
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
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-[13px] font-medium text-ink"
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
