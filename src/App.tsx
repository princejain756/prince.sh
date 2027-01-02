import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { SiteFooter } from "./components/SiteFooter";
import { INSIGHTS_LIST } from "./data/insightsIndex.generated";
import { SOLUTIONS_DATA } from "./data/seoPages";
import { applyThemeWithoutFreeze, getInitialTheme, type ThemeMode } from "./lib/theme";
import { AboutPage } from "./pages/AboutPage";
import { CaseStudyPage, type CaseStudySlug } from "./pages/CaseStudyPage";
import { ContactPage } from "./pages/ContactPage";
import { DiagnosticPage } from "./pages/DiagnosticPage";
import { EvidencePage } from "./pages/EvidencePage";
import { HomePage } from "./pages/HomePage";
import { InsightsPage } from "./pages/InsightsPage";
import { McpIndexPage } from "./pages/McpIndexPage";
import { PhotosPage } from "./pages/PhotosPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { buildRouteGraph, normalizePathname, resolveRouteMeta } from "./seo/routeSchema";

type ParsedRoute =
  | { kind: "home"; route: "/" }
  | { kind: "about"; route: "/about" }
  | { kind: "photos"; route: "/photos" }
  | { kind: "evidence"; route: "/evidence" }
  | { kind: "contact"; route: "/contact" }
  | { kind: "mcp-index"; route: "/mcp-index" }
  | { kind: "diagnostic"; route: "/diagnostic" }
  | { kind: "work"; route: string; slug: CaseStudySlug }
  | { kind: "solutions-index"; route: "/solutions" }
  | { kind: "solution"; route: string; slug: string }
  | { kind: "insights-index"; route: "/insights" }
  | { kind: "insight"; route: string; slug: string }
  | { kind: "not-found"; route: string };

function parseRoute(pathname: string): ParsedRoute {
  const clean = normalizePathname(pathname);
  if (clean === "/") return { kind: "home", route: "/" };
  if (clean === "/about") return { kind: "about", route: "/about" };
  if (clean === "/photos") return { kind: "photos", route: "/photos" };
  if (clean === "/evidence") return { kind: "evidence", route: "/evidence" };
  if (clean === "/contact") return { kind: "contact", route: "/contact" };
  if (clean === "/mcp-index") return { kind: "mcp-index", route: "/mcp-index" };
  if (clean === "/diagnostic") return { kind: "diagnostic", route: "/diagnostic" };
  if (clean === "/work/payproof-ai") return { kind: "work", route: clean, slug: "payproof-ai" };
  if (clean === "/work/venue-os") return { kind: "work", route: clean, slug: "venue-os" };
  if (clean === "/work/reachline") return { kind: "work", route: clean, slug: "reachline" };
  if (clean === "/work/open-source") return { kind: "work", route: clean, slug: "open-source" };
  if (clean === "/solutions") return { kind: "solutions-index", route: "/solutions" };
  if (clean.startsWith("/solutions/")) {
    const slug = clean.slice("/solutions/".length);
    if (SOLUTIONS_DATA.some((s) => s.slug === slug)) {
      return { kind: "solution", route: clean, slug };
    }
    return { kind: "not-found", route: clean };
  }
  if (clean === "/insights") return { kind: "insights-index", route: "/insights" };
  if (clean.startsWith("/insights/")) {
    const slug = clean.slice("/insights/".length);
    if (INSIGHTS_LIST.some((a) => a.slug === slug)) {
      return { kind: "insight", route: clean, slug };
    }
    return { kind: "not-found", route: clean };
  }
  return { kind: "not-found", route: clean };
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

interface AppProps {
  initialPathname?: string;
}

export function App({ initialPathname }: AppProps) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPathname) return initialPathname;
    if (typeof window !== "undefined") return window.location.pathname;
    return "/";
  });

  const parsed = parseRoute(pathname);

  useEffect(() => {
    setTheme(getInitialTheme());
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const routeTarget = parsed.kind === "not-found" ? "/404" : parsed.route;
    const meta = resolveRouteMeta(routeTarget);
    const graph = buildRouteGraph(routeTarget);

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.robots);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (meta.canonical) {
      if (existingCanonical) {
        existingCanonical.setAttribute("href", meta.canonical);
      } else {
        const link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        link.setAttribute("href", meta.canonical);
        document.head.appendChild(link);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:title", meta.ogTitle);
    upsertMeta("property", "og:description", meta.ogDescription);
    upsertMeta("property", "og:url", meta.ogUrl);
    upsertMeta("name", "twitter:title", meta.twitterTitle);
    upsertMeta("name", "twitter:description", meta.twitterDescription);

    let schemaScript =
      document.querySelector('script[type="application/ld+json"][data-route-schema]') ||
      document.querySelector('script[type="application/ld+json"]');
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaScript);
    }
    schemaScript.setAttribute("data-route-schema", "");
    schemaScript.textContent = JSON.stringify(graph);
  }, [parsed.kind, parsed.route]);

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyThemeWithoutFreeze(next);
    setTheme(next);
  };

  const handleNavigate = (target: string) => {
    const [rawPath, hash] = target.split("#");
    const nextPath = rawPath || "/";
    window.history.pushState(null, "", target);
    setPathname(nextPath);
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "auto" });
      }, 20);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <div className="hero-atmosphere min-h-screen bg-canvas text-ink">
      <Header
        route={parsed.route}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />
      {parsed.kind === "home" && <HomePage onNavigate={handleNavigate} />}
      {parsed.kind === "about" && <AboutPage onNavigate={handleNavigate} />}
      {parsed.kind === "photos" && <PhotosPage onNavigate={handleNavigate} />}
      {parsed.kind === "evidence" && <EvidencePage onNavigate={handleNavigate} />}
      {parsed.kind === "contact" && <ContactPage onNavigate={handleNavigate} />}
      {parsed.kind === "mcp-index" && <McpIndexPage onNavigate={handleNavigate} />}
      {parsed.kind === "diagnostic" && <DiagnosticPage onNavigate={handleNavigate} />}
      {parsed.kind === "work" && <CaseStudyPage slug={parsed.slug} onNavigate={handleNavigate} />}
      {parsed.kind === "solutions-index" && <SolutionsPage slug={null} onNavigate={handleNavigate} />}
      {parsed.kind === "solution" && <SolutionsPage slug={parsed.slug} onNavigate={handleNavigate} />}
      {parsed.kind === "insights-index" && <InsightsPage slug={null} onNavigate={handleNavigate} />}
      {parsed.kind === "insight" && <InsightsPage slug={parsed.slug} onNavigate={handleNavigate} />}
      {parsed.kind === "not-found" && (
        <main className="mx-auto max-w-[720px] px-5 py-24 text-center">
          <p className="font-mono text-[13px] text-faint">HTTP 404</p>
          <h1 className="mt-2 text-[34px] font-semibold tracking-tight text-ink">Page not found</h1>
          <p className="mt-3 text-[16px] text-muted">
            This URL does not exist or has been retired. Explore the main portfolio, active solutions, or contact page below.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("/");
              }}
              className="rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink"
            >
              Home
            </a>
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("/solutions");
              }}
              className="rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink"
            >
              Solutions
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("/contact");
              }}
              className="rounded-full border border-line bg-surface px-5 py-2 text-[14px] font-medium text-ink"
            >
              Contact
            </a>
          </div>
        </main>
      )}
      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
