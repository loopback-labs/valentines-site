import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { readFileSync, writeFileSync } from "node:fs";

function googleAnalyticsPlugin(measurementId: string | undefined): Plugin {
  return {
    name: "google-analytics",
    transformIndexHtml(html) {
      if (!measurementId?.trim()) {
        return html;
      }
      const id = measurementId.trim();
      const tags = [
        `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>`,
        `<script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag("js", new Date());
      gtag("config", "${id}", { send_page_view: false });
    </script>`,
      ].join("\n    ");
      return html.replace("</head>", `    <!-- Google tag (gtag.js) -->\n    ${tags}\n  </head>`);
    },
  };
}

// GitHub Pages has no server-side routing, so every route except "/" is served
// from 404.html (with an HTTP 404 status). Those routes are private (owner
// pages) or personal (/:slug), so the copy is marked noindex and drops the
// homepage canonical. It is written before prerender.mjs runs, so it keeps an
// empty #root and slug pages never flash the landing page.
function githubPagesSpaFallbackPlugin(): Plugin {
  let isSsrBuild = false;
  let outDir = "dist";
  return {
    name: "github-pages-spa-fallback",
    apply: "build",
    configResolved(config) {
      isSsrBuild = !!config.build.ssr;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (isSsrBuild) return;
      const html = readFileSync(path.join(outDir, "index.html"), "utf8");
      const notFoundHtml = html
        .replace(
          /<meta name="robots" content="index, follow" \/>/,
          '<meta name="robots" content="noindex, nofollow" />',
        )
        .replace(/\s*<link rel="canonical"[^>]*>/, "");
      if (notFoundHtml === html) {
        throw new Error("github-pages-spa-fallback: robots/canonical tags not found in index.html");
      }
      writeFileSync(path.join(outDir, "404.html"), notFoundHtml);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd());
  const basePath = env.VITE_BASE_PATH || "/";

  return {
  base: command === "build" ? basePath : "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    googleAnalyticsPlugin(env.VITE_GA_MEASUREMENT_ID),
    githubPagesSpaFallbackPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
};
});
