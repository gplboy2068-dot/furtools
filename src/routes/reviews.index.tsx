import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { REVIEWS, type ReviewData } from "@/data/reviews";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { buildHead, toAbsoluteUrl } from "@/lib/seo";
import { Star } from "lucide-react";

const allReviews = Object.values(REVIEWS).sort((a, b) =>
  b.published_at.localeCompare(a.published_at),
);

// Group reviews for the hub (Dog, Cat, Food & Feeding, ...). New reviews
// join automatically via their `group` field in src/data/reviews.ts.
const groups = [...new Set(allReviews.map((r) => r.group))].map((group) => ({
  group,
  reviews: allReviews.filter((r) => r.group === group),
}));

export const Route = createFileRoute("/reviews/")({
  head: () =>
    buildHead({
      title: "Pet Product Reviews — Honest, Research-Based Picks | FurTools",
      description:
        "Honest pet product reviews and buying guides: dental treats, feeders, beds and more. Research-based picks with clear criteria — no fake testing claims.",
      path: "/reviews",
      schemas: [
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Reviews", url: "/reviews" },
        ]),
        itemListSchema(
          allReviews.map((r) => ({
            name: r.title,
            url: toAbsoluteUrl(`/reviews/${r.slug}`),
          })),
        ),
      ],
    }),
  component: ReviewsIndexPage,
});

function ReviewCard({ review }: { review: ReviewData }) {
  return (
    <li>
      <Link
        to="/reviews/$slug"
        params={{ slug: review.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition hover:border-primary/60 hover:shadow-md"
      >
        {review.cover_image && (
          <img
            src={review.cover_image}
            alt={review.title}
            width={1200}
            height={630}
            loading="lazy"
            className="aspect-[1200/630] w-full object-cover"
          />
        )}
        <div className="flex flex-1 flex-col p-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            {review.group} · Product Reviews
          </span>
          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
            {review.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {review.excerpt}
          </p>
          <span className="mt-auto pt-4 text-sm font-semibold text-primary">
            Read the review →
          </span>
        </div>
      </Link>
    </li>
  );
}

function ReviewsIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs items={[{ label: "Reviews" }]} />
      <header className="mt-6 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
          <Star className="size-4" aria-hidden />
          Product Reviews
        </div>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Pet Product Reviews
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          Honest buying guides for the pet products people actually search
          for. Every list is research-based — clear selection criteria, real
          pros and cons, and no fake &ldquo;we tested it&rdquo; claims.
        </p>
        <p className="mt-3 rounded-xl border border-border/70 bg-muted/30 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Affiliate disclosure:</strong>{" "}
          review pages contain affiliate links (the &ldquo;Check Price&rdquo;
          buttons). As an Amazon Associate I earn from qualifying purchases.
          If you buy through them, FurTools may earn a commission at no
          extra cost to you. It never changes which products we pick or how
          we rank them.
        </p>
      </header>

      {groups.map(({ group, reviews }) => (
        <section key={group} className="mt-12">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {group} Reviews
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.slug} review={review} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
