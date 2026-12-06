import { ArrowUpRight } from "lucide-react";
import { PLATFORM_LINKS } from "../data/siteData";
import { BrandMark } from "./BrandMark";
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
            className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
          >
            Every profile, storefront &amp; publication
          </h2>
          <p className="prose-measure mt-2 text-[15px] leading-[24px] text-muted">
            Direct verified links across engineering repositories, contractor portals, social channels, app stores, and technical writing.
          </p>
        </div>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORM_LINKS.map((item, idx) => (
          <Reveal key={item.id} delayMs={(idx % 4) * 40} className="h-full">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <SpotlightCard className="group flex h-full flex-col justify-between rounded-[10px] border border-line bg-surface p-4 hover:border-control">
                <div>
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      {item.brandId === "adelev8" ? (
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <BrandMark id={item.brandId} size={26} framed />
                          <div>
                            <span className="block text-[14px] font-semibold leading-[19px] text-ink group-hover:text-accent">
                              {item.name}
                            </span>
                            <span className="block break-all font-mono text-[12px] text-faint">
                              {item.handle}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <BrandMark id={item.brandId} size={28} framed />
                          <div className="min-w-0 flex-1">
                            <span className="block text-[14px] font-semibold leading-[19px] text-ink group-hover:text-accent">
                              {item.name}
                            </span>
                            <span className="block truncate font-mono text-[12px] text-faint">
                              {item.handle}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="numeral mt-2.5 text-[13px] leading-[19px] text-muted">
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
