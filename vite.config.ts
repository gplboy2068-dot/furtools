// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    router: {
      codeSplittingOptions: {
        // Split loaders too (default splits only components): route loaders import
        // the big static data modules, which otherwise land in the eager entry graph.
        defaultBehavior: [
          ["component"],
          ["loader"],
          ["pendingComponent"],
          ["errorComponent"],
          ["notFoundComponent"],
        ],
      },
    },
  },

  nitro:
    process.env.VERCEL || process.env.VERCEL_ENV
      ? { preset: "vercel" }
      : process.env.CF_PAGES
      ? { preset: "cloudflare-pages" }
      : undefined,
  vite: {
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(
        process.env.VITE_SUPABASE_URL || "https://tkhpnsgxoplkyueczpzp.supabase.co"
      ),
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(
        process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRraHBuc2d4b3Bsa3l1ZWN6cHpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQxMzUzNjcsImV4cCI6MjA5OTcxMTM2N30.cC1iwq_-F586UkCUfmDIJNmKp49DvobO10LV8OM3Mlc"
      ),
      "import.meta.env.VITE_SUPABASE_PROJECT_ID": JSON.stringify(
        process.env.VITE_SUPABASE_PROJECT_ID || "tkhpnsgxoplkyueczpzp"
      ),
    },
    resolve: {
      tsconfigPaths: true,
    },
    build: {
      chunkSizeWarningLimit: 2000,
      rolldownOptions: {
        output: {
          advancedChunks: {
            groups: [
              { name: "data-blog-posts", test: /src\/data\/blog-posts\.ts$/ },
              { name: "data-tools", test: /src\/data\/(tools|[\w-]+-tools-content)\.ts$/ },
              // Cap lucide chunk size: one pinned chunk made every page preload
              // ~155KB wire of icons, and unpinned rolldown (CF bun build) still
              // emits a single shared lucide chunk. maxSize splits icons into
              // small chunks so each page loads only the ones it uses.
              { name: "lucide", test: /node_modules\/lucide-react\//, maxSize: 32768 },
            ],
          },
        },
        onwarn(warning, warn) {
          if (
            warning.code === "UNRESOLVED_IMPORT" ||
            warning.code === "UNKNOWN_OPTION" ||
            (warning.message && String(warning.message).includes("externalize"))
          ) {
            return;
          }
          warn(warning);
        },
      },
      rollupOptions: {
        onwarn(warning, warn) {
          if (
            warning.code === "UNRESOLVED_IMPORT" ||
            warning.code === "UNKNOWN_OPTION" ||
            (warning.message && String(warning.message).includes("externalize"))
          ) {
            return;
          }
          warn(warning);
        },
      },
    },
  },
});



