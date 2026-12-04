import { Link } from "@tanstack/react-router";
import { PawPrint, Youtube } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";
import { useTranslatedCategories } from "@/lib/use-translated-categories";

export function SiteFooter() {
  const { t } = useTranslation("common");
  const categories = useTranslatedCategories();
  const year = new Date().getFullYear();

  const exploreLinks = [
    { to: "/", key: "footer.home" },
    { to: "/categories", key: "footer.allCategories" },
    // GSC interlinking (2026-12-04, worker C4): /tools is the hub for all 238
    // tools but was linked from NOWHERE in the header or footer (only the
    // sitemap listed it), so crawlers had no chrome path to it. One footer
    // link only; the header is untouched. Label is hardcoded because no
    // `footer.allTools` key exists in any of the 21 locale files and adding
    // keys is outside this change — the footer already hardcodes English
    // strings ("Follow us", "Featured on"), so this matches existing practice.
    { to: "/tools", label: "All Tools" },
    { to: "/breeds", key: "footer.breedDatabase" },
    { to: "/foods", key: "footer.foodSafetyGuide" },
    { to: "/ai", key: "footer.aiAssistants" },
    { to: "/compare", key: "footer.compareBreeds" },
    { to: "/cost-planner", key: "footer.costPlanner" },
    { to: "/names", key: "footer.nameFinder" },
    { to: "/care", key: "footer.careReminders" },
    { to: "/blog", key: "footer.blogGuides" },
    { to: "/search", key: "footer.searchTools" },
  ] as const;

  const legalLinks = [
    { to: "/about", key: "footer.about" },
    { to: "/contact", key: "footer.contact" },
    { to: "/privacy", key: "footer.privacy" },
    { to: "/terms", key: "footer.terms" },
    { to: "/disclaimer", key: "footer.disclaimer" },
  ] as const;

  return (
    <footer className="mt-24 border-t border-border/60 bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <PawPrint className="size-5" />
            </span>
            <span>{SITE.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{t("description")}</p>
          {/* Follow us — social links hardcoded (no social.* values in /api/settings) */}
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Follow us</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a
                href="https://www.pinterest.com/furtools/"
                target="_blank"
                rel="noopener"
                aria-label="Follow FurTools on Pinterest"
                className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-sm hover:border-primary hover:text-primary"
              >
                <span className="grid size-5 place-items-center rounded-full bg-[#E60023] text-xs font-bold text-white">P</span>
                Pinterest
              </a>
              <a
                href="https://www.youtube.com/@furtools"
                target="_blank"
                rel="noopener"
                aria-label="Subscribe to FurTools on YouTube"
                className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1.5 text-sm hover:border-primary hover:text-primary"
              >
                <Youtube className="size-5 text-[#FF0000]" />
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t("footer.explore")}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {exploreLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary">
                  {"key" in l ? t(l.key) : l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t("footer.categories")}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/categories/$slug"
                  params={{ slug: c.slug }}
                  className="hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t("footer.legal")}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary">{t(l.key)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Featured-on badges (added 2026-11-17): directories that list FurTools
          and link back to it. Kept in code so every deploy carries them — a
          Lovable publish on 17 Nov 2026 briefly served a stale build with
          these badges but without 11 days of main-branch work; do not let
          the badges live only outside the repo again. */}
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-6 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Featured on</p>
          <a href="https://twelve.tools" target="_blank" rel="noopener" title="Featured on twelve.tools">
            <img src="https://twelve.tools/badge0-dark.svg" alt="Featured on Twelve Tools" className="h-6 w-auto opacity-80 hover:opacity-100" loading="lazy" />
          </a>
          <a href="https://www.saashub.com/furtools" target="_blank" rel="noopener" title="Approved on SaaSHub">
            <img src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1" alt="Approved on SaaSHub" className="h-6 w-auto opacity-80 hover:opacity-100" loading="lazy" />
          </a>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>© {year} {SITE.name}. {t("footer.madeWith")}</p>
          <p>{t("footer.disclaimerText")}</p>
        </div>
      </div>
    </footer>
  );
}
