import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { localizedPath, translate, type SiteLocale } from "../localization";

export function useLocale() {
  const { lang } = useData();
  const locale = computed<SiteLocale>(() => lang.value === "pt-BR" ? "pt-BR" : "en");
  const isPortuguese = computed(() => locale.value === "pt-BR");
  const t = (text: string) => translate(text, locale.value);
  const link = (path: string) => withBase(localizedPath(path, locale.value));
  const missionLabel = (count: number) => isPortuguese.value
    ? `${count} ${count === 1 ? "missão" : "missões"}`
    : `${count} mission${count === 1 ? "" : "s"}`;
  return { locale, isPortuguese, t, link, missionLabel };
}
