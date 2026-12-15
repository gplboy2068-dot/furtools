import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BlogPostLayout } from "@/components/layouts/blog-post-layout";
import { FormattedMarkdown } from "@/components/ui/formatted-markdown";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { REVIEWS } from "@/data/reviews";
import { HelpCircle, Star } from "lucide-react";
import { toAbsoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/reviews/$slug")({
  loader: ({ params }) => {
    const review = REVIEWS[params.slug];
    if (!review) throw notFound();
    return review;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Review not found — FurTools" },
          { name: "robots", content: "noindex,nofollow" },
        ],
      };
    }
    const canonicalUrl = toAbsoluteUrl(`/reviews/${params.slug}`);
    const imageUrl = toAbsoluteUrl(loaderData.cover_image || "/og-image.png");
    const scripts: { type: string; children: string }[] = [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          articleSchema({
            title: loaderData.title,
            description: loaderData.excerpt,
            url: canonicalUrl,
            datePublished: loaderData.published_at,
            image: imageUrl,
            authorName: loaderData.author ?? "Firoz Khan",
            authorUrl: `/author/${loaderData.author_id ?? "firoz-khan"}`,
            authorSameAs: [
              "https://www.linkedin.com/in/firoz-khan-1153358a/",
              "https://www.instagram.com/rtibyfiroz/",
            ],
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Reviews", url: "/reviews" },
            { name: loaderData.title, url: canonicalUrl },
          ]),
        ),
      },
    ];
    if (loaderData.faqs.length > 0) {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(loaderData.faqs)),
      });
    }
    return {
      meta: [
        { title: `${loaderData.title} — FurTools Reviews` },
        { name: "description", content: loaderData.excerpt },
        {
          name: "robots",
          content:
            "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { property: "og:type", content: "article" },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: imageUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: loaderData.title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: loaderData.title },
        { name: "twitter:description", content: loaderData.excerpt },
        { name: "twitter:image", content: imageUrl },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts,
    };
  },
  component: ReviewPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Review not found</h1>
      <p className="mt-3 text-muted-foreground">
        This review may have been moved.{" "}
        <Link to="/reviews" className="font-medium text-primary underline underline-offset-4">
          Browse all reviews
        </Link>
      </p>
    </div>
  ),
});

function ReviewPage() {
  const review = Route.useLoaderData();
  const otherReviews = Object.values(REVIEWS)
    .filter((r) => r.slug !== review.slug)
    .sort((a, b) => b.published_at.localeCompare(a.published_at))
    .slice(0, 4);
  return (
    <BlogPostLayout
      meta={{
        title: review.title,
        excerpt: review.excerpt,
        publishedAt: review.published_at,
        coverImage: review.cover_image ?? undefined,
        category: `${review.group} · Product Reviews`,
        author: review.author ?? "Firoz Khan",
        authorSlug: review.author_id ?? "firoz-khan",
      }}
      crumbs={[{ label: "Reviews", to: "/reviews" }, { label: review.title }]}
    >
      <FormattedMarkdown content={review.content} />

      {review.faqs.length > 0 && (
        <section className="mt-12 border-t border-border/80 pt-8">
          <div className="mb-6 flex items-center gap-2">
            <HelpCircle className="size-6 text-primary" />
            <h2 className="m-0 font-display text-2xl font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full divide-y divide-border/60">
            {review.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-none py-1">
                <AccordionTrigger className="py-3 text-left font-semibold text-foreground transition-colors hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-3 pt-1 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}

      {otherReviews.length > 0 && (
        <section className="mt-12 border-t border-border/80 pt-8">
          <div className="mb-6 flex items-center gap-2">
            <Star className="size-6 text-primary" />
            <h2 className="m-0 font-display text-2xl font-bold tracking-tight text-foreground">
              More product reviews
            </h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {otherReviews.map((other) => (
              <li key={other.slug}>
                <Link
                  to="/reviews/$slug"
                  params={{ slug: other.slug }}
                  className="flex h-full gap-3 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/60 hover:shadow-sm"
                >
                  <Star className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span className="text-sm font-medium">{other.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </BlogPostLayout>
  );
}
