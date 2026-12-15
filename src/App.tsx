import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { CaseStudyPage, type CaseStudySlug } from "./pages/CaseStudyPage";
import { AboutPage } from "./pages/AboutPage";
import { EvidencePage } from "./pages/EvidencePage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { InsightsPage } from "./pages/InsightsPage";
import { ABOUT_PAGE_DATA, SOLUTIONS_DATA } from "./data/seoPages";
import { INSIGHTS_LIST } from "./data/insightsIndex.generated";
import { applyThemeWithoutFreeze, getInitialTheme, type ThemeMode } from "./lib/theme";

type ParsedRoute =
  | { kind: "home"; route: "/" }
  | { kind: "about"; route: "/about" }
  | { kind: "evidence"; route: "/evidence" }
  | { kind: "work"; route: string; slug: CaseStudySlug }
  | { kind: "solutions-index"; route: "/solutions" }
  | { kind: "solution"; route: string; slug: string }
  | { kind: "insights-index"; route: "/insights" }
  | { kind: "insight"; route: string; slug: string }
  | { kind: "not-found"; route: string };

const STATIC_HEAD_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Prince Jain | Full-Stack & AI Systems Engineer",
    description:
      "Full-Stack & AI Systems Engineer in Bengaluru building production venue operations platforms, real-time Kafka telemetry systems, and open-source AI developer tooling.",
  },
  "/about": {
    title: ABOUT_PAGE_DATA.seoTitle,
    description: ABOUT_PAGE_DATA.description,
  },
  "/evidence": {
    title: "Engineering Evidence Registry | Prince Jain",
    description:
      "Verified engineering benchmarks and bounded measurement scopes across Adelev8 Venue OS, REACHLINE Kafka telemetry, Lekha ERP, ctxvitals, and 49 merged upstream OSS PRs.",
  },
  "/work/venue-os": {
    title: "Adelev8 Venue OS | Prince Jain",
    description:
      "Production ticketing, self-service kiosk, counter POS, Razorpay UPI reconciliation, and sub-180 ms QR turnstile anti-passback system in Bengaluru.",
  },
  "/work/reachline": {
    title: "REACHLINE Telemetry | Prince Jain",
    description:
      "Top 10 Showcase at Configure 2026 (condense-io/reachline, Bosch x Zeliot): 214,976 Kafka messages processed at 11 ms p50 and 18 ms p95 with zero restart duplicates.",
  },
  "/work/open-source": {
    title: "Open Source & CLIs | Prince Jain",
    description:
      "49 merged upstream pull requests across 23 repos (LiteLLM, Arize Phoenix, OpenAPITools, DataFusion, Arrow, LanceDB, reqwest) plus 17 published npm CLIs.",
  },
  "/solutions": {
    title: "Engineering Consulting Solutions | Prince Jain",
    description:
      "Eight scoped systems engineering offerings: MCP audits, self-hosted AI gateways, venue QR turnstile POS, ERPNext v16, Kafka telemetry, RAG copilots, and Razorpay slot booking.",
  },
  "/insights": {
    title: "Engineering Insights & Benchmarks | Prince Jain",
    description:
      "Primary-source technical notes and production benchmarks covering MCP context audits, LiteLLM stream resets, QR anti-passback, ERPNext sync, and Kafka telemetry.",
  },
};

function parseRoute(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return { kind: "home", route: "/" };
  if (clean === "/about") return { kind: "about", route: "/about" };
  if (clean === "/evidence") return { kind: "evidence", route: "/evidence" };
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

function resolveRouteHead(parsed: ParsedRoute): { title: string; description: string; robots: string } {
  if (parsed.kind === "solution") {
    const sol = SOLUTIONS_DATA.find((s) => s.slug === parsed.slug);
    if (sol) return { title: sol.seoTitle, description: sol.description, robots: "index,follow,max-image-preview:large" };
  }
  if (parsed.kind === "insight") {
    const art = INSIGHTS_LIST.find((a) => a.slug === parsed.slug);
    if (art) return { title: art.seoTitle, description: art.description, robots: "index,follow,max-image-preview:large" };
  }
  if (parsed.kind === "not-found") {
    return { title: "Page Not Found | Prince Jain", description: "Requested page was not found on prince.sh.", robots: "noindex,follow" };
  }
  const base = STATIC_HEAD_META[parsed.route] || STATIC_HEAD_META["/"];
  return { ...base, robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" };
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
    const meta = resolveRouteHead(parsed);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute("content", meta.robots);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && parsed.kind !== "not-found") {
      canonical.setAttribute("href", `https://www.prince.sh${parsed.route === "/" ? "/" : parsed.route}`);
    }
  }, [parsed]);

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
      {parsed.kind === "evidence" && <EvidencePage onNavigate={handleNavigate} />}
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
            This URL does not exist or has been retired. Explore the main engineering portfolio or active solutions below.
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
          </div>
        </main>
      )}
    </div>
  );
}
