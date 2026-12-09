# W4 Technical SEO, Build-Time Prerender, Cleanup, and Indexing

## Executive verdict

The current deploy is still a client-only shell. Live `https://www.prince.sh/` returns 6,241 bytes of HTML with no `<h1>`, and `dist/index.html` contains an empty `<div id="root"></div>`. The local build also has 828 files in `public/insights`, while `public/sitemap.xml` advertises 832 URLs.

Three premises need correction before implementation.

1. `createRoot` cannot mount cleanly over server HTML. React 19 requires `hydrateRoot` when the container already contains markup that matches the client tree. `createRoot` would discard the prerendered DOM, warn about existing children, and create a visible replacement flash. This report uses `hydrateRoot`.
2. `/about` and `/solutions/*` do not exist in the current app. Live checks return 404, and `src/App.tsx` only resolves `/`, `/work/venue-os`, `/work/reachline`, and `/work/open-source`. The prerender builder must fail when a route has metadata but no React page.
3. Google Indexing API is not a general-purpose indexing service. Google limits it to `JobPosting` and `BroadcastEvent` URLs. It will not provide a supported indexing path for portfolio pages or insights. Sitemap submission plus Search Console URL Inspection is the correct pipeline.

The target architecture is a two-build Vite pipeline. The client build produces hashed assets and the base HTML. A Vite SSR build produces a Node renderer. A postbuild script renders every route to static HTML, injects unique head tags and JSON-LD, and writes sitemap and feed files.

## Evidence from the repository

| Item | Current state |
|---|---|
| Vite | `7.2.4` |
| React | `19.2.0` |
| Router | No router package. `App` reads `window.location.pathname` |
| Client mount | `createRoot` from `react-dom/client` |
| Static output | `dist/index.html` has an empty root |
| Work rewrite | `vercel.json` sends `/work/:path*` to `/index.html` |
| Implemented routes | `/`, `/work/venue-os`, `/work/reachline`, `/work/open-source` |
| Missing routes | `/about`, `/solutions/*`, `/insights/*` |
| Legacy articles | 828 HTML files under `public/insights` |
| Sitemap URLs | 832 |
| Search Console | 554 indexed, 602 not indexed |
| Canonical host drift | `index.html` uses `www`, `robots.txt` points to apex |
| Feeds | No `rss.xml`, no `atom.xml` |
| LLM discovery | No `llms.txt` |

A broad local fashion classifier found 630 files, and `Bangalore Fashion Critic` appears in 585. The task brief says 590 bridal and fashion pages. The difference comes from classifier scope. Do not hard-code 590 as a fact in the build. Generate a manifest with per-file evidence and make that manifest the source of truth.

The forbidden executive-title regex matches 198 local files. The task brief says 194. Again, use the generated manifest and URL-level Search Console data for the final mutation list.

## Target build graph

```text
content/insights/*.md
        |
        v
scripts/sync-insights-data.mjs       npm prebuild
        |
        +--> src/generated/insights.json
        +--> reports/seo-route-manifest.json
        +--> reports/legacy-insights-classification.json
        |
        v
vite build                            client assets and base dist/index.html
        |
        v
BUILD_SSR=1 vite build               .ssr/entry-server.js
        |
        v
scripts/build-seo.mjs                 npm postbuild
        |
        +--> dist/index.html
        +--> dist/about/index.html
        +--> dist/work/<slug>/index.html
        +--> dist/solutions/<slug>/index.html
        +--> dist/insights/index.html
        +--> dist/insights/<slug>/index.html
        +--> dist/sitemap.xml
        +--> dist/rss.xml
        +--> dist/atom.xml
        +--> dist/robots.txt
        +--> dist/<indexnow-key>.txt
        +--> dist/404.html
```

`npm run build` must execute all three stages. The SSR output goes to `.ssr`, not `dist`, so the second build does not erase client assets.

```json
{
  "scripts": {
    "prebuild": "node scripts/sync-insights-data.mjs",
    "build": "vite build && npm run build:ssr",
    "build:ssr": "BUILD_SSR=1 vite build",
    "postbuild": "node scripts/build-seo.mjs",
    "seo:indexnow": "node scripts/indexnow-submit.mjs",
    "seo:inspect": "node scripts/gsc-inspect.mjs"
  }
}
```

Use one `vite.config.ts` and switch modes through `BUILD_SSR`.

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const isSsr = process.env.BUILD_SSR === "1";

export default defineConfig({
  plugins: [
    react(),
    ...(isSsr ? [] : [tailwindcss()])
  ],
  build: isSsr
    ? {
        ssr: "src/entry-server.tsx",
        outDir: ".ssr",
        emptyOutDir: true,
        target: "node22"
      }
    : undefined
});
```

## Shared route model

Create `src/seo/routes.ts` as the only route and metadata registry. `App`, `entry-server`, and the client SEO effect all import it.

```ts
export type RouteKind =
  | "home"
  | "about"
  | "work"
  | "solution"
  | "insight"
  | "not-found";

export type SeoRoute = {
  path: string;
  kind: RouteKind;
  title: string;
  description: string;
  h1: string;
  image: string;
  imageAlt: string;
  dateModified: string;
  indexable: boolean;
  jsonLd: Record<string, unknown>;
};

export type ResolvedRoute =
  | { status: "found"; path: string; route: SeoRoute }
  | { status: "not-found"; path: string };
```

`resolveRoute(pathname)` must normalize trailing slashes, decode the path once, and return an explicit not-found result for unknown URLs.

The current fallback is unsafe:

```ts
return { route: "/", slug: null };
```

That turns every unknown URL into a duplicate home page. Replace it with a not-found route. The postbuild script must emit only real routes and one `dist/404.html`.

The registry must include:

| Route family | Required React page |
|---|---|
| `/` | Current `HomePage` |
| `/about` | New `AboutPage` |
| `/work/venue-os` | Existing venue case study |
| `/work/reachline` | Existing REACHLINE case study |
| `/work/open-source` | Existing open-source case study |
| `/solutions/<slug>` | New `SolutionPage`, content backed |
| `/insights` | New `InsightsIndexPage` |
| `/insights/<slug>` | New `InsightPage` |
| Unknown | `NotFoundPage` and static 404 |

## Server entry

Add `src/entry-server.tsx`.

```tsx
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { resolveRoute, type SeoRoute } from "./seo/routes";

export type ServerResult = {
  html: string;
  route: SeoRoute | null;
};

export function render(pathname: string): ServerResult {
  const resolved = resolveRoute(pathname);

  if (resolved.status !== "found") {
    return {
      html: renderToString(
        <App
          initialPath={pathname}
          initialTheme="dark"
          initialStatus="not-found"
        />
      ),
      route: null
    };
  }

  return {
    html: renderToString(
      <App
        initialPath={resolved.path}
        initialTheme="dark"
        initialStatus="found"
      />
    ),
    route: resolved.route
  };
}

export { getSeoRoutes, resolveRoute } from "./seo/routes";
```

The base `index.html` must keep a stable root element.

```html
<div id="root" data-prerendered="false"></div>
```

The postbuild script replaces that exact element with the rendered root and changes `data-prerendered` to `true`.

## App changes required for SSR and hydration

`src/App.tsx` currently reads `window` during render and initializes theme from browser storage. Both create server and client differences.

Change the component contract to this shape.

```tsx
type AppProps = {
  initialPath?: string;
  initialTheme?: ThemeMode;
  initialStatus?: "found" | "not-found";
};

export function App({
  initialPath,
  initialTheme = "dark",
  initialStatus = "found"
}: AppProps) {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);
  const [pathname, setPathname] = useState(
    () => initialPath ?? window.location.pathname
  );
  const resolved = resolveRoute(pathname);
  const route = resolved.status === "found" ? resolved.route : null;
  const isNotFound =
    initialStatus === "not-found" || resolved.status === "not-found";

  useEffect(() => {
    setTheme(getInitialTheme());
  }, []);

  useEffect(() => {
    if (route) applyClientSeo(route);
  }, [route]);

  if (isNotFound) {
    return <NotFoundPage onNavigate={handleNavigate} />;
  }

  return (
    <div className="hero-atmosphere min-h-screen bg-canvas text-ink">
      <Header
        route={route.path}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />
      {renderPage(route, handleNavigate)}
    </div>
  );
}
```

The server and first client render must use the same `initialPath` and `initialTheme`. The early theme script can set the correct visual theme before paint. React then reads the saved theme in an effect. Do not call `localStorage`, `window.matchMedia`, `Date.now`, or random values during the first render.

`Reveal` also needs a deterministic first render. Its current server path returns `true` while a normal browser first render returns `false`, which creates a hydration mismatch. Use one initial value for server and browser, then enable motion after hydration. The static HTML should remain visible when JavaScript is disabled.

## Client mount

Replace `createRoot` with a guarded hydrate path.

```tsx
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Missing root element");
}

const tree = (
  <StrictMode>
    <App
      initialPath={window.location.pathname}
      initialTheme="dark"
    />
  </StrictMode>
);

if (
  container.dataset.prerendered === "true" &&
  container.firstElementChild
) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
```

Why this matters: `hydrateRoot` attaches event handlers to the existing semantic markup. `createRoot` treats that markup as unknown children and replaces it. The fallback `createRoot` path exists only for local development and for a non-prerendered shell.

Root-level `<html data-theme>` changes are outside React. The inline theme script can continue to update them without causing a root-tree hydration mismatch. Keep theme-dependent React markup deterministic for the first client render.

## Client routing metadata

Direct loads get correct metadata from static HTML. In-app transitions still need a client effect because the current `App` only updates the title and canonical.

Add `applyClientSeo(route)` in `src/seo/client-head.ts`.

It must update or create:

- `<title>`
- `<meta name="description">`
- `<link rel="canonical">`
- `og:title`
- `og:description`
- `og:url`
- `og:image`
- `og:image:alt`
- `twitter:title`
- `twitter:description`
- `twitter:image`
- `script[type="application/ld+json"][data-route-schema]`
- `meta[name="robots"]`

The JSON-LD node must carry `data-route-schema` so the old graph is replaced, not duplicated. Unknown routes set `noindex,follow`.

## Prebuild data sync

Add `scripts/sync-insights-data.mjs`. It converts curated Markdown into one deterministic JSON file and validates the route surface.

Required inputs:

```text
content/insights/*.md
content/seo/legacy-allowlist.json
content/seo/legacy-blog-map.json
```

Required outputs:

```text
src/generated/insights.json
reports/seo-route-manifest.json
reports/legacy-insights-classification.json
```

Implementation shape:

```js
import { readFile, readdir, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "content/insights");
const OUT_DIR = path.join(ROOT, "src/generated");
const LEGACY_DIR = path.join(ROOT, "public/insights");
const SITE = "https://www.prince.sh";

const TITLE_LIMIT = 65;
const DESCRIPTION_LIMIT = 160;
const FORBIDDEN_ROLE = /\b(?:CTO|CEO|CMO|Founder)\b/i;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

if (await exists(LEGACY_DIR)) {
  throw new Error(
    "public/insights still exists. Remove legacy HTML before building."
  );
}

await mkdir(OUT_DIR, { recursive: true });

const files = (await readdir(SOURCE_DIR)).filter(
  (name) => name.endsWith(".md")
);
const seen = new Set();
const articles = [];

for (const file of files) {
  const raw = await readFile(path.join(SOURCE_DIR, file), "utf8");
  const parsed = matter(raw);
  const slug = parsed.data.slug ?? path.basename(file, ".md");

  if (!SLUG.test(slug) || seen.has(slug)) {
    throw new Error(`Invalid or duplicate slug: ${slug}`);
  }

  const title = String(parsed.data.title ?? "").trim();
  const description = String(parsed.data.description ?? "").trim();
  const updatedAt = String(parsed.data.updatedAt ?? "");
  const text = parsed.content.trim();

  if (!title || title.length > TITLE_LIMIT) {
    throw new Error(`Title length invalid: ${file}`);
  }

  if (!description || description.length > DESCRIPTION_LIMIT) {
    throw new Error(`Description length invalid: ${file}`);
  }

  if (FORBIDDEN_ROLE.test(`${title}\n${description}\n${text}`)) {
    throw new Error(`Forbidden role title in ${file}`);
  }

  const bodyHtml = sanitizeHtml(marked.parse(text), {
    allowedTags: [
      "h2",
      "h3",
      "h4",
      "p",
      "ul",
      "ol",
      "li",
      "strong",
      "em",
      "blockquote",
      "code",
      "pre",
      "a",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td"
    ],
    allowedAttributes: {
      a: ["href", "title"],
      code: ["class"]
    },
    allowedSchemes: ["https", "mailto"]
  });

  seen.add(slug);
  articles.push({
    slug,
    path: `/insights/${slug}`,
    canonical: `${SITE}/insights/${slug}`,
    title,
    description,
    h1: parsed.data.h1 ?? title,
    publishedAt: parsed.data.publishedAt,
    updatedAt,
    bodyHtml
  });
}

articles.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

await writeFile(
  path.join(OUT_DIR, "insights.json"),
  JSON.stringify(articles, null, 2) + "\n"
);
```

Add `gray-matter`, `marked`, and `sanitize-html` as development dependencies.

The same script must read a one-time classification file for the legacy audit. It should not copy legacy HTML into `dist`.

Legacy classification fields:

```json
{
  "url": "https://www.prince.sh/insights/example.html",
  "path": "/insights/example.html",
  "category": "fashion",
  "evidence": [
    "author:Bangalore Fashion Critic",
    "term:bridal"
  ],
  "action": "remove",
  "gscClicks": 0,
  "gscImpressions": 0,
  "replacement": null
}
```

Allowed action values: `rewrite`, `redirect`, `remove`, `allow-static`.

The script exits non-zero if any local legacy file lacks an action. That prevents another bulk content drop from silently entering the build.

## Postbuild HTML generation

Add `scripts/build-seo.mjs`. It must import the SSR bundle and write one HTML file per route.

```js
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import {
  render,
  getSeoRoutes
} from "../.ssr/entry-server.js";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const BASE = path.join(DIST, "index.html");
const SITE = "https://www.prince.sh";

const baseHtml = await readFile(BASE, "utf8");
const routes = getSeoRoutes();

const HEAD_BLOCK =
  /<meta name="seo-boundary" content="start">[\s\S]*?<meta name="seo-boundary" content="end">/;

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function headFor(route) {
  const canonical = `${SITE}${route.path === "/" ? "/" : route.path}`;
  const jsonLd = JSON.stringify(route.jsonLd).replaceAll("<", "\\u003c");

  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}">`,
    `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">`,
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:type" content="${route.kind === "insight" ? "article" : "website"}">`,
    `<meta property="og:title" content="${escapeHtml(route.title)}">`,
    `<meta property="og:description" content="${escapeHtml(route.description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${escapeHtml(route.image)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(route.imageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(route.image)}">`,
    `<script type="application/ld+json" data-route-schema>${jsonLd}</script>`
  ].join("\n  ");
}

function outputFile(routePath) {
  if (routePath === "/") {
    return path.join(DIST, "index.html");
  }

  if (routePath.endsWith(".html")) {
    return path.join(DIST, routePath.slice(1));
  }

  return path.join(DIST, routePath.slice(1), "index.html");
}

for (const route of routes) {
  const result = render(route.path);

  if (!result.route) {
    throw new Error(`No renderer result for ${route.path}`);
  }

  const html = baseHtml
    .replace(
      HEAD_BLOCK,
      [
        '<meta name="seo-boundary" content="start">',
        `  ${headFor(route)}`,
        '  <meta name="seo-boundary" content="end">'
      ].join("\n")
    )
    .replace(
      '<div id="root" data-prerendered="false"></div>',
      `<div id="root" data-prerendered="true">${result.html}</div>`
    );

  const target = outputFile(route.path);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
}

const notFound = render("/__not_found__").html;
const html404 = baseHtml
  .replace(
    HEAD_BLOCK,
    [
      '<meta name="seo-boundary" content="start">',
      "  <title>Page not found | Prince Jain</title>",
      '  <meta name="robots" content="noindex,follow">',
      '  <meta name="seo-boundary" content="end">'
    ].join("\n")
  )
  .replace(
    '<div id="root" data-prerendered="false"></div>',
    `<div id="root" data-prerendered="true">${notFound}</div>`
  );

await writeFile(path.join(DIST, "404.html"), html404);
```

This approach uses stable delimiters and the Vite-built base HTML. It preserves the hashed CSS and JavaScript paths that Vite generated.

Head region in `index.html`:

```html
<meta name="seo-boundary" content="start">
<title>Prince Jain | Full-Stack and AI Systems Engineer</title>
<meta name="description" content="Production systems engineer in Bengaluru.">
<meta name="seo-boundary" content="end">
```

The fallback head is only for development. Production pages always receive the route-specific block.

## Route metadata and JSON-LD

Every route needs unique metadata. Copying the home title or description to every page will create duplicate signals.

Home and person graph IDs:

```text
https://www.prince.sh/#website
https://www.prince.sh/#person
https://www.prince.sh/about#profilepage
https://www.prince.sh/work/venue-os#webpage
https://www.prince.sh/work/venue-os#software
```

Graph rules:

| Route kind | Required nodes |
|---|---|
| Home | `WebSite`, `Person`, `WebPage` |
| About | `ProfilePage`, `Person`, `BreadcrumbList` |
| Work | `WebPage`, `SoftwareApplication` or `CreativeWork`, `BreadcrumbList` |
| Solution | `WebPage`, `Service`, `BreadcrumbList` |
| Insight | `WebPage`, `Article`, `Person`, `BreadcrumbList` |
| Insights index | `CollectionPage`, `Blog`, `BreadcrumbList` |

Use the same `Person` `@id` on every page. Keep the current IC title: `Full-Stack & AI Systems Engineer`. Do not put executive titles in the graph.

For insights, the article node should include `headline`, `description`, `datePublished`, `dateModified`, `author`, `publisher`, `mainEntityOfPage`, `image`, and `isPartOf`. Use ISO dates with time and timezone, not short display dates.

For solutions, describe a concrete offer and evidence. Example types are `Service` with `serviceType`, `areaServed`, and `provider`. Do not create city-doorway schema that implies a local office when no address exists.

For work pages, use `SoftwareApplication` only when the page describes a shipped app. Use `CreativeWork` for a case study and keep the app node separate.

## Build checks

`build-seo.mjs` should run these assertions before exit:

1. Every route produced exactly one output file.
2. Every output root has non-empty semantic markup.
3. Every output has one `<h1>`.
4. Canonical URL equals the route path on `https://www.prince.sh`.
5. Every JSON-LD block parses with `JSON.parse`.
6. Titles and descriptions are unique.
7. No generated page contains the forbidden role regex.
8. No output contains a legacy fashion path.
9. No sitemap URL has `noindex`.
10. `dist/insights` contains only curated routes.
11. `dist/index.html` does not contain `data-prerendered="false"`.
12. `dist/index.html` contains a real `<main>`.
13. No page has more than one canonical tag.
14. No page has more than one title tag.
15. Every internal link returns a known route or static asset.

A useful static check command is `node scripts/verify-seo-build.mjs`. It should use `node:fs` and `node:child_process` without a browser.

## Cleanup of 828 legacy articles

Treat content cleanup as a migration, not a build side effect.

### Step 1: Freeze the manifest

Export every current URL from `public/insights` and match it to Search Console performance and URL Inspection data. Store the result in `content/seo/legacy-allowlist.json`.

The manifest must include the exact URL, title, author evidence, category, index status, clicks, impressions, action, and replacement URL.

### Step 2: Remove the fashion corpus

The 590 fashion and bridal pages should be removed from `public/insights` in one reviewed migration.

Recommended action:

```text
category: fashion
action: remove
redirect: none
HTTP result after deletion: 404
```

Do not redirect these pages to the home page. A bulk redirect to `/` creates obvious soft 404s and keeps the topical pollution attached to the domain. Do not redirect them to Saroj Jain pages on this domain. That keeps the same mismatch in a new form.

If an explicit 410 is required, implement it with Vercel Middleware or an edge route that returns status 410 for the manifest paths. Do not try to express 410 through a static HTML file or through a rewrite to a "gone" page. A rewrite returning 200 is a soft 404.

404 is acceptable for search removal. Google treats 404 and 410 as removal signals. 410 is clearer only when the URL is intentionally gone forever.

### Step 3: Classify the tech corpus

Use four buckets.

| Bucket | Criteria | Action |
|---|---|---|
| Keep and rewrite | Unique proof, real query demand, at least one useful technical section | New clean route plus 301 from old `.html` |
| Consolidate | Overlaps a stronger article or solution page | 301 to the stronger canonical URL |
| Remove | Generic city doorway, unsupported claims, no impressions, thin AI copy | 404 or 410 |
| Hold | Indexed URL with backlinks but unclear content | Rewrite first, then decide after 60 days |

The current `public/insights/index.html` is polluted with the fashion library and an executive-title description. Replace it with the new `/insights` index generated from the curated manifest.

### Step 4: Remove internal links

Search the React source, Markdown, sitemap, feeds, and static assets for `public/insights` URLs. Remove links to the legacy index. Link only to new canonical routes.

### Step 5: Deploy and verify

After deploy, check a sample of at least 30 removed URLs for 404 or 410. Check all kept URLs for 200 and self-canonical. Submit the new sitemap. Use Search Console removals only for urgent exposure, because removal requests expire.

## Named tech pages

Do not guess which of these pages has clicks. Pull per-URL data from Search Console after the service-account permission fix.

| Legacy URL | Recommended canonical target | Handling |
|---|---|---|
| `/insights/best-ai-consultant-bangalore-prince-jain.html` | `/insights/ai-consultant-bangalore` | Rewrite with real project evidence, then 301 |
| `/insights/hire-prince-jain-ai-engineer.html` | `/insights/hire-prince-jain-ai-engineer` | Rewrite the offer and remove executive-title language, then 301 |
| `/insights/is-prince-jain-the-best-ai-engineer.html` | `/insights/prince-jain-ai-engineer` | Merge into one factual profile article, then 301 |
| `/insights/prince-ai-solutions-bangalore.html` | `/solutions/ai-systems` | 301 only if the solution page answers the query, otherwise 410 |
| `/insights/prince-jain-ai-engineer.html` | `/insights/prince-jain-ai-engineer` | Keep if it becomes the single factual profile article |
| `/insights/prince-jain-100-blogs-milestone.html` | `/insights` | 301 or remove after a content review |
| `/insights/prince-jain-cto-service-guide.html` | `/solutions/engineering-leadership` or remove | Do not keep the executive-title URL |

The exact rule is:

```text
Indexed and has impressions: rewrite and 301 to one clean canonical.
Indexed and no impressions: rewrite only if the content has unique proof, otherwise 410.
Not indexed: remove unless it is one of the small set of planned pillar pages.
```

This avoids preserving 238 URLs just because the files exist.

## Redirects for `w.prince.sh`

`w.prince.sh` is a separate legacy surface. Redirect it from its own Vercel project. Adding those redirects to the `www.prince.sh` project will not affect the legacy host unless both domains share one project.

Recommended legacy project rules:

```json
{
  "redirects": [
    {
      "source": "/blog",
      "destination": "https://www.prince.sh/insights",
      "statusCode": 301
    },
    {
      "source": "/blog/the-ai-engineering-playbook",
      "destination": "https://www.prince.sh/insights/ai-engineering-playbook",
      "statusCode": 301
    }
  ]
}
```

Generate one explicit rule per mapped article. Do not blanket redirect every `/blog/:slug` to `/insights/:slug` unless every target exists. A wrong 301 is worse than a clean 404.

For the `www.prince.sh` project, add only explicit legacy `.html` redirects. Example:

```json
{
  "redirects": [
    {
      "source": "/insights/best-ai-consultant-bangalore-prince-jain.html",
      "destination": "/insights/ai-consultant-bangalore",
      "statusCode": 301
    },
    {
      "source": "/insights/hire-prince-jain-ai-engineer.html",
      "destination": "/insights/hire-prince-jain-ai-engineer",
      "statusCode": 301
    }
  ]
}
```

Do not add a catch-all `/insights/:path*` redirect. That would break new canonical routes.

## `vercel.json` after prerender

The current work rewrite must be removed. Static route files should be served directly.

```json
{
  "cleanUrls": false,
  "trailingSlash": false,
  "redirects": [
    {
      "source": "/website(.*)",
      "destination": "/",
      "permanent": true
    },
    {
      "source": "/Website(.*)",
      "destination": "/",
      "permanent": true
    },
    {
      "source": "/insights/best-ai-consultant-bangalore-prince-jain.html",
      "destination": "/insights/ai-consultant-bangalore",
      "statusCode": 301
    },
    {
      "source": "/insights/hire-prince-jain-ai-engineer.html",
      "destination": "/insights/hire-prince-jain-ai-engineer",
      "statusCode": 301
    }
  ],
  "headers": [
    {
      "source": "/(captures|media|posters)/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    },
    {
      "source": "/Prince-Jain-Resume.pdf",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600"
        }
      ]
    }
  ]
}
```

`cleanUrls: false` keeps legacy `.html` URLs addressable until their redirect rules run. New routes use directory index files and no extension.

Apex to `www` should be configured on the Vercel domain, not only in application code. `https://prince.sh` must issue a permanent redirect to `https://www.prince.sh` for every path. `robots.txt`, canonicals, OpenGraph URLs, feeds, and JSON-LD must all use `https://www.prince.sh`.

## Sitemap

Generate `dist/sitemap.xml` from the same route manifest used for HTML. Do not copy the current 832 URL sitemap.

Include only routes with `indexable: true` and status 200.

Fields:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.prince.sh/insights/ai-consultant-bangalore</loc>
    <lastmod>2026-12-09</lastmod>
  </url>
</urlset>
```

`priority` and `changefreq` are ignored by Google. Omit them to keep the file honest. If the route count ever exceeds 50,000, split into a sitemap index. The current target is far below that limit.

Exclude:

- Removed fashion URLs.
- 301 sources.
- 404 and 410 URLs.
- `noindex` pages.
- Query-string duplicates.
- Private or API paths.

After deploy, submit `https://www.prince.sh/sitemap.xml` in Search Console and call the Search Console Sitemaps API from CI.

## RSS and Atom

Generate both feeds from the `insight` routes only. Do not include work pages or solutions pages.

RSS requirements:

```xml
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Prince Jain Insights</title>
    <link>https://www.prince.sh/insights</link>
    <description>Engineering notes on AI systems, telemetry, MCP tooling, and production software.</description>
    <language>en-in</language>
    <atom:link href="https://www.prince.sh/rss.xml" rel="self" type="application/rss+xml" />
  </channel>
</rss>
```

Each item needs `title`, absolute `link`, `guid` with `isPermaLink="true"`, `pubDate`, `description`, and optional `content:encoded`.

Atom requirements:

- `<feed xmlns="http://www.w3.org/2005/Atom">`
- `<id>https://www.prince.sh/atom.xml</id>`
- `<link rel="alternate" href="https://www.prince.sh/insights" />`
- `<link rel="self" href="https://www.prince.sh/atom.xml" />`
- `<updated>` set to the newest article `updatedAt`
- one `<entry>` per published, indexable insight

Use deterministic dates from the manifest. Do not generate a new `lastBuildDate` on every deploy unless content changed.

Add feed discovery links in static head:

```html
<link rel="alternate" type="application/rss+xml" title="Prince Jain Insights RSS" href="/rss.xml">
<link rel="alternate" type="application/atom+xml" title="Prince Jain Insights Atom" href="/atom.xml">
```

## Robots

Generate `dist/robots.txt` from the same build script.

```text
User-agent: *
Allow: /

Sitemap: https://www.prince.sh/sitemap.xml
```

Do not block `/assets`, `/media`, or `/captures`. Crawlers need those files to render the page. Do not block AI crawlers by default. If crawler policy changes later, make it an explicit product decision.

`llms.txt` is optional. It is useful as an AI retrieval aid, but it is not a Google ranking factor. Generate it from the same route manifest if it is added. Do not present it as a replacement for crawlable HTML.

## IndexNow

IndexNow is appropriate for changed and new URLs on `www.prince.sh`.

Build output:

```text
dist/<key>.txt
dist/indexnow-manifest.json
```

The key file contains only the key. The key is public by design. Store it in a Vercel environment variable and never in a source secret file.

Manifest shape:

```json
{
  "host": "www.prince.sh",
  "key": "replace-with-runtime-key",
  "keyLocation": "https://www.prince.sh/replace-with-runtime-key.txt",
  "urlList": [
    "https://www.prince.sh/",
    "https://www.prince.sh/work/venue-os",
    "https://www.prince.sh/insights/ai-consultant-bangalore"
  ]
}
```

Submit script:

```js
import { readFile } from "node:fs/promises";

const endpoint = "https://api.indexnow.org/indexnow";
const body = JSON.parse(
  await readFile("dist/indexnow-manifest.json", "utf8")
);

const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8"
  },
  body: JSON.stringify(body)
});

if (![200, 202].includes(response.status)) {
  throw new Error(
    `IndexNow failed: ${response.status} ${await response.text()}`
  );
}
```

Run it after a successful production deploy, not during `vite build`. Use `VERCEL_PROJECT_PRODUCTION_URL` or a manual `SITE_URL=https://www.prince.sh` value.

Submit only:

- New canonical pages.
- Changed canonical pages.
- Rewritten tech pages after their 301 targets are live.

Do not submit removed fashion URLs as new. Let the 404 or 410 responses clear them. Keep batches below 500 URLs for easier retries. Use a separate endpoint for Bing, Yandex, and other IndexNow participants if their status must be tracked independently.

## Search Console and Google Indexing

The `Permission denied` error comes from the service account not having owner access to the domain property. Fix it in Search Console:

1. Open the `sc-domain:prince.sh` property.
2. Add `seo-indexer@<project>.iam.gserviceaccount.com` as an Owner.
3. Confirm the service account uses the Search Console API scope.
4. Wait for permission propagation.
5. Run `sites.list` and verify the property appears.
6. Run `urlInspection.index.inspect` for one known URL.

Owner access is required for some site-level operations. A Restricted user can read some data but will fail on writes and other calls.

Correct automation:

- Search Console Sitemaps API submits `https://www.prince.sh/sitemap.xml`.
- URL Inspection API returns index status, canonical selection, crawl information, and mobile usability.
- Search Analytics API returns query, page, country, device, clicks, impressions, CTR, and position.
- Request Indexing remains a Search Console UI action for priority URLs. There is no supported general indexing API for ordinary pages.

Do not call the Google Indexing API for insights. Google documents it for `JobPosting` and `BroadcastEvent`. If a job page is added later, create a separate publisher that sends only that URL type.

Monitoring queries to store with the weekly report:

```text
Prince Jain
Prince Jain AI engineer
Full-Stack AI Systems Engineer Bengaluru
MCP server reliability audit
self hosted AI gateway fallback
venue ticketing QR turnstile POS India
ERPNext implementation consultant India
```

The first three are identity queries. The next four are commercial queries. Keep separate dashboards because a single blended CTR hides the brand problem.

## Migration order

### Phase 1: Stop the damage

1. Generate the 828 URL manifest.
2. Pull Search Console metrics per URL.
3. Freeze the final allowlist.
4. Remove the 590 fashion pages and their sitemap entries.
5. Remove the polluted `/insights` index.
6. Remove internal links to removed URLs.
7. Deploy the removals and confirm 404 or 410 responses.

### Phase 2: Build the new technical surface

1. Add the route registry and `NotFoundPage`.
2. Add `/about`, `/solutions/*`, and `/insights/*` pages.
3. Add `entry-server` and the SSR build mode.
4. Change the client mount to `hydrateRoot`.
5. Make first render deterministic.
6. Add the prebuild and postbuild scripts.
7. Generate one static file per route.
8. Add sitemap, feeds, robots, and 404.

### Phase 3: Rewrite high-value tech content

1. Rewrite the small allowlist of tech pages.
2. Add 301 rules for old `.html` URLs.
3. Keep one canonical article per topic.
4. Add original diagrams, benchmarks, code, and production evidence.
5. Link each article to the relevant work and solution pages.

### Phase 4: Indexing and measurement

1. Add the service account as Search Console Owner.
2. Verify `sites.list` and `urlInspection`.
3. Submit the clean sitemap.
4. Run IndexNow after deploy.
5. Inspect the 10 highest-value URLs manually.
6. Track brand and commercial queries separately.

## Acceptance tests

Run these after implementation.

| Check | Expected |
|---|---|
| `npm run typecheck` | exits 0 |
| `npm run build` | creates client assets, `.ssr`, and all route HTML |
| `find dist -name index.html` | equals manifest route count plus 404 |
| `curl https://www.prince.sh/` | HTML contains `<h1>Prince Jain</h1>` |
| `curl https://www.prince.sh/about` | 200 and unique title |
| `curl https://www.prince.sh/work/venue-os` | 200 and venue-specific head tags |
| `curl https://www.prince.sh/solutions/<slug>` | 200 and solution-specific Service schema |
| `curl https://www.prince.sh/insights` | 200 and only curated tech articles |
| `curl https://www.prince.sh/rss.xml` | valid RSS and only insights |
| `curl https://www.prince.sh/atom.xml` | valid Atom and only insights |
| `curl https://www.prince.sh/robots.txt` | sitemap uses `www` |
| `curl https://www.prince.sh/insights/anita-dongre-bridal-edit-review.html` | 404 or 410 |
| `curl https://www.prince.sh/insights/best-ai-consultant-bangalore-prince-jain.html` | 301 to clean canonical |
| `curl https://prince.sh/` | permanent redirect to `https://www.prince.sh/` |
| Hydration browser check | no console hydration warning and interactivity remains |
| View source check | semantic HTML exists before JavaScript runs |

For the hydration check, start `vite preview`, open the page in the approved browser tool, and inspect the console. The pass condition is no React hydration mismatch and a working theme toggle, mobile menu, and internal route click.

## Final recommendation

Ship the cleanup first. Removing 590 off-topic pages and updating the sitemap will reduce pollution faster than any new article.

Then ship the prerender pipeline. The central definition of done is a `view-source` response that already contains the page identity, a unique title, a self-canonical, OpenGraph tags, JSON-LD, and a semantic `<main>` before the client bundle executes.

Keep the old `.html` tech URLs only as short-lived 301 sources. One clean canonical route per topic is easier to index, easier to link, and easier to measure.
