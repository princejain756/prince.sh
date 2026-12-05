import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { type VideoDemo } from "../data/siteData";

interface YouTubeFacadeProps {
  demo: VideoDemo;
}

export function YouTubeFacade({ demo }: YouTubeFacadeProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="flex flex-col justify-between rounded-[8px] border border-line bg-surface p-4">
      <div>
        <div className="relative aspect-video w-full overflow-hidden rounded-[6px] border border-line bg-media">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${demo.id}?autoplay=1&rel=0`}
              title={demo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play walkthrough video: ${demo.title}`}
              className="group relative block h-full w-full text-left"
            >
              <img
                src={demo.poster}
                alt={`Video frame for ${demo.title}`}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent transition-opacity duration-150 group-hover:opacity-90"
              />
              <span className="absolute bottom-3 left-3 inline-flex min-h-[38px] items-center gap-2 rounded-md bg-canvas/95 px-3 py-1.5 text-[13px] font-medium text-ink shadow-sm transition-transform duration-150 group-hover:translate-y-[-1px]">
                <Play className="h-3.5 w-3.5 fill-current text-accent" aria-hidden="true" />
                <span>Play demo</span>
              </span>
            </button>
          )}
        </div>

        <div className="mt-3.5">
          <p className="font-mono text-[12px] text-faint">{demo.subtitle}</p>
          <h3 className="mt-1 text-[16px] font-medium leading-[1.35] text-ink">
            {demo.title}
          </h3>
          <p className="mt-1.5 text-[14px] leading-[1.5] text-muted">
            {demo.summary}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-3 text-[13px]">
        <a
          href={demo.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1 text-muted underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-ink"
        >
          <span>YouTube</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {demo.liveUrl && demo.liveLabel && (
          <a
            href={demo.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1 font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-150 hover:decoration-accent"
          >
            <span>{demo.liveLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
