import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/admin/search-console")({
  head: () => ({
    meta: [
      { title: "Search Console — FurTools Admin" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: SearchConsoleAdmin,
});

const SITEMAP_URL = "https://www.furtools.com/sitemap-index.xml";

function SearchConsoleAdmin() {
  const [copied, setCopied] = useState(false);

  async function copySitemap() {
    try {
      await navigator.clipboard.writeText(SITEMAP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the URL is shown in full below */
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Search Console"
        description="Google Search Console data lives at Google — this page links out to it and keeps the sitemap details ready. This admin cannot read indexed-page counts."
      />

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Open Google Search Console</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Coverage, indexed pages, search queries and crawl errors are only visible inside Google&apos;s dashboard.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://search.google.com/search-console"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Open Search Console ↗
          </a>
          <a
            href="https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Afurtools.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Performance report (furtools.com) ↗
          </a>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Sitemap to submit</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          If this URL is not listed under Sitemaps in Search Console, submit it there. It is also listed in
          robots.txt.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <code className="rounded-md bg-muted px-3 py-2 text-sm">{SITEMAP_URL}</code>
          <button
            type="button"
            onClick={copySitemap}
            className="inline-flex items-center rounded-full border border-border px-3 py-2 text-sm font-medium hover:bg-accent"
          >
            {copied ? "Copied ✓" : "Copy URL"}
          </button>
          <a
            href="/sitemap-index.xml"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-primary hover:underline"
          >
            View sitemap ↗
          </a>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Last Search Console review — 9 Nov 2026</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          <li>
            The 404 drilldown (52 URLs) was stale noise — old hashed JS chunks, the literal{" "}
            <code>/breeds/$slug</code> path, and locale roots (<code>/en</code>, <code>/de</code>, <code>/ar</code>).
            No live broken pages were found.
          </li>
          <li>
            Two legacy redirects are live and verified: <code>/tools/pet-emergency-kit-guide</code> →{" "}
            <code>/blog/pet-emergency-kit-guide</code>, and <code>/tools/paw-licking-causes</code> →{" "}
            <code>/tools/pet-symptom-checker</code>.
          </li>
          <li>
            If a new 404 spike appears, check first whether the URLs are hashed asset chunks or bot-probed paths
            before treating them as real broken pages.
          </li>
        </ul>
      </Card>
    </div>
  );
}
