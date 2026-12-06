import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X, ZoomIn } from "lucide-react";
import {
  EXTRA_YOUTUBE_LINKS,
  PRESENTATION_VIDEOS,
  PRESS_FEATURES,
  SITE_META,
  VIDEO_DEMOS,
  type PresentationItem,
  type PressItem,
} from "../data/siteData";
import { BrandMark } from "./BrandMark";
import { Reveal, SpotlightCard } from "./MotionPrimitives";
import { YouTubeFacade } from "./YouTubeFacade";

export function TalksAndDemosSection() {
  const [activeTab, setActiveTab] = useState<"presentations" | "demos">("presentations");
  const [activeVideo, setActiveVideo] = useState<PresentationItem | null>(null);
  const [activePress, setActivePress] = useState<PressItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeVideo && !activePress) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideo(null);
        setActivePress(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo, activePress]);

  const closeModals = () => {
    setActiveVideo(null);
    setActivePress(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section
      id="talks"
      aria-labelledby="talks-heading"
      className="border-b border-line py-14 md:py-[72px]"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-accent">
              Keynotes, press features &amp; live engineering walkthroughs
            </p>
            <h2
              id="talks-heading"
              className="mt-1.5 text-[28px] font-semibold leading-[32px] tracking-[-0.03em] text-ink md:text-[36px] md:leading-[40px]"
            >
              Presentations, talks &amp; video demos
            </h2>
          </div>

          <a
            href={SITE_META.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="numeral inline-flex min-h-[38px] items-center gap-2 rounded-md border border-control/70 bg-surface px-3.5 py-1.5 font-mono text-[13px] text-ink transition-colors duration-150 hover:border-accent hover:bg-row-hover"
          >
            <BrandMark id="youtube" size={18} branded />
            <span>@princejain756 · {SITE_META.youtubeSummary}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Talks and engineering demos filter"
          className="mt-6 flex items-center gap-6 border-b border-line"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "presentations"}
            onClick={() => setActiveTab("presentations")}
            className={`relative min-h-[44px] pb-2.5 pt-1 text-[14px] font-medium transition-colors duration-150 ${
              activeTab === "presentations" ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            <span>Keynotes, Presentations &amp; Press</span>
            {activeTab === "presentations" && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent" />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "demos"}
            onClick={() => setActiveTab("demos")}
            className={`relative min-h-[44px] pb-2.5 pt-1 text-[14px] font-medium transition-colors duration-150 ${
              activeTab === "demos" ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <BrandMark id="youtube" size={15} branded />
              <span>Engineering Demos (YouTube)</span>
            </span>
            {activeTab === "demos" && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent" />
            )}
          </button>
        </div>
      </Reveal>

      {activeTab === "presentations" ? (
        <div className="mt-7 space-y-10">
          {PRESENTATION_VIDEOS.length > 0 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <SpotlightCard className="flex h-full flex-col justify-between rounded-[10px] border border-line bg-surface p-4 sm:p-5">
                  <div>
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setActiveVideo(PRESENTATION_VIDEOS[0]);
                      }}
                      className="group relative aspect-video w-full overflow-hidden rounded-[6px] border border-line bg-media text-left"
                      aria-label={`Play presentation video: ${PRESENTATION_VIDEOS[0].title}`}
                    >
                      <img
                        src={PRESENTATION_VIDEOS[0].poster}
                        alt={`${PRESENTATION_VIDEOS[0].title} presentation preview`}
                        width={960}
                        height={540}
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2 text-[13px]">
                      <span className="font-medium text-accent">{PRESENTATION_VIDEOS[0].event}</span>
                      <span className="numeral font-mono text-faint">
                        {PRESENTATION_VIDEOS[0].duration} excerpt
                      </span>
                    </div>
                    <h3 className="mt-1 text-[20px] font-semibold leading-[26px] text-ink">
                      {PRESENTATION_VIDEOS[0].title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-muted">
                      {PRESENTATION_VIDEOS[0].summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setActiveVideo(PRESENTATION_VIDEOS[0]);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-accent px-4 py-2 text-[14px] font-medium text-accent-ink transition-opacity hover:opacity-90"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Play keynote video ({PRESENTATION_VIDEOS[0].duration})</span>
                    </button>
                  </div>
                </SpotlightCard>
              </Reveal>

              <div className="flex flex-col gap-3.5 lg:col-span-5">
                {PRESENTATION_VIDEOS.slice(1).map((item, idx) => (
                  <Reveal key={item.id} delayMs={(idx + 1) * 60}>
                    <SpotlightCard className="flex items-start gap-3.5 rounded-[10px] border border-line bg-surface p-3.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          lastTriggerRef.current = e.currentTarget;
                          setActiveVideo(item);
                        }}
                        className="group relative aspect-video w-28 shrink-0 overflow-hidden rounded-[6px] border border-line bg-media sm:w-32"
                        aria-label={`Play presentation video: ${item.title}`}
                      >
                        <img
                          src={item.poster}
                          alt={`${item.title} preview`}
                          width={320}
                          height={180}
                          decoding="async"
                          className={`h-full w-full object-cover ${
                            item.posterPosition ?? "object-[50%_20%]"
                          } transition-transform duration-300 group-hover:scale-[1.03]`}
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="truncate font-medium text-accent">{item.event}</span>
                          <span className="numeral shrink-0 font-mono text-faint">
                            {item.duration}
                          </span>
                        </div>
                        <h3 className="mt-0.5 text-[15px] font-semibold leading-[20px] text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[19px] text-muted">
                          {item.summary}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            lastTriggerRef.current = e.currentTarget;
                            setActiveVideo(item);
                          }}
                          className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent underline underline-offset-4"
                        >
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Watch excerpt</span>
                        </button>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-[16px] font-semibold text-ink">Newspaper &amp; Media Features</h3>
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PRESS_FEATURES.map((press, idx) => (
                <Reveal key={press.id} delayMs={idx * 60} className="h-full">
                  <SpotlightCard className="flex h-full flex-col justify-between rounded-[10px] border border-line bg-surface p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="inline-flex items-center gap-2 font-mono font-medium text-accent">
                          {press.brandId && <BrandMark id={press.brandId} size={18} framed />}
                          <span>{press.source}</span>
                        </span>
                        <span className="text-faint">{press.date}</span>
                      </div>
                      <h4 className="mt-2 text-[15px] font-semibold leading-[21px] text-ink">
                        {press.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-[20px] text-muted">
                        {press.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-3 border-t border-line pt-3">
                      {press.articleUrl ? (
                        <a
                          href={press.articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-medium text-accent underline underline-offset-4"
                        >
                          <span>Read feature article</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            lastTriggerRef.current = e.currentTarget;
                            setActivePress(press);
                          }}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent underline underline-offset-4"
                        >
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inspect newspaper clipping</span>
                        </button>
                      )}
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-7">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {VIDEO_DEMOS.map((demo) => (
              <YouTubeFacade key={demo.id} demo={demo} />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-3">
            {EXTRA_YOUTUBE_LINKS.map((vid) => (
              <a
                key={vid.url}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-2.5 rounded-[8px] border border-line bg-surface px-3.5 py-3 text-[13px] transition-colors duration-150 hover:bg-row-hover"
              >
                <div className="flex items-start gap-2.5">
                  <BrandMark id="youtube" size={16} branded className="mt-0.5" />
                  <div>
                    <p className="font-medium text-ink">{vid.title}</p>
                    <p className="mt-0.5 text-[12px] text-muted">{vid.detail}</p>
                  </div>
                </div>
                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[10px] border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="text-[12px] font-medium text-accent">{activeVideo.event}</p>
                <h3 className="text-[16px] font-semibold text-ink">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink hover:bg-row-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-black">
              <video
                src={activeVideo.videoSrc}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[70dvh] w-full object-contain"
              />
            </div>
            <p className="px-4 py-3 text-[14px] text-muted">{activeVideo.summary}</p>
          </div>
        </div>
      )}

      {activePress && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePress.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-hidden rounded-[10px] border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="text-[12px] font-medium text-accent">
                  {activePress.source} · {activePress.date}
                </p>
                <h3 className="text-[16px] font-semibold text-ink">{activePress.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close press clipping"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink hover:bg-row-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75dvh] overflow-auto bg-black/5 p-4">
              <img
                src={activePress.image}
                alt={activePress.title}
                className="mx-auto max-h-[68dvh] w-auto rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
