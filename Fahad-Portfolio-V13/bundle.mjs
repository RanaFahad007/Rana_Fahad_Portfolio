import { build } from "esbuild";
import { cpSync, copyFileSync } from "node:fs";
cpSync("assets", "dist", { recursive: true });
copyFileSync(
  "node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
  "dist/montserrat.woff2",
);
await build({
  entryPoints: ["main.jsx"],
  bundle: true,
  minify: true,
  outfile: "dist/app.js",
  define: { "process.env.NODE_ENV": '"production"' },
});

// Render initial content for visitors and link preview crawlers.
import { readFileSync, writeFileSync, unlinkSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
await build({
  stdin: {
    contents: `
import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from './main.jsx';
export {items,normalize} from './Projects.jsx';
export const html=renderToString(<App/>);`,
    resolveDir: process.cwd(),
    loader: "jsx",
  },
  bundle: true,
  platform: "node",
  outfile: "./.render.cjs",
});
const { html, items, normalize } = (await import("./.render.cjs")).default;
unlinkSync("./.render.cjs");
const repos = JSON.parse(readFileSync("repositories.json", "utf8"));
const sample = {
  name: "test",
  owner: { login: "RanaFahad007" },
  private: false,
};
assert.equal(
  normalize([
    sample,
    { ...sample, private: true },
    { ...sample, owner: { login: "other" } },
  ]).length,
  1,
);
for (const item of items) {
  assert(existsSync("dist/" + item[6] + ".webp"), item[6]);
  assert(!item[5] || repos.some((r) => r.name === item[5]), item[5]);
}
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith("#"))
    assert(html.includes('id="' + url.slice(1) + '"'), url);
  else if (!url.includes(":")) assert(existsSync("dist/" + url), url);
}
for (const word of [
  "https://wa.me/923466072649",
  "tel:+923466072649",
  "mailto:ranafahad00789@gmail.com",
  "Clinic Management System",
  "KharchaSplit",
  "Apple Ahmad",
  "SplitTrack",
])
  assert(html.includes(word), word);
const page = readFileSync("assets/index.html", "utf8");
writeFileSync(
  "dist/index.html",
  page.replace(
    '<div id="root"></div>',
    () => '<div id="root">' + html + "</div>",
  ),
);
console.log(
  items.length,
  "projects,",
  repos.length,
  "repository records. Build checks passed.",
);
