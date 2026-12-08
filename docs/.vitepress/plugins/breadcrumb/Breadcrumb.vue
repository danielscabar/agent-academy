<template>
  <nav class="breadcrumb" :aria-label="t('Breadcrumb')">
    <ol>
      <li v-for="(crumb, i) in crumbs" :key="i">
        <span v-if="i > 0" class="breadcrumb-sep" aria-hidden="true">/</span>
        <a v-if="crumb.href" :href="crumb.href" class="breadcrumb-link">{{ crumb.label }}</a>
        <span v-else class="breadcrumb-current" aria-current="page">{{ crumb.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useLocale } from "../../theme/useLocale";

const { t, link } = useLocale();

const props = defineProps<{
  section: "products" | "tags" | "industries";
  label?: string;
}>();

const SECTION_MAP: Record<string, string> = {
  products: "Products",
  tags: "Tags",
  industries: "Industries",
};
const sectionLabel = computed(() => t(SECTION_MAP[props.section] ?? props.section));
const sectionHref = computed(() => link(`/${props.section}/`));

const crumbs = computed(() => props.label
  ? [
      { label: t("Home"), href: link("/") },
      { label: sectionLabel.value, href: sectionHref.value },
      { label: props.label },
    ]
  : [
      { label: t("Home"), href: link("/") },
      { label: sectionLabel.value },
    ]);
</script>

<style scoped>
.breadcrumb {
  margin-bottom: 1.25rem;
}

.breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.85rem;
  line-height: 1.5;
}

.breadcrumb li {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.breadcrumb-sep {
  color: var(--vp-c-text-3);
}

.breadcrumb-link {
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.15s;
}

.breadcrumb-link:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

.breadcrumb-current {
  color: var(--vp-c-text-1);
  font-weight: 500;
}
</style>
