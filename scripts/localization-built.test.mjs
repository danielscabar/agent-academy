import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { docsDir, publishedPages } from "./localization-inventory.mjs";
import { recruitExperienceSwitcherEnabled } from "../docs/.vitepress/featureFlags.ts";

const dist = path.join(docsDir, ".vitepress", "dist");
const base = "/agent-academy/";

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(fullPath) : entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

test("built Portuguese pages have valid local links, media, anchors and deployment prefixes", () => {
  const portugueseDir = path.join(dist, "pt-br");
  assert.ok(fs.existsSync(portugueseDir), "Build the bilingual site first");
  const pages = htmlFiles(portugueseDir);
  const rewrites = {
    ...(recruitExperienceSwitcherEnabled ? {
      "recruit/index.md": "recruit/standard/index.md",
      "recruit/choose/index.md": "recruit/index.md",
    } : {}),
    "operative/index.md": "operative/standard/index.md",
    "operative/choose/index.md": "operative/index.md",
  };
  for (const source of publishedPages()) {
    if (source.includes("[slug]")) continue;
    const output = (rewrites[source] ?? source).replace(/\.md$/, ".html");
    assert.ok(fs.existsSync(path.join(portugueseDir, output)), `Missing built translation: ${source}`);
  }
  const issues = new Set();
  const documents = new Map();
  function document(file) {
    if (!documents.has(file)) documents.set(file, fs.readFileSync(file, "utf8"));
    return documents.get(file);
  }
  for (const page of pages) {
    const html = document(page);
    assert.match(html, /<html[^>]+lang="pt-BR"/, `Wrong HTML language: ${page}`);
    const pageUrl = new URL(base + path.relative(dist, page).replaceAll("\\", "/").replace(/index\.html$/, ""), "https://example.test");
    for (const element of html.matchAll(/<(?:img|source|video|audio)\b[^>]*>/g)) {
      for (const match of element[0].matchAll(/\b(?:src|poster)="([^"]*)"/g)) {
        const href = match[1].replaceAll("&amp;", "&");
        const target = new URL(href, pageUrl);
        if (target.origin !== pageUrl.origin) continue;
        if (!target.pathname.startsWith(base)) {
          issues.add(`${path.relative(dist, page)}: missing media deployment prefix: ${href}`);
          continue;
        }
        const file = path.join(dist, decodeURIComponent(target.pathname.slice(base.length)));
        if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
          issues.add(`${path.relative(dist, page)}: missing media: ${href}`);
        }
      }
    }
    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
      const href = match[1].replaceAll("&amp;", "&");
      const target = new URL(href, pageUrl);
      if (target.origin !== pageUrl.origin) continue;
      if (!target.pathname.startsWith(base)) {
        issues.add(`${path.relative(dist, page)}: missing deployment prefix: ${href}`);
        continue;
      }
      const relative = decodeURIComponent(target.pathname.slice(base.length));
      const destination = path.join(dist, relative);
      const file = [destination, `${destination}.html`, path.join(destination, "index.html")]
        .find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      if (!file) {
        issues.add(`${path.relative(dist, page)}: missing target: ${href}`);
        continue;
      }
      if (!relative.startsWith("pt-br/") && file.endsWith(".html")) {
        const counterpart = path.join(dist, "pt-br", path.relative(dist, file));
        const closing = html.indexOf("</a>", match.index);
        const anchorMarkup = html.slice(match.index, closing + 4);
        const label = anchorMarkup.replace(/<[^>]*>/g, "").trim();
        const languageSwitch = /\bclass="[^"]*\blanguage-switcher\b/.test(anchorMarkup);
        if (fs.existsSync(counterpart) && label !== "English" &&
            !languageSwitch && !/\bem ingl[eê]s\b/i.test(label)) {
          issues.add(`${path.relative(dist, page)}: untranslated navigation target: ${href}`);
        }
      }
      if (file.endsWith(".html") && target.hash) {
        const anchor = decodeURIComponent(target.hash.slice(1));
        if (!document(file).includes(`id="${anchor}"`) && !document(file).includes(`name="${anchor}"`)) {
          issues.add(`${path.relative(dist, page)}: missing anchor: ${href}`);
        }
      }
    }
  }
  assert.deepEqual([...issues], []);
});
