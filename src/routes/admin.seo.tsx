import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";
import { listTable } from "@/lib/admin-data";
import { TOOLS } from "@/data/tools";

export const Route = createFileRoute("/admin/seo")({
  head: () => ({
    meta: [
      { title: "SEO — FurTools Admin" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: SeoAdmin,
});

const SITE = "https://www.furtools.com";

function SeoAdmin() {
  const [counts, setCounts] = useState<{ posts: number | null; breeds: number | null; foods: number | null }>({
    posts: null,
    breeds: null,
    foods: null,
  });
  const [sitemap, setSitemap] = useState<{ loc: string; lastmod: string } | null>(null);
  const [sitemapError, setSitemapError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [posts, breeds, foods] = await Promise.all([
          listTable("blog_posts", { limit: 1 }),
          listTable("breeds", { limit: 1 }),
          listTable("foods", { limit: 1 }),
        ]);
        setCounts({ posts: posts.total, breeds: breeds.total, foods: foods.total });
      } catch {
        /* counts stay blank if the API is unavailable */
      }
      try {
        const res = await fetch("/sitemap-index.xml");
        const text = await res.text();
        const loc = text.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "";
        const lastmod = text.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? "";
        if (loc) setSitemap({ loc, lastmod });
        else setSitemapError(true);
      } catch {
        setSitemapError(true);
      }
    }
    load();
  }, []);

  const countCards = [
    { label: "Blog posts", value: counts.posts, hint: "in D1, served at /blog" },
    { label: "Breeds", value: counts.breeds, hint: "in D1, served at /breeds" },
    { label: "Foods", value: counts.foods, hint: "in D1, served at /foods" },
    { label: "Tools", value: TOOLS.length, hint: "built-in, served at /tools" },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="SEO"
        description="Sitemaps, robots rules, verification tags and indexable content at a glance. Indexed-page counts live in Google Search Console, not here."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {countCards.map((c) => (
          <Card key={c.label} className="p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
            <div className="mt-2 font-display text-2xl font-semibold">
              {c.value === null ? "…" : c.value.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">{c.hint}</div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Sitemaps &amp; crawling</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {sitemapError
            ? "Could not load /sitemap-index.xml right now — check the link below."
            : sitemap
              ? `Sitemap index lists ${sitemap.loc} (last updated ${new Date(sitemap.lastmod).toLocaleDateString()}).`
              : "Loading sitemap index…"}
        </p>
        <ul className="mt-3 space-y-1.5 text-sm">
          {[
            ["/sitemap-index.xml", "Sitemap index"],
            ["/sitemap.xml", "Main sitemap"],
            ["/robots.txt", "Robots rules"],
            ["/rss.xml", "Blog RSS feed"],
            ["/llms.txt", "Machine-readable site overview"],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                {SITE + href}
              </a>{" "}
              <span className="text-muted-foreground">— {label}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Robots rules (live /robots.txt)</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Crawling is allowed site-wide. Disallowed: <code>/admin</code>, <code>/auth</code>, <code>/api/</code>,{" "}
          <code>/search</code>. AI training crawlers are disallowed; AI search crawlers (GPTBot, ClaudeBot,
          PerplexityBot, Google-Extended, Applebot-Extended) are explicitly allowed. Both sitemap URLs are listed in
          robots.txt.
        </p>
      </Card>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Search-engine verification tags</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          These meta tags are live in the site&apos;s HTML head — do not remove them or verification breaks.
        </p>
        <ul className="mt-3 space-y-1.5 text-sm">
          <li>
            <span className="font-medium">Google:</span>{" "}
            <code className="text-xs">google-site-verification = NlhDBG2Mn6H2n0dl0_iREAu40jEiMp9IIbksID-gCG0</code>
          </li>
          <li>
            <span className="font-medium">Pinterest:</span>{" "}
            <code className="text-xs">p:domain_verify = a1712a806ad24b52162450bc4f13fe12</code>
          </li>
          <li>
            <span className="font-medium">Yandex:</span>{" "}
            <code className="text-xs">yandex-verification = 03ea817de0d3d0cd</code>
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Admin pages themselves carry <code>noindex,nofollow</code> and are disallowed in robots.txt. For indexed
          counts and coverage errors, see{" "}
          <a href="/admin/search-console" className="text-primary hover:underline">
            Search Console
          </a>
          .
        </p>
      </Card>
    </div>
  );
}
