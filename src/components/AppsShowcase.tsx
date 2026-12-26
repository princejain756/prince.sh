import { ArrowUpRight } from "lucide-react";
import { APP_STORE_APPS, PORTFOLIO_METRICS, SITE_META } from "../data/siteData";
import { BrandMark } from "./BrandMark";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export function AppsShowcase() {
  return (
    <section
      id="apps"
      aria-labelledby="apps-heading"
      className="border-b border-line py-14 md:py-[72px]"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">
              Native iOS &amp; macOS releases on the Apple App Store
            </p>
            <h2
              id="apps-heading"
              className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
            >
              Shipped Apple App Store apps
            </h2>
          </div>

          <a
            href={SITE_META.appStoreDevUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-control/70 bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-accent hover:bg-row-hover"
          >
            <BrandMark id="apple" size={16} />
            <span>
              Developer page ({PORTFOLIO_METRICS.appStorePublicCount} public apps ·{" "}
              {PORTFOLIO_METRICS.appStoreFeaturedCount} featured below)
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {APP_STORE_APPS.map((app, idx) => (
          <Reveal key={app.name} delayMs={(idx % 3) * 50} className="h-full">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <SpotlightCard className="group flex h-full items-start gap-4 rounded-[10px] border border-line bg-surface p-4 hover:border-control">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[14px] border border-line/70 bg-white p-[3px] shadow-xs">
                  <img
                    src={app.icon}
                    alt={`${app.name} app icon`}
                    width={64}
                    height={64}
                    decoding="async"
                    className="h-full w-full rounded-[11px] object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-semibold leading-[20px] text-ink group-hover:text-accent">
                      {app.name}
                    </h3>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="numeral mt-1 font-mono text-[12px] text-faint">
                    {app.platform} · {app.version}
                  </p>

                  <p className="mt-1.5 text-[13px] leading-[19px] text-muted">
                    {app.summary}
                  </p>

                  <p className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-accent">
                    <BrandMark id="apple" size={12} />
                    <span>Download on the App Store</span>
                  </p>
                </div>
              </SpotlightCard>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
