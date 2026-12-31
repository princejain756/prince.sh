import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone } from "lucide-react";
import { SITE_META } from "../data/siteData";
import { BrandMark } from "./BrandMark";

export const INQUIRY_TRACKS = [
  {
    id: "web-d2c",
    label: "Website & D2C Development",
    hint: "Next.js 16, React 19, Shopify, Razorpay UPI, booking portals",
  },
  {
    id: "mobile-apps",
    label: "Mobile App Development (iOS & Android)",
    hint: "SwiftUI iOS/macOS, React Native, IAP, App Store & Play Store shipping",
  },
  {
    id: "growth-marketing",
    label: "Marketing, Google/Meta Ads & SEO/GEO",
    hint: "Google Search & Shopping ads, server-side Meta CAPI, technical SEO, GEO/AEO",
  },
  {
    id: "brand-creative",
    label: "Brand, Social Media & Creative Production",
    hint: "4K launch films, paid-social ad creatives, Instagram/YouTube/LinkedIn growth",
  },
  {
    id: "full-service",
    label: "Full-Service Web + App + Marketing Contract",
    hint: "Unified end-to-end engineering, ads, SEO/GEO, creative, and analytics team",
  },
  {
    id: "ai-systems",
    label: "AI Systems, MCP & RAG",
    hint: "MCP reliability audits, self-hosted AI gateways, Qdrant/Meilisearch RAG, voice copilots",
  },
  {
    id: "venue-erp",
    label: "Venue Ticketing, POS & ERPNext",
    hint: "QR turnstile entry, touch kiosks, ESC/POS printing, ERPNext v16, multi-warehouse sync",
  },
  {
    id: "fractional",
    label: "Fractional / Contract Engineering",
    hint: "Senior full-stack or AI systems IC execution across TypeScript, Python, Rust, SQL",
  },
] as const;

export type InquiryTrackId = (typeof INQUIRY_TRACKS)[number]["id"];

const TIMELINES = [
  "Immediate (this week)",
  "2 to 4 weeks",
  "1 to 3 months",
  "Ongoing retainer",
] as const;

const CONTRACT_MODELS = [
  "Fixed-Scope Sprint",
  "Full Product Build",
  "Monthly Growth & Engineering Retainer",
  "Custom / Enterprise RFP",
] as const;

interface InquiryBuilderProps {
  defaultTrack?: InquiryTrackId;
  heading?: string;
  subheading?: string;
}

export function InquiryBuilder({
  defaultTrack = "web-d2c",
  heading = "Scope a project or engineering sprint",
  subheading = "Select a track and timeline to generate a pre-filled email brief or copy it to your clipboard. Direct calls and WhatsApp go straight to Prince Jain in Bengaluru.",
}: InquiryBuilderProps) {
  const [selectedTrackId, setSelectedTrackId] = useState<InquiryTrackId>(defaultTrack);
  const [contractModel, setContractModel] = useState<string>(CONTRACT_MODELS[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [scopeNote, setScopeNote] = useState<string>("");
  const [copiedBrief, setCopiedBrief] = useState(false);

  const selectedTrack =
    INQUIRY_TRACKS.find((t) => t.id === selectedTrackId) ?? INQUIRY_TRACKS[0];

  const subject = `[prince.sh] ${selectedTrack.label} - ${contractModel} (${timeline})`;
  const bodyLines = [
    `Hi Prince,`,
    ``,
    `Track: ${selectedTrack.label}`,
    `Contract Model: ${contractModel}`,
    `Timeline: ${timeline}`,
    `Scope / Goal:`,
    scopeNote.trim() || "(Add your site URL, stack, or target outcome here.)",
    ``,
    `Sent via prince.sh inquiry builder`,
  ];
  const formattedBrief = `Subject: ${subject}\n\n${bodyLines.join("\n")}`;
  const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  const whatsappHref = `https://wa.me/918005634678?text=${encodeURIComponent(
    `Hi Prince, reaching out regarding ${selectedTrack.label} (${contractModel}, ${timeline}).${
      scopeNote.trim() ? ` Scope: ${scopeNote.trim()}` : ""
    }`
  )}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
            Direct Scoping Builder · IST (UTC+5:30) · Remote Worldwide
          </p>
          <h3 className="mt-1.5 text-[22px] font-semibold tracking-tight text-ink md:text-[26px]">
            {heading}
          </h3>
          <p className="prose-measure mt-1.5 text-[14.5px] leading-[22px] text-muted">
            {subheading}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          <a
            href={`tel:${SITE_META.phone.replace(/\s+/g, "")}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-1.5 font-mono text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <Phone className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span>{SITE_META.phone}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-1.5 font-medium text-ink transition-colors hover:border-control hover:bg-subtle"
          >
            <MessageSquare className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span>WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-wider text-faint">
              1. Select service or engineering track
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Service track">
              {INQUIRY_TRACKS.map((track) => {
                const active = track.id === selectedTrackId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedTrackId(track.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                      active
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line bg-canvas text-ink hover:border-control hover:bg-subtle"
                    }`}
                  >
                    <span className="block text-[13.5px] font-semibold leading-[18px]">
                      {track.label}
                    </span>
                    <span
                      className={`mt-1 block text-[12px] leading-[17px] ${
                        active ? "text-accent-ink/80" : "text-muted"
                      }`}
                    >
                      {track.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-wider text-faint">
              2. Contract model
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Contract model">
              {CONTRACT_MODELS.map((model) => {
                const active = model === contractModel;
                return (
                  <button
                    key={model}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setContractModel(model)}
                    className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                      active
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line bg-canvas text-muted hover:border-control hover:text-ink"
                    }`}
                  >
                    {model}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-wider text-faint">
              3. Target timeline
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Target timeline">
              {TIMELINES.map((option) => {
                const active = option === timeline;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTimeline(option)}
                    className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                      active
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line bg-canvas text-muted hover:border-control hover:text-ink"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="inquiry-scope-note"
              className="block font-mono text-[12px] font-medium uppercase tracking-wider text-faint"
            >
              4. Brief scope, website URL, or bottleneck
            </label>
            <textarea
              id="inquiry-scope-note"
              rows={3}
              value={scopeNote}
              onChange={(e) => setScopeNote(e.target.value)}
              placeholder="Example: Rebuild our D2C storefront in Next.js 16, set up Meta CAPI + Google Shopping ads, or audit our MCP server."
              className="mt-2 w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[14px] leading-[22px] text-ink placeholder:text-faint focus:border-control focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-line bg-canvas p-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
              <span className="font-mono text-[12px] font-medium text-faint">
                GENERATED PROJECT BRIEF
              </span>
              <span className="font-mono text-[11.5px] text-muted">{SITE_META.email}</span>
            </div>
            <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-[12.5px] leading-[20px] text-muted">
              {formattedBrief}
            </pre>
          </div>

          <div className="mt-5 space-y-3 border-t border-line pt-4">
            <div className="flex flex-wrap gap-2.5">
              <a
                href={mailtoHref}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-2 text-[14px] font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open in Email</span>
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-[13.5px] font-medium text-ink transition-colors duration-150 hover:border-control hover:bg-subtle"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                    <span>Copied brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                    <span>Copy brief</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px] text-muted">
              <a
                href={SITE_META.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-line underline-offset-4 hover:text-ink"
              >
                <BrandMark id="upwork" size={14} />
                <span>Upwork Profile</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-line underline-offset-4 hover:text-ink"
              >
                <BrandMark id="linkedin" size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
