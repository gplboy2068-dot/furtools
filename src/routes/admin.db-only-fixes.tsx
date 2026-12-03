import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { RefreshCw, CheckCircle2, Circle, Loader2, ExternalLink } from "lucide-react";
import { DB_ONLY_BLOG_FIXES } from "@/data/db-only-fixes";
import { getDbOnlyFixStatus, applyDbOnlyFix } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/db-only-fixes")({
  component: DbOnlyFixesAdmin,
});

interface FixStatus {
  slug: string;
  title: string | null;
  newTitle: string | null;
  inDb: boolean;
  faqsCount: number;
  faqsExpected: number;
  hasDisclaimer: boolean;
  replacementsDone: boolean;
  applied: boolean;
}

function fixSummary(slug: string): string {
  const fix = DB_ONLY_BLOG_FIXES.find((f) => f.slug === slug);
  if (!fix) return "";
  const parts = [`${fix.faqs.length} FAQs`];
  if (fix.appendContent) parts.push("Sources + disclaimer");
  if (fix.replaceContent?.length) parts.push(`${fix.replaceContent.length} claim fix${fix.replaceContent.length > 1 ? "es" : ""}`);
  if (fix.title) parts.push("retitle");
  return parts.join(" · ");
}

function DbOnlyFixesAdmin() {
  const [status, setStatus] = useState<FixStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState<string | null>(null);
  // If the status fetch fails, the Apply buttons must stay usable — POST
  // creates the missing column itself and reports its own result. Never
  // gate the buttons on a status we could not load (2026-12-03 bug: a
  // "no such column: faqs" GET failure disabled all 12 buttons).
  const [statusError, setStatusError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      setStatus(await getDbOnlyFixStatus());
      setStatusError(null);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : "Could not load fix status");
      toast.error(err instanceof Error ? err.message : "Could not load fix status");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function apply(slug: string) {
    setApplying(slug);
    try {
      const res = await applyDbOnlyFix(slug);
      toast.success(
        `Fix applied to ${slug}: ${res.faqsCount} FAQs saved${res.appended ? ", Sources + disclaimer appended" : ""}${res.replacementsApplied ? `, ${res.replacementsApplied} claim fix${res.replacementsApplied > 1 ? "es" : ""} applied` : ""}.`,
      );
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Apply failed");
    } finally {
      setApplying(null);
    }
  }

  const appliedCount = status.filter((s) => s.applied).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="DB-only Blog Fixes"
        description="The 12 posts that exist only in the database (audit batch 09). Sync can't fix them — apply the prepared repair per post."
        actions={
          <Button variant="outline" className="rounded-full gap-2" onClick={load} disabled={loading}>
            <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Checking…" : "Refresh status"}
          </Button>
        }
      />

      <div className="rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
        <p>
          Each fix writes the post&apos;s 6 FAQs into the database (which restores the FAQPage schema),
          {` `}appends the Sources + vet-disclaimer footer where it is missing, fixes the unsourced
          claims, and retitles the puppy-food guide. Applying a fix twice is safe — replacements
          and appends are skipped when already present. Verify afterwards at{" "}
          <code className="font-mono text-xs">/api/blog/&lt;slug&gt;</code> (faqs: 6) and on the
          live post page (FAQ section + FAQPage schema).
        </p>
        <p className="mt-2 font-semibold text-foreground">
          {appliedCount} of {DB_ONLY_BLOG_FIXES.length} fixes applied
        </p>
      </div>

      {statusError && !loading && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          <p className="font-semibold text-foreground">Status check failed — Apply buttons still work</p>
          <p className="mt-1 text-muted-foreground">
            {statusError}. Applying a fix creates the missing column itself and reports its own
            result, so you can click &ldquo;Apply fix&rdquo; below and see what happens per post.
          </p>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-xs">
        {loading ? (
          <div className="p-12 text-center text-muted-foreground">
            <RefreshCw className="mx-auto size-6 animate-spin text-primary mb-2" />
            Loading fix status…
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Post</th>
                  <th className="px-4 py-3">Fix</th>
                  <th className="px-4 py-3">Live status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DB_ONLY_BLOG_FIXES.map((fix) => {
                  const st = status.find((s) => s.slug === fix.slug);
                  const isApplying = applying === fix.slug;
                  return (
                    <tr key={fix.slug} className="hover:bg-muted/25 transition-colors">
                      <td className="px-4 py-3 align-middle">
                        <div className="font-semibold text-foreground leading-snug">
                          {st?.title ?? fix.slug}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-xs font-mono text-muted-foreground">/blog/{fix.slug}</span>
                          {st?.newTitle && st.title !== st.newTitle && (
                            <Badge variant="outline" className="text-[10px] py-0 px-1.5 font-normal">
                              retitle → {st.newTitle}
                            </Badge>
                          )}
                          <a
                            href={`/blog/${fix.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                          >
                            View live <ExternalLink className="size-3" />
                          </a>
                        </div>
                      </td>
                      <td className="px-4 py-3 align-middle text-xs text-muted-foreground">
                        {fixSummary(fix.slug)}
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <div className="flex flex-col gap-1 items-start">
                          {st ? (
                            <>
                              <Badge variant={st.applied ? "default" : "secondary"} className="text-[11px]">
                                {st.applied ? "Applied" : "Pending"}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                FAQs in DB: {st.faqsCount}/{st.faqsExpected}
                                {fix.appendContent ? ` · Disclaimer: ${st.hasDisclaimer ? "yes" : "no"}` : ""}
                                {fix.replaceContent?.length ? ` · Claims fixed: ${st.replacementsDone ? "yes" : "no"}` : ""}
                              </span>
                            </>
                          ) : (
                            <span className="text-xs text-muted-foreground">Status unavailable</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right align-middle">
                        <Button
                          size="sm"
                          className="rounded-full gap-1.5"
                          // Only disable when the status positively says the
                          // post is missing or already fixed. When status is
                          // unavailable (st undefined) the button stays
                          // enabled — POST surfaces its own result.
                          disabled={(st ? (!st.inDb || st.applied) : false) || isApplying}
                          onClick={() => apply(fix.slug)}
                        >
                          {isApplying ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : st?.applied ? (
                            <CheckCircle2 className="size-4" />
                          ) : (
                            <Circle className="size-4" />
                          )}
                          {isApplying ? "Applying…" : st?.applied ? "Applied" : "Apply fix"}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
