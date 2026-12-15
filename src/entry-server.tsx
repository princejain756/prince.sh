import { renderToString } from "react-dom/server";
import { App } from "./App";
import { ABOUT_PAGE_DATA, ENTITY_IDENTITY, EVIDENCE_ROWS, SOLUTIONS_DATA } from "./data/seoPages";
import { INSIGHTS_LIST } from "./data/insightsIndex.generated";

export function renderRoute(pathname: string): string {
  return renderToString(<App initialPathname={pathname} />);
}

export function getSeoManifest() {
  return {
    entity: ENTITY_IDENTITY,
    about: ABOUT_PAGE_DATA,
    evidence: EVIDENCE_ROWS,
    solutions: SOLUTIONS_DATA,
    insights: INSIGHTS_LIST,
    workCases: [
      {
        slug: "venue-os",
        route: "/work/venue-os",
        title: "Adelev8 Venue OS | Prince Jain",
        description:
          "Production ticketing, self-service kiosk, counter POS, Razorpay UPI reconciliation, and sub-180 ms QR turnstile anti-passback system in Bengaluru.",
      },
      {
        slug: "reachline",
        route: "/work/reachline",
        title: "REACHLINE Telemetry | Prince Jain",
        description:
          "Top 10 Showcase at Configure 2026 (condense-io/reachline, Bosch x Zeliot): 214,976 Kafka messages processed at 11 ms p50 and 18 ms p95 with zero restart duplicates.",
      },
      {
        slug: "open-source",
        route: "/work/open-source",
        title: "Open Source & CLIs | Prince Jain",
        description:
          "49 merged upstream pull requests across 23 repos (LiteLLM, Arize Phoenix, OpenAPITools, DataFusion, Arrow, LanceDB, reqwest) plus 17 published npm CLIs.",
      },
    ],
  };
}
