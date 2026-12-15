import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ShoppingCart } from "lucide-react";

interface FormattedMarkdownProps {
  content: string;
  className?: string;
}

export function FormattedMarkdown({ content, className = "" }: FormattedMarkdownProps) {
  return (
    <div className={`text-foreground leading-relaxed text-sm ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="mb-3.5 leading-relaxed text-sm last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="mb-3.5 space-y-1.5 pl-5 list-disc text-sm">{children}</ul>,
          ol: ({ children }) => <ol className="mb-4 space-y-2 pl-5 list-decimal text-sm font-medium">{children}</ol>,
          li: ({ children }) => <li className="leading-relaxed text-sm font-normal text-foreground/90">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          a: ({ href, children }) => {
            const isAffiliate =
              href?.startsWith("/go/") ||
              // Direct Amazon Associates links (tag in URL) render as the
              // same Check Price buttons — tag must stay visible in the
              // page HTML, never hidden behind a redirect.
              /^https:\/\/(www\.)?amazon\.[a-z.]+\//.test(href ?? "");
            const isInternal =
              !isAffiliate && (href?.startsWith("/") || href?.startsWith("#"));
            if (isAffiliate) {
              // Affiliate "Check Price" links render as prominent buttons
              // on every review page (brand accent, full-width on mobile).
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="my-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-bold text-primary-foreground no-underline shadow-md shadow-primary/25 transition hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99] sm:w-auto sm:min-w-64"
                >
                  <ShoppingCart className="size-5 shrink-0" aria-hidden />
                  {children}
                </a>
              );
            }
            return (
              <a
                href={href}
                target={isInternal ? undefined : "_blank"}
                rel={isInternal ? undefined : "noopener noreferrer"}
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
              >
                {children}
              </a>
            );
          },
          h1: ({ children }) => <h1 className="mt-5 mb-2.5 font-display text-lg font-bold tracking-tight text-foreground border-b pb-1">{children}</h1>,
          h2: ({ children }) => <h2 className="mt-4 mb-2 font-display text-base font-bold tracking-tight text-foreground flex items-center gap-1.5">{children}</h2>,
          h3: ({ children }) => <h3 className="mt-3.5 mb-1.5 font-display text-sm font-semibold text-foreground">{children}</h3>,
          blockquote: ({ children }) => (
            <blockquote className="my-3.5 border-l-4 border-primary/70 bg-primary/5 py-2.5 pl-4 pr-3 rounded-r-xl italic text-muted-foreground text-xs sm:text-sm">
              {children}
            </blockquote>
          ),
          code: ({ children, className }) => {
            const isInline = !className && typeof children === "string" && !children.includes("\n");
            if (isInline) {
              return (
                <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold text-primary">
                  {children}
                </code>
              );
            }
            return (
              <pre className="my-3.5 overflow-x-auto rounded-xl border border-border/80 bg-muted/60 p-3.5 font-mono text-xs text-foreground">
                <code>{children}</code>
              </pre>
            );
          },
          hr: () => <hr className="my-4 border-border/60" />,
          table: ({ children }) => (
            <div className="my-4 w-full overflow-hidden rounded-xl border border-border bg-card shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">{children}</table>
              </div>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-muted/90 text-foreground font-semibold border-b border-border text-xs uppercase tracking-wider">
              {children}
            </thead>
          ),
          tbody: ({ children }) => <tbody className="divide-y divide-border/60 bg-card">{children}</tbody>,
          tr: ({ children }) => <tr className="hover:bg-muted/40 transition-colors even:bg-muted/15">{children}</tr>,
          th: ({ children }) => <th className="px-4 py-3 font-bold text-foreground whitespace-nowrap">{children}</th>,
          td: ({ children }) => <td className="px-4 py-3 text-foreground/90 align-top leading-normal">{children}</td>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

