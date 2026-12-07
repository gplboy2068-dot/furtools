import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n";
import { trackPageView } from "@/lib/analytics";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";

// Overlay-only UI (all render null on first paint) — keep them and the
// sonner toast library out of the critical bundle; they load right after
// hydration instead of competing with first paint / LCP.
const CookieConsent = lazy(() =>
  import("@/components/cookie-consent").then((m) => ({ default: m.CookieConsent })),
);
const PushPrompt = lazy(() =>
  import("@/components/push-prompt").then((m) => ({ default: m.PushPrompt })),
);
const Toaster = lazy(() =>
  import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })),
);
import { SITE } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";

function NotFoundComponent() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <div className="font-display text-7xl font-semibold text-primary">404</div>
      <h1 className="mt-4 font-display text-2xl font-semibold">This page ran off-leash</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We couldn't find what you were looking for. Try one of the popular tools instead.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
      >
        Take me home
      </a>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error("TanStack Root caught error:", error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="font-display text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The page didn't load. You can retry or head back home.
      </p>
      {error && (
        <details className="mt-4 w-full text-left text-xs bg-muted/60 border border-border p-3 rounded-lg overflow-auto max-h-60">
          <summary className="cursor-pointer font-medium text-destructive">
            {error.message || "Error details"}
          </summary>
          {error.stack && (
            <pre className="mt-2 whitespace-pre-wrap font-mono text-[10px] text-muted-foreground leading-tight">
              {error.stack}
            </pre>
          )}
        </details>
      )}
      <div className="mt-6 flex gap-2">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Try again
        </button>
        <a
          href="/"
          className="rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium hover:bg-accent"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "NlhDBG2Mn6H2n0dl0_iREAu40jEiMp9IIbksID-gCG0" },
      { name: "p:domain_verify", content: "a1712a806ad24b52162450bc4f13fe12" },
      { name: "yandex-verification", content: "03ea817de0d3d0cd" },
      { title: `${SITE.name} — ${SITE.tagline}` },
      { name: "description", content: SITE.description },
      { name: "author", content: SITE.author },
      { property: "og:site_name", content: SITE.name },
      { property: "og:type", content: "website" },
      { property: "og:title", content: `${SITE.name} — ${SITE.tagline}` },
      { property: "og:description", content: SITE.description },
      { property: "og:image", content: `${SITE.url}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${SITE.name} — ${SITE.tagline}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE.url}/og-image.png` },
      { name: "theme-color", content: "#c2694a" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "preload",
        as: "style",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;500;600;700&display=swap",
      },
      { rel: "alternate", type: "application/rss+xml", title: `${SITE.name} Blog`, href: "/rss.xml" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap-index.xml" },
    ],
    scripts: [
      {
        // GA4: queue the config immediately, but only download gtag.js after
        // the page has loaded and the main thread is idle — it no longer
        // competes with first paint, LCP or hydration (TBT).
        children: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-VEPJXBRF9V'); (function(){var load=function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-VEPJXBRF9V';document.head.appendChild(s);};var idle=function(){if('requestIdleCallback' in window){requestIdleCallback(load,{timeout:3000});}else{setTimeout(load,1500);}};if(document.readyState==='complete'){idle();}else{window.addEventListener('load',idle,{once:true});}})();`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(websiteSchema()),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;500;600;700&display=swap"
          media="print"
          // @ts-expect-error onload on link for non-render-blocking stylesheet loading
          onLoad="this.media='all'"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Nunito:wght@400;500;600;700&display=swap"
          />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isChromeless = pathname.startsWith("/admin") || pathname.startsWith("/auth");

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          {isChromeless ? (
            <Outlet />
          ) : (
            <div className="flex min-h-dvh flex-col">
              <SiteHeader />
              <main className="flex-1">
                <Outlet />
              </main>
              <SiteFooter />
            </div>
          )}
          <Suspense fallback={null}>
            <Toaster />
            <CookieConsent />
            <PushPrompt />
          </Suspense>
        </ThemeProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
}
