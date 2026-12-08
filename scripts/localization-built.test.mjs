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

test("Pages publishes only Portuguese content with valid links, anchors and media", () => {
  const portugueseDir = path.join(dist, "pt-br");
  assert.ok(fs.existsSync(portugueseDir), "Build the Portuguese site first");
  const pages = htmlFiles(dist);
  const outsidePortuguese = pages.filter(page => !page.startsWith(portugueseDir + path.sep));
  assert.deepEqual(outsidePortuguese.map(page => path.relative(dist, page)).sort(), ["404.html", "index.html"]);
  const root = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  assert.match(root, /<meta\b(?=[^>]*http-equiv="refresh")(?=[^>]*content="0; url=\.\/pt-br\/")[^>]*>/);
  assert.match(root, /<a\b[^>]*href="\/agent-academy\/pt-br\/"[^>]*>Acessar a Agent Academy<\/a>/);
  const notFound = fs.readFileSync(path.join(dist, "404.html"), "utf8");
  assert.match(notFound, /PÁGINA NÃO ENCONTRADA/);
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
    assert.doesNotMatch(html, /\bclass="[^"]*\b(?:language-switcher|VPNavBarTranslations|VPNavScreenTranslations)\b/, `Language switcher: ${page}`);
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
