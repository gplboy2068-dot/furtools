import { createFileRoute } from "@tanstack/react-router";
import { AFFILIATE_LINKS } from "@/data/affiliate-links";

// /go/:slug — affiliate short-link redirect promised by the admin
// Affiliates page. Looks the slug up in the static AFFILIATE_LINKS map
// and 302-redirects to the retailer. Unknown slugs 404.
export const Route = createFileRoute("/go/$slug")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const target = AFFILIATE_LINKS[params.slug];
        if (!target) {
          return new Response("Not found", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
        return new Response(null, {
          status: 302,
          headers: {
            Location: target,
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
    },
  },
});
