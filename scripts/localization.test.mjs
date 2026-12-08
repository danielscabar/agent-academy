import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createServer } from "vite";
import { createMarkdownRenderer } from "vitepress";
import { parse as parseVue, babelParse } from "vue/compiler-sfc";
import matter from "gray-matter";
import { publishedPages, docsDir } from "./localization-inventory.mjs";
import { languageTarget, localizedPath, translate, portuguese } from "../docs/.vitepress/localization.ts";

test("locale links preserve excluded originals, rewritten routes and external URLs", () => {
  assert.equal(localizedPath("/recruit/standard/", "pt-BR"), "/pt-br/recruit/standard/");
  assert.equal(localizedPath("/operative-nextgen/01-get-started/", "pt-BR"), "/operative-nextgen/01-get-started/");
  assert.equal(localizedPath("https://learn.microsoft.com/", "pt-BR"), "https://learn.microsoft.com/");
  assert.equal(localizedPath("//example.com/", "pt-BR"), "//example.com/");
  assert.equal(localizedPath("/pt-br/recruit/", "pt-BR"), "/pt-br/recruit/");
  assert.equal(localizedPath("/tags/mcp/", "pt-BR"), "/pt-br/tags/mcp");
  assert.equal(localizedPath("/products/azure/", "en"), "/products/azure");
  assert.equal(localizedPath("/pt-br/industries/hr/#missions", "pt-BR"), "/pt-br/industries/hr#missions");
  assert.equal(localizedPath("/tags/", "pt-BR"), "/pt-br/tags/");
  assert.equal(languageTarget("pt-br/operative/standard/index.md", "en"), "/operative/standard/");
  assert.equal(languageTarget("recruit/standard/index.md", "pt-BR"), "/pt-br/recruit/standard/");
  assert.equal(languageTarget("commander-preview/index.md", "pt-BR"), "/pt-br/");
  assert.equal(languageTarget("cowork-collective/launch-control/assets/sample-files/project-sources/audience-research.md", "pt-BR"), "/pt-br/");
  assert.equal(languageTarget("index.md", "pt-BR"), "/pt-br/");
  assert.equal(translate("Home", "en"), "Home");
  assert.equal(translate("Home", "pt-BR"), "Início");
});

test("event and video descriptions have explicit Portuguese messages", () => {
  const missing = new Set();
  for (const component of ["SessionSchedule", "VideoLibrary", "WorkshopsPage", "WorkshopSchedule", "HackathonPrizes"]) {
    const file = path.join(docsDir, ".vitepress", "theme", "components", `${component}.vue`);
    const { descriptor } = parseVue(readFileSync(file, "utf8"));
    const ast = babelParse(descriptor.scriptSetup.content, { sourceType: "module", plugins: ["typescript"] });
    const fields = new Set(["title", "description", "desc", "bio", "published", "linkText", "prize", "label"]);
    const officialNames = new Set(["Recruit", "Operative", "Special Ops", "Cowork Collective", "Agent Academy Live"]);
    function visit(node) {
      if (!node || typeof node !== "object") return;
      if (node.type === "ObjectProperty" && fields.has(node.key.name ?? node.key.value) && node.value.type === "StringLiteral") {
        if (!officialNames.has(node.value.value) && !Object.hasOwn(portuguese, node.value.value)) missing.add(`${component}: ${node.value.value}`);
      }
      for (const value of Object.values(node)) {
        if (Array.isArray(value)) value.forEach(visit);
        else if (value && typeof value === "object") visit(value);
      }
    }
    visit(ast);
  }
  assert.deepEqual([...missing], []);
});

test("every published page has a real Portuguese translation with compatible metadata and downloads", () => {
  const issues = [];
  for (const file of publishedPages()) {
    const original = matter(readFileSync(path.join(docsDir, file), "utf8"));
    const translatedPath = path.join(docsDir, "pt-br", file);
    if (!existsSync(translatedPath)) {
      issues.push(`Missing translation: ${file}`);
      continue;
    }
    const translated = matter(readFileSync(translatedPath, "utf8"));
    if (!file.includes("[slug]") && original.content.trim() === translated.content.trim()) {
      issues.push(`Untranslated page: ${file}`);
    }
    const anchors = (content) => new Set([...content.matchAll(/\{#([^}]+)\}/g)].map((match) => match[1]));
    const translatedAnchors = anchors(translated.content);
    for (const anchor of anchors(original.content)) {
      if (!translatedAnchors.has(anchor)) issues.push(`Missing original anchor #${anchor}: ${file}`);
    }
    for (const key of ["difficulty", "time", "tags", "products", "industries", "harness", "credits", "created-date", "last-edited-date"]) {
      try {
        assert.deepEqual(translated.data[key], original.data[key]);
      } catch {
        issues.push(`Changed technical metadata ${key}: ${file}`);
      }
    }
    const downloads = (content) => [...content.matchAll(/<download-files\b[^>]*\spath=["']([^"']+)["']/g)]
      .map((match) => match[1]).sort();
    try {
      assert.deepEqual(downloads(translated.content), downloads(original.content));
    } catch {
      issues.push(`Changed download sources: ${file}`);
    }
    const executableLanguages = new Set([
      "json", "yaml", "yml", "js", "javascript", "ts", "typescript", "python",
      "py", "powershell", "ps1", "powerfx", "csharp", "cs", "bash", "sh",
      "sql", "xml", "html", "css", "bicep",
    ]);
    const examples = (content) => [...content.replaceAll("\r\n", "\n").matchAll(/^([ \t]*)```([^\n]*)\n([\s\S]*?)^\1```[ \t]*$/gm)]
      .filter((match) => executableLanguages.has(match[2].trim().toLowerCase()))
      .map((match) => match[3]);
    try {
      assert.deepEqual(examples(translated.content), examples(original.content));
    } catch {
      issues.push(`Changed executable examples: ${file}`);
    }
  }
  assert.deepEqual(issues, []);
});

test("mission loading separates locales and retains original shared badges", async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), "academy-locales-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [prefix, title] of [["", "English mission"], ["pt-br/", "Missão em português"]]) {
    const dir = path.join(root, prefix, "special-ops", "example");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.md"), `---\nbadge: /special-ops/example/badge.png\ntags: [mcp]\n---\n# ${title}\n`);
  }
  const server = await createServer({ configFile: false, server: { middlewareMode: true } });
  t.after(() => server.close());
  const { loadMissions } = await server.ssrLoadModule("/docs/.vitepress/plugins/missions/index.ts");
  const { localizationPlugin } = await server.ssrLoadModule("/docs/.vitepress/plugins/localization/index.ts");
  const md = await createMarkdownRenderer(docsDir, { config: (renderer) => renderer.use(localizationPlugin) });
  const note = "> [!NOTE]\n> Example\n";
  assert.match(md.render(note, { relativePath: "pt-br/index.md" }), />NOTA</);
  assert.match(md.render(note, { relativePath: "index.md" }), />NOTE</);
  assert.match(md.render("::: tip Custom title\nExample\n:::", { relativePath: "pt-br/index.md" }), />Custom title</);
  assert.match(md.render("```text\nExample\n```", { relativePath: "pt-br/index.md" }), /title="Copiar código"/);
  const english = loadMissions(root);
  const portuguese = loadMissions(root, "pt-BR");
  assert.equal(english.length, 1);
  assert.equal(portuguese.length, 1);
  assert.equal(english[0].title, "English mission");
  assert.equal(portuguese[0].title, "Missão em português");
  assert.equal(english[0].locale, "en");
  assert.equal(portuguese[0].locale, "pt-BR");
  assert.equal(portuguese[0].url, "/pt-br/special-ops/example/");
  assert.equal(portuguese[0].badge, english[0].badge);
  assert.equal(portuguese[0].badge, "/special-ops/example/badge.png");
});
