import { ArrowUpRight } from "lucide-react";
import { PLATFORM_LINKS } from "../data/siteData";
import { Reveal, SpotlightCard } from "./MotionPrimitives";

export function PlatformsDirectory() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="border-b border-line py-14 md:py-[72px]"
    >
      <Reveal>
        <div>
          <p className="text-[13px] font-medium text-accent">
            Verified live platforms &amp; profiles
          </p>
          <h2
            id="profiles-heading"
            className="mt-1.5 text-[22px] font-semibold leading-[28px] tracking-[-0.02em] text-ink md:text-[28px] md:leading-[34px]"
          >
            Every profile, storefront &amp; publication
          </h2>
          <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
            Direct verified links across engineering repositories, contractor verification portals, social channels, app stores, and technical writing.
          </p>
        </div>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORM_LINKS.map((item, idx) => (
          <Reveal key={item.id} delayMs={(idx % 4) * 40}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <SpotlightCard className="group flex h-full flex-col justify-between rounded-[8px] border border-line bg-surface p-4 hover:border-control">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-ink group-hover:text-accent">
                      {item.name}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 font-mono text-[12px] text-accent">{item.handle}</p>
                  <p className="numeral mt-2 text-[13px] leading-[19px] text-muted">
                    {item.stat}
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
