<script setup lang="ts">
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { languageTarget } from "../../localization";
import { useLocale } from "../useLocale";

const { page, hash } = useData();
const { isPortuguese } = useLocale();
const target = computed(() => languageTarget(
  page.value.relativePath,
  isPortuguese.value ? "en" : "pt-BR",
));
const homeOnly = computed(() => !isPortuguese.value &&
  target.value === "/pt-br/" && page.value.relativePath !== "index.md");
const href = computed(() => withBase(target.value) +
  (target.value === "/pt-br/" && page.value.relativePath !== "index.md" ? "" : hash.value));
</script>

<template>
  <a
    class="language-switcher"
    :href="href"
    :lang="isPortuguese ? 'en' : 'pt-BR'"
    :hreflang="isPortuguese ? 'en' : 'pt-BR'"
    :aria-label="isPortuguese ? 'Read in English' : homeOnly ? 'Página inicial em português do Brasil' : 'Ler em português do Brasil'"
  >
    <span class="language-switcher-label">{{ isPortuguese ? "English" : homeOnly ? "Português do Brasil (início)" : "Português do Brasil" }}</span>
    <span class="language-switcher-short" aria-hidden="true">{{ isPortuguese ? "EN" : "PT-BR" }}</span>
  </a>
</template>

<style>
.VPNavBarTranslations,
.VPNavScreenTranslations {
  display: none;
}

.language-switcher {
  display: inline-flex;
  align-items: center;
  margin: 0 1rem;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}
.language-switcher:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
.language-switcher-short {
  display: none;
}
@media (max-width: 639px) {
  .language-switcher-label {
    display: none;
  }
  .language-switcher-short {
    display: inline;
  }
  .language-switcher {
    margin: 0 0.5rem;
  }
}
</style>
