// Post-build step (see the "build" script): injects the server-rendered landing
// page into dist/index.html. dist/404.html, which serves every other route on
// GitHub Pages, is copied earlier by vite.config.ts and keeps an empty root.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const ssrDir = path.resolve("dist-ssr");
const indexPath = path.resolve("dist/index.html");
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(ssrDir, "prerender.js")).href);

const html = readFileSync(indexPath, "utf8");
if (!html.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

writeFileSync(indexPath, html.replace(placeholder, () => `<div id="root">${render()}</div>`));
rmSync(ssrDir, { recursive: true, force: true });
console.log("prerender: injected landing page into dist/index.html");
