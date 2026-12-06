import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { CaseStudyPage, type CaseStudySlug } from "./pages/CaseStudyPage";
import { applyThemeWithoutFreeze, getInitialTheme, type ThemeMode } from "./lib/theme";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Prince Jain | Full-Stack & AI Systems Engineer",
  "/work/venue-os": "Adelev8 Venue OS | Prince Jain",
  "/work/reachline": "REACHLINE Telemetry | Prince Jain",
  "/work/open-source": "Open Source & CLIs | Prince Jain",
};

function parseRoute(pathname: string): { route: string; slug: CaseStudySlug | null } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/work/venue-os") return { route: clean, slug: "venue-os" };
  if (clean === "/work/reachline") return { route: clean, slug: "reachline" };
  if (clean === "/work/open-source") return { route: clean, slug: "open-source" };
  return { route: "/", slug: null };
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  const { route, slug } = parseRoute(pathname);

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || ROUTE_TITLES["/"];
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", `https://www.prince.sh${route === "/" ? "/" : route}`);
    }
  }, [route]);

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
        route={route}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />
      {slug ? (
        <CaseStudyPage slug={slug} onNavigate={handleNavigate} />
      ) : (
        <HomePage onNavigate={handleNavigate} />
      )}
    </div>
  );
}
