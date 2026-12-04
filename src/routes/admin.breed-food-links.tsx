import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { RefreshCw, Loader2, ExternalLink, Link2 } from "lucide-react";
import { BREED_RELATED_LINKS, FOOD_RELATED_LINKS } from "@/data/breed-food-related";
import { getAuthToken } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/breed-food-links")({
  component: BreedFoodLinksAdmin,
});

interface BreedStatus {
  slug: string;
  inDb: boolean;
  toolsCount: number;
  toolsExpected: number;
  articlesCount: number;
  articlesExpected: number;
  applied: boolean;
}

interface FoodStatus {
  slug: string;
  inDb: boolean;
  relatedCount: number;
  relatedExpected: number;
  applied: boolean;
}

interface ApplyResult {
  kind: string;
  slug: string;
  ok: boolean;
  error?: string;
}

async function adminFetch(path: string, init: RequestInit = {}): Promise<any> {
  const token = getAuthToken();
  const res = await fetch(path, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

function BreedFoodLinksAdmin() {
  const [breedStatus, setBreedStatus] = useState<BreedStatus[]>([]);
  const [foodStatus, setFoodStatus] = useState<FoodStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applyResults, setApplyResults] = useState<ApplyResult[] | null>(null);
  // If the status fetch fails, the Apply button must stay usable — POST
  // creates the missing columns itself and reports its own result. Never
  // gate the button on a status we could not load (2026-12-03 bug: a
  // "no such column: faqs" GET failure disabled all the Apply buttons on
  // the DB-only Blog Fixes page).
  const [statusError, setStatusError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const data = await adminFetch("/api/admin/breed-food-links");
      setBreedStatus(data.breeds ?? []);
      setFoodStatus(data.foods ?? []);
      setStatusError(null);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : "Could not load link status");
      toast.error(err instanceof Error ? err.message : "Could not load link status");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function applyAll() {
    setApplying(true);
    setApplyResults(null);
    try {
      const data = await adminFetch("/api/admin/breed-food-links", { method: "POST" });
      const results: ApplyResult[] = data.results ?? [];
      setApplyResults(results);
      const applied = results.filter((r) => r.ok).length;
      const failed = results.length - applied;
      if (failed === 0) {
        toast.success(`All ${applied} related-link rows applied to the database.`);
      } else {
        toast.error(`${applied} applied, ${failed} failed — see the rows below.`);
      }
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Apply failed");
    } finally {
      setApplying(false);
    }
  }

  const breedsApplied = breedStatus.filter((s) => s.applied).length;
  const foodsApplied = foodStatus.filter((s) => s.applied).length;
  const allApplied =
    breedStatus.length === BREED_RELATED_LINKS.length &&
    foodStatus.length === FOOD_RELATED_LINKS.length &&
    breedsApplied === BREED_RELATED_LINKS.length &&
    foodsApplied === FOOD_RELATED_LINKS.length;

  const resultFor = (kind: string, slug: string) =>
    applyResults?.find((r) => r.kind === kind && r.slug === slug);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Breed & Food Related Links"
        description="GSC interlinking (phase 2 C3): write the prepared related-article, related-tool and related-food slugs into the database for the 16 breeds and 75 foods that render from D1."
        actions={
          <>
            <Button variant="outline" className="rounded-full gap-2" onClick={load} disabled={loading}>
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Checking…" : "Refresh status"}
            </Button>
            <Button
              className="rounded-full gap-2"
              onClick={applyAll}
              disabled={applying || allApplied}
            >
              {applying ? <Loader2 className="size-4 animate-spin" /> : <Link2 className="size-4" />}
              {applying ? "Applying…" : allApplied ? "All links applied" : "Apply all related links"}
            </Button>
          </>
        }
      />

      <div className="rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
        <p>
          One click writes all 91 rows: for each breed the full{" "}
          <code className="font-mono text-xs">related_tool_slugs</code> and{" "}
          <code className="font-mono text-xs">related_article_slugs</code> lists, and for each
          food the full <code className="font-mono text-xs">related_food_slugs</code> list —
          replacing whatever is in the database now (existing tool slugs are included
          in full, so nothing is lost). The server re-validates every slug against
          live D1 at apply time and skips + reports any row that fails instead of
          writing bad data. Applying again is safe — the same values are written.
          Verify afterwards at <code className="font-mono text-xs">/api/breeds</code> and{" "}
          <code className="font-mono text-xs">/api/foods</code> (non-empty related lists),
          and on a breed/food page (Related reading / Related foods sections).
        </p>
        <p className="mt-2 font-semibold text-foreground">
          {breedsApplied} of {BREED_RELATED_LINKS.length} breeds applied · {foodsApplied} of{" "}
          {FOOD_RELATED_LINKS.length} foods applied
        </p>
      </div>

      {statusError && !loading && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          <p className="font-semibold text-foreground">Status check failed — Apply still works</p>
          <p className="mt-1 text-muted-foreground">
            {statusError}. Applying creates any missing column itself and reports its own
            result per row, so you can click &ldquo;Apply all related links&rdquo; above and see
            what happens per row.
          </p>
        </div>
      )}

      {applyResults && (
        <div
          className={`rounded-2xl border p-4 text-sm ${
            applyResults.every((r) => r.ok)
              ? "border-emerald-500/40 bg-emerald-500/10"
              : "border-amber-500/40 bg-amber-500/10"
          }`}
        >
          <p className="font-semibold text-foreground">
            {applyResults.filter((r) => r.ok).length} of {applyResults.length} rows applied
            {applyResults.some((r) => !r.ok)
              ? ` — ${applyResults.filter((r) => !r.ok).length} failed (see the rows below)`
              : ""}
          </p>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-border bg-background p-12 text-center text-muted-foreground">
          <RefreshCw className="mx-auto size-6 animate-spin text-primary mb-2" />
          Loading link status…
        </div>
      ) : (
        <>
          <section className="overflow-hidden rounded-2xl border border-border bg-background shadow-xs">
            <div className="border-b border-border bg-muted/50 px-4 py-3">
              <h2 className="text-sm font-semibold text-foreground">
                Breeds — {breedsApplied} of {BREED_RELATED_LINKS.length} applied
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Breed</th>
                    <th className="px-4 py-3">Related links</th>
                    <th className="px-4 py-3">Live status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {BREED_RELATED_LINKS.map((payload) => {
                    const st = breedStatus.find((s) => s.slug === payload.slug);
                    const result = resultFor("breed", payload.slug);
                    return (
                      <tr key={payload.slug} className="hover:bg-muted/25 transition-colors">
                        <td className="px-4 py-3 align-middle">
                          <div className="font-semibold text-foreground leading-snug">{payload.slug}</div>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-xs font-mono text-muted-foreground">
                              /breeds/{payload.slug}
                            </span>
                            <a
                              href={`/breeds/${payload.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                            >
                              View live <ExternalLink className="size-3" />
                            </a>
                          </div>
                        </td>
                        <td className="px-4 py-3 align-middle text-xs text-muted-foreground">
                          {payload.related_tool_slugs.length} tools ·{" "}
                          {payload.related_article_slugs.length} articles
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <div className="flex flex-col gap-1 items-start">
                            {st ? (
                              <>
                                <Badge variant={st.applied ? "default" : "secondary"} className="text-[11px]">
                                  {st.applied ? "Applied" : "Pending"}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  Tools in DB: {st.toolsCount}/{st.toolsExpected} · Articles in DB:{" "}
                                  {st.articlesCount}/{st.articlesExpected}
                                  {!st.inDb ? " · not in database" : ""}
                                </span>
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground">Status unavailable</span>
                            )}
                            {result && !result.ok && (
                              <span className="text-xs text-red-600 dark:text-red-400">
                                Failed: {result.error}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-border bg-background shadow-xs">
            <div className="border-b border-border bg-muted/50 px-4 py-3">
              <h2 className="text-sm font-semibold text-foreground">
                Foods — {foodsApplied} of {FOOD_RELATED_LINKS.length} applied
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Food</th>
                    <th className="px-4 py-3">Related links</th>
                    <th className="px-4 py-3">Live status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {FOOD_RELATED_LINKS.map((payload) => {
                    const st = foodStatus.find((s) => s.slug === payload.slug);
                    const result = resultFor("food", payload.slug);
                    return (
                      <tr key={payload.slug} className="hover:bg-muted/25 transition-colors">
                        <td className="px-4 py-3 align-middle">
                          <div className="font-semibold text-foreground leading-snug">{payload.slug}</div>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-xs font-mono text-muted-foreground">
                              /foods/{payload.slug}
                            </span>
                            <a
                              href={`/foods/${payload.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                            >
                              View live <ExternalLink className="size-3" />
                            </a>
                          </div>
                        </td>
                        <td className="px-4 py-3 align-middle text-xs text-muted-foreground">
                          {payload.related_food_slugs.length} related foods
                        </td>
                        <td className="px-4 py-3 align-middle">
                          <div className="flex flex-col gap-1 items-start">
                            {st ? (
                              <>
                                <Badge variant={st.applied ? "default" : "secondary"} className="text-[11px]">
                                  {st.applied ? "Applied" : "Pending"}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  Related foods in DB: {st.relatedCount}/{st.relatedExpected}
                                  {!st.inDb ? " · not in database" : ""}
                                </span>
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground">Status unavailable</span>
                            )}
                            {result && !result.ok && (
                              <span className="text-xs text-red-600 dark:text-red-400">
                                Failed: {result.error}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
