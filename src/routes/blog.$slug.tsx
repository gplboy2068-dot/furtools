import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Suspense } from "react";
import { supabase } from "@/integrations/supabase/client";
import { BlogPostLayout } from "@/components/layouts/blog-post-layout";
import { FormattedMarkdown } from "@/components/ui/formatted-markdown";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { STATIC_BLOG_POSTS } from "@/data/blog-posts";
import { REVIEWS } from "@/data/reviews";
import { TOOLS_SUMMARY } from "@/data/tools-summary";
import { RELATED_OVERRIDES } from "@/data/related-overrides";
import { getRelatedGuides, getRelatedTools } from "@/lib/related-links";
import { getDbBlogPostBySlug } from "@/lib/d1";
import { BookOpen, HelpCircle, Wrench } from "lucide-react";
import { toAbsoluteUrl } from "@/lib/seo";

interface Post {
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category: string | null;
  published_at: string | null;
  tags: string[];
  faqs?: { q: string; a: string }[];
  author?: string;
  author_id?: string;
}

const postQuery = (slug: string) =>
  queryOptions({
    queryKey: ["blog", "post", slug],
    queryFn: async (): Promise<Post> => {
      // 1. Client-side browser fetch
      if (typeof window !== "undefined") {
        try {
          const res = await fetch(`/api/blog/${slug}`);
          if (res.ok) {
            const data = (await res.json()) as Post;
            if (data && data.slug) {
              return data;
            }
          }
        } catch (err) {
          console.warn(`Client fetch /api/blog/${slug} failed:`, err);
        }
      }

      // 2. Server-side D1 query
      try {
        const d1Post = await getDbBlogPostBySlug(slug);
        if (d1Post) {
          if (!d1Post.published) throw notFound();
          const staticPost = STATIC_BLOG_POSTS[slug];
          return {
            slug: d1Post.slug,
            title: d1Post.title,
            excerpt: d1Post.excerpt,
            content: d1Post.content,
            cover_image: d1Post.cover_image,
            category: d1Post.category,
            published_at: d1Post.published_at,
            tags: d1Post.tags,
            // D1 faqs win when present (DB-only posts have no static entry,
            // so the static fallback would otherwise force faqs: undefined).
            faqs: d1Post.faqs && d1Post.faqs.length > 0 ? d1Post.faqs : staticPost?.faqs,
            author: "Firoz Khan",
            author_id: d1Post.author_id ?? "firoz-khan",
          } as Post;
        }
      } catch (d1Err) {
        if (d1Err && typeof d1Err === "object" && "status" in d1Err && (d1Err as any).status === 404) {
          throw d1Err;
        }
        console.warn(`D1 blog post query error (${slug}):`, d1Err);
      }

      // 3. Fallback to static blog post
      if (STATIC_BLOG_POSTS[slug]) {
        const p = STATIC_BLOG_POSTS[slug];
        return {
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          content: p.content,
          cover_image: p.cover_image,
          category: p.category,
          published_at: p.published_at,
          tags: p.tags,
          faqs: p.faqs,
          author: p.author ?? "Firoz Khan",
          author_id: p.author_id ?? "firoz-khan",
        };
      }

      throw notFound();
    },
  });

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params, context }) => {
    // Product reviews moved out of the blog into /reviews (15 Dec 2026);
    // old blog URLs 301 to the new review URL.
    if (REVIEWS[params.slug]) {
      throw redirect({
        to: "/reviews/$slug",
        params: { slug: params.slug },
        statusCode: 301,
      });
    }
    return context.queryClient.ensureQueryData(postQuery(params.slug));
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Post not found — FurTools" }, { name: "robots", content: "noindex,nofollow" }] };
    }
    const canonicalUrl = toAbsoluteUrl(`/blog/${params.slug}`);
    const imageUrl = toAbsoluteUrl(loaderData.cover_image || "/og-image.png");
    const scripts: { type: string; children: string }[] = [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          articleSchema({
            title: loaderData.title,
            description: loaderData.excerpt ?? undefined,
            url: canonicalUrl,
            datePublished: loaderData.published_at ?? undefined,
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
            { name: "Blog", url: "/blog" },
            { name: loaderData.title, url: canonicalUrl },
          ]),
        ),
      },
    ];

    if (loaderData.faqs && loaderData.faqs.length > 0) {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(loaderData.faqs)),
      });
    }

    return {
      meta: [
        { title: `${loaderData.title} — FurTools Blog` },
        { name: "description", content: loaderData.excerpt ?? "" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
        { property: "og:type", content: "article" },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.excerpt ?? "" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: imageUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: loaderData.title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: loaderData.title },
        { name: "twitter:description", content: loaderData.excerpt ?? "" },
        { name: "twitter:image", content: imageUrl },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts,
    };
  },
  component: BlogPostPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Post not found</h1>
      <p className="mt-3 text-muted-foreground">This post may have been removed or unpublished.</p>
    </div>
  ),
});

function BlogPostPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-14"><div className="h-96 animate-pulse rounded-2xl bg-muted" /></div>}>
      <PostBody />
    </Suspense>
  );
}

function PostBody() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(postQuery(slug));
  // Related sections are computed synchronously from static data + the
  // loaded post's own slug/category/tags, so they render server-side for
  // both static posts and DB-only posts (whose category/tags come from D1).
  const postInput = { slug: post.slug, title: post.title, category: post.category, tags: post.tags };
  const overrides = RELATED_OVERRIDES[post.slug];
  const relatedGuides = getRelatedGuides(postInput, Object.values(STATIC_BLOG_POSTS), overrides);
  const relatedTools = getRelatedTools(postInput, TOOLS_SUMMARY, overrides);
  return (
    <BlogPostLayout
      meta={{
        title: post.title,
        excerpt: post.excerpt ?? undefined,
        publishedAt: post.published_at ?? undefined,
        coverImage: post.cover_image ?? undefined,
        category: post.category ?? undefined,
        author: post.author ?? "Firoz Khan",
        authorSlug: post.author_id ?? "firoz-khan",
      }}
      crumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]}
    >
      <FormattedMarkdown content={post.content} />

      {post.faqs && post.faqs.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border/80">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="size-6 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground m-0">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full divide-y divide-border/60">
            {post.faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-none py-1">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary transition-colors py-3">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-1 pb-3 text-sm">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}

      {relatedGuides.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border/80">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="size-6 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground m-0">
              Related guides
            </h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: guide.slug }}
                  className="flex h-full gap-3 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/60 hover:shadow-sm"
                >
                  <BookOpen className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span className="text-sm font-medium">{guide.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {relatedTools.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border/80">
          <div className="flex items-center gap-2 mb-6">
            <Wrench className="size-6 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground m-0">
              Related tools
            </h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {relatedTools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  to="/tools/$slug"
                  params={{ slug: tool.slug }}
                  className="flex h-full gap-3 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/60 hover:shadow-sm"
                >
                  <Wrench className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span className="text-sm font-medium">{tool.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </BlogPostLayout>
  );
}
