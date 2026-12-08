import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { fileURLToPath } from "node:url";

export const docsDir = fileURLToPath(new URL("../docs/", import.meta.url));
const excluded = new Set([
  ".vitepress", "public", "images", "assets", "source", "test-data", "skill",
  "node_modules", "pt-br", "operative-v2", "operative-nextgen",
  "commander-preview", "intelligence-officer",
]);

export function publishedPages(dir = docsDir) {
  const pages = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !excluded.has(entry.name)) {
      pages.push(...publishedPages(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const { data } = matter(fs.readFileSync(fullPath, "utf8"));
      if (data.hide === true || data.preview === true ||
          (typeof data.preview === "string" && data.preview.trim())) continue;
      pages.push(path.relative(docsDir, fullPath).replaceAll("\\", "/"));
    }
  }
  return pages.sort();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const file of publishedPages()) console.log(`${file} -> pt-br/${file}`);
}
