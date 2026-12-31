import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AuthorCard } from "../components/AuthorCard";
import { INSIGHTS_LIST, type InsightArticleRecord } from "../data/insightsIndex.generated";

interface InsightsPageProps {
  slug: string | null;
  onNavigate: (path: string) => void;
}

function renderMarkdownBlocks(markdown: string, onNavigate: (path: string) => void) {
  const lines = markdown.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();
    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      elements.push(
        <pre key={`pre-${i}`} className="overflow-x-auto rounded-xl border border-line bg-subtle p-4 font-mono text-[13px] leading-[21px] text-ink">
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="pt-2 text-[19px] font-semibold tracking-tight text-ink">
          {line.slice(4)}
        </h3>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={`h2-${i}`} className="pt-4 text-[23px] font-semibold tracking-tight text-ink">
          {line.slice(3)}
        </h2>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("- ") || /^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith("- ") || /^\d+\.\s/.test(lines[i].trim()))) {
        items.push(lines[i].trim().replace(/^(-\s+|\d+\.\s+)/, ""));
        i += 1;
      }
      elements.push(
        <ul key={`ul-${i}`} className="space-y-2 pl-5 text-[15px] leading-[25px] text-muted list-disc">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineLinks(item, onNavigate)}</li>
          ))}
        </ul>
      );
      continue;
    }

    elements.push(
      <p key={`p-${i}`} className="text-[16px] leading-[27px] text-muted">
        {renderInlineLinks(line, onNavigate)}
      </p>
    );
    i += 1;
  }

  return elements;
}

function renderInlineLinks(text: string, onNavigate: (path: string) => void) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const href = linkMatch[2];
      const isExternal = href.startsWith("http");
      const isInternalPath = href.startsWith("/") && !href.startsWith("//");
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          onClick={
            isInternalPath
              ? (e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate(href);
                }
              : undefined
          }
          className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={idx} className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[13.5px] text-ink">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export function InsightsPage({ slug, onNavigate }: InsightsPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const article: InsightArticleRecord | undefined = slug
    ? INSIGHTS_LIST.find((a) => a.slug === slug)
    : undefined;

  if (slug && article) {
    return (
      <main className="mx-auto max-w-[1000px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
          <a
            href="/insights"
            onClick={(e) => go(e, "/insights")}
            className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All engineering notes</span>
          </a>
          <span className="font-mono text-[13px] text-faint">
            {article.datePublished} · {article.readingMinutes} min read
          </span>
        </div>

        <article className="space-y-8">
          <header className="space-y-4 border-b border-line pb-7">
            <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
              By Prince Jain · {article.primaryKeyword}
            </p>
            <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[44px]">
              {article.title}
            </h1>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[12px] uppercase tracking-wider text-faint">TL;DR Answer</p>
              <p className="mt-2 text-[16px] leading-[26px] text-ink">{article.tldr}</p>
            </div>
          </header>

          {article.table && (
            <section aria-label={article.table.caption}>
              <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
                <table className="w-full border-collapse text-left text-[14px]">
                  <caption className="px-4 py-2.5 text-left font-mono text-[12px] text-faint border-b border-line">
                    {article.table.caption}
                  </caption>
                  <thead>
                    <tr className="border-b border-line text-[12px] uppercase tracking-wider text-faint">
                      {article.table.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-line/70 last:border-b-0">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={cIdx === 0 ? "px-4 py-3 font-semibold text-ink" : "px-4 py-3 text-muted"}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <div className="space-y-4">
            {renderMarkdownBlocks(article.bodyMarkdown, onNavigate)}
          </div>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-[19px] font-semibold text-ink">Related Solution &amp; Case Study</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={article.targetSolution}
                onClick={(e) => go(e, article.targetSolution)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[13.5px] font-medium text-accent-ink"
              >
                <span>Inspect Solution Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={article.targetWork}
                onClick={(e) => go(e, article.targetWork)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-1.5 text-[13.5px] font-medium text-ink"
              >
                <span>Production Evidence</span>
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, "/contact")}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-1.5 text-[13.5px] font-medium text-ink"
              >
                <span>Scope a Project</span>
              </a>
            </div>
          </section>

          <section aria-labelledby="article-faqs">
            <h2 id="article-faqs" className="mb-3 text-[20px] font-semibold text-ink">
              Questions &amp; Answers
            </h2>
            <div className="space-y-3">
              {article.faqs.map((faq) => (
                <details key={faq.question} open className="rounded-2xl border border-line bg-surface p-5">
                  <summary className="cursor-pointer text-[16px] font-semibold text-ink">{faq.question}</summary>
                  <p className="mt-2 text-[15px] leading-[24px] text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="border-t border-line pt-6">
            <h2 className="text-[15px] font-semibold uppercase tracking-wider text-faint">Primary Sources</h2>
            <ul className="mt-2 space-y-1.5 text-[14px]">
              {article.citations.map((c) => (
                <li key={c.url}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink underline decoration-line underline-offset-4">
                    <span>{c.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <AuthorCard onNavigate={onNavigate} />
        </article>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-8 md:px-6 md:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <a
          href="/"
          onClick={(e) => go(e, "/")}
          className="inline-flex min-h-[38px] items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </a>
        <span className="font-mono text-[13px] text-faint">{INSIGHTS_LIST.length} Technical Articles</span>
      </div>

      <header className="space-y-3 border-b border-line pb-8">
        <p className="font-mono text-[12px] uppercase tracking-wider text-faint">
          Prince Jain · Engineering Notes &amp; Benchmarks
        </p>
        <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink md:text-[48px]">
          Engineering Insights &amp; Production Benchmarks
        </h1>
        <p className="prose-measure text-[16px] leading-[26px] text-muted">
          Primary-source breakdowns of MCP tool audits, self-hosted AI gateway failover, QR turnstile gate locking, ERPNext inventory sync, and Kafka telemetry pipelines.
        </p>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {INSIGHTS_LIST.map((item) => (
          <a
            key={item.slug}
            href={`/insights/${item.slug}`}
            onClick={(e) => go(e, `/insights/${item.slug}`)}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors duration-150 hover:border-control hover:bg-subtle"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[12px] text-faint">
                <span>{item.datePublished} · {item.pillar}</span>
                <span>{item.readingMinutes} min</span>
              </div>
              <h2 className="mt-2.5 text-[20px] font-semibold tracking-tight text-ink">{item.title}</h2>
              <p className="mt-2 text-[14px] leading-[22px] text-muted">{item.description}</p>
            </div>
            <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-ink">
              <span>Read benchmark note</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
          </a>
        ))}
      </section>
    </main>
  );
}
