import { readFileSync } from "node:fs";
import { translate } from "../../.vitepress/localization";

export default {
  paths() {
    const entries = JSON.parse(readFileSync(new URL("../../.vitepress/data/industries.json", import.meta.url), "utf8"));
    return entries.map(({ slug, label }) => ({ params: { slug, label: translate(label, "pt-BR") } }));
  },
};
