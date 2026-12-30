import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";


// Stale-chunk recovery (30 Dec 2026): roz kai deploys hote hain aur har
// deploy par hashed chunk names badal jate hain. Purana cached HTML/entry
// delete ho chuke chunk ko mangta hai ("Failed to fetch dynamically
// imported module") aur page toot jata hai. Chunk load fail ho to ek baar
// auto-reload karo taaki fresh HTML naye chunks laye; sessionStorage
// timestamp guard reload loop rokta hai (10s ke andar dusra reload nahi).
if (typeof window !== "undefined") {
  const reloadOnceForStaleChunk = () => {
    try {
      const key = "ft-stale-chunk-reload-at";
      const last = Number(sessionStorage.getItem(key) || 0);
      if (Date.now() - last < 10000) return;
      sessionStorage.setItem(key, String(Date.now()));
    } catch {
      /* sessionStorage band ho to bhi reload try karo */
    }
    window.location.reload();
  };
  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();
    reloadOnceForStaleChunk();
  });
  window.addEventListener("unhandledrejection", (event) => {
    const msg = String((event.reason && event.reason.message) || event.reason || "");
    if (
      msg.includes("Failed to fetch dynamically imported module") ||
      msg.includes("Importing a module script failed") ||
      msg.includes("error loading dynamically imported module")
    ) {
      reloadOnceForStaleChunk();
    }
  });
}

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
