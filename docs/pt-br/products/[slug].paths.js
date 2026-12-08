import { readFileSync } from "node:fs";

export default {
  paths() {
    const entries = JSON.parse(readFileSync(new URL("../../.vitepress/data/products.json", import.meta.url), "utf8"));
    return entries.map(({ slug, label }) => ({ params: { slug, label } }));
  },
};
