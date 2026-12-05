import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { VENUE_TABS } from "../data/siteData";

export function VenueEvidenceSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  // Warm inactive captures after initial render without delaying first paint
  useEffect(() => {
    const timers: number[] = [];
    VENUE_TABS.forEach((tab, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        const img = new Image();
        img.src = tab.image;
      }, 250 * idx);
      timers.push(t);
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === "ArrowRight") {
      next = (idx + 1) % VENUE_TABS.length;
    } else if (e.key === "ArrowLeft") {
      next = (idx - 1 + VENUE_TABS.length) % VENUE_TABS.length;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = VENUE_TABS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="space-y-3" data-testid="venue-evidence-switcher">
      <div
        role="tablist"
        aria-label="Adelev8 Venue OS runtime views"
        className="flex items-center gap-6 border-b border-line"
      >
        {VENUE_TABS.map((tab, idx) => {
          const selected = idx === activeIndex;
          const tabId = `${baseId}-tab-${tab.id}`;
          const panelId = `${baseId}-panel-${tab.id}`;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative min-h-[44px] pb-2.5 pt-1 text-[14px] font-medium transition-colors duration-150 ${
                selected ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {VENUE_TABS.map((tab, idx) => {
        const selected = idx === activeIndex;
        const tabId = `${baseId}-tab-${tab.id}`;
        const panelId = `${baseId}-panel-${tab.id}`;
        const hasError = !!imgErrorMap[tab.id];

        return (
          <div
            key={tab.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            hidden={!selected}
            className={selected ? "block" : "hidden"}
          >
            <div className="overflow-hidden rounded-[8px] border border-line bg-media">
              <div className="aspect-video w-full bg-media">
                {!hasError ? (
                  <img
                    src={tab.image}
                    alt={tab.alt}
                    width={1440}
                    height={810}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={() =>
                      setImgErrorMap((prev) => ({ ...prev, [tab.id]: true }))
                    }
                    className="h-full w-full object-cover object-top transition-opacity duration-150 dark:brightness-95"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center px-6 text-center text-[14px] text-muted">
                    Capture unavailable offline. Inspect the live system directly in the sandbox.
                  </div>
                )}
              </div>
            </div>

            {/* Reserved min-height keeps layout stability across all three captions */}
            <div className="mt-3 min-h-[72px]">
              <p className="text-[14px] leading-[1.5] text-muted">
                {tab.caption}{" "}
                <span className="numeral font-mono text-[13px] font-medium text-ink">
                  ({tab.proof})
                </span>
              </p>
              <p className="mt-1 text-[13px] text-faint">
                {tab.provenance}
              </p>
            </div>
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-4 pt-1 text-[14px]">
        <a
          href="https://panel.adelev8.com/ops/sandbox"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1 font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-150 hover:decoration-accent"
        >
          <span>Open live sandbox</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href="https://biggbounce.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1 text-muted underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-ink"
        >
          <span>Bigg Bounce booking site</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
