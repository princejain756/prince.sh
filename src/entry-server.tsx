import { renderToString } from "react-dom/server";
import { App } from "./App";
import { INSIGHTS_LIST } from "./data/insightsIndex.generated";
import {
  ABOUT_PAGE_DATA,
  CONTACT_PAGE_DATA,
  ENTITY_IDENTITY,
  EVIDENCE_ROWS,
  HOME_FAQS,
  OFFICIAL_PHOTOS,
  PHOTOS_PAGE_DATA,
  SOLUTIONS_DATA,
} from "./data/seoPages";
import { PORTFOLIO_METRICS } from "./data/siteData";
import { WORK_CASE_STUDIES, buildRouteGraph, resolveRouteMeta } from "./seo/routeSchema";

export { buildRouteGraph, resolveRouteMeta };

export function renderRoute(pathname: string): string {
  return renderToString(<App initialPathname={pathname} />);
}

export function getSeoManifest() {
  return {
    entity: ENTITY_IDENTITY,
    about: ABOUT_PAGE_DATA,
    photos: PHOTOS_PAGE_DATA,
    officialPhotos: OFFICIAL_PHOTOS,
    contact: CONTACT_PAGE_DATA,
    homeFaqs: HOME_FAQS,
    metrics: PORTFOLIO_METRICS,
    evidence: EVIDENCE_ROWS,
    solutions: SOLUTIONS_DATA,
    insights: INSIGHTS_LIST,
    workCases: WORK_CASE_STUDIES.map((wc) => ({
      slug: wc.slug,
      route: wc.route,
      title: wc.title,
      description: wc.description,
    })),
  };
}
