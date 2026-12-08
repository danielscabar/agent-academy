import type { UserConfig } from "vitepress";
import { localizedPath, translate } from "./localization";

function localizeItems<T extends object>(items: T[]): T[] {
  return items.map((item) => {
    const text = "text" in item && typeof item.text === "string" ? item.text : undefined;
    const link = "link" in item && typeof item.link === "string" ? item.link : undefined;
    return {
      ...item,
      ...(text ? { text: translate(text, "pt-BR") } : {}),
      ...(link ? { link: localizedPath(link, "pt-BR") } : {}),
      ...("items" in item && Array.isArray(item.items) ? { items: localizeItems(item.items) } : {}),
    };
  });
}

export function portugueseTheme(theme: NonNullable<UserConfig["themeConfig"]>): UserConfig["themeConfig"] {
  return {
    nav: localizeItems(theme.nav ?? []),
    sidebar: Array.isArray(theme.sidebar) ? localizeItems(theme.sidebar) : undefined,
    outline: { label: "Nesta página" },
    docFooter: { prev: "Página anterior", next: "Próxima página" },
    lastUpdated: { text: "Última atualização" },
    sidebarMenuLabel: "Menu",
    returnToTopLabel: "Voltar ao topo",
    skipToContentLabel: "Pular para o conteúdo",
    darkModeSwitchLabel: "Aparência",
    lightModeSwitchTitle: "Mudar para o tema claro",
    darkModeSwitchTitle: "Mudar para o tema escuro",
    notFound: {
      title: "PÁGINA NÃO ENCONTRADA",
      quote: "Esta página não está disponível neste site.",
      link: "/pt-br/",
      linkLabel: "Ir para a página inicial",
      linkText: "Voltar ao início",
    },
  };
}

export const searchTranslations = {
  button: { buttonText: "Buscar", buttonAriaLabel: "Buscar no site" },
  modal: {
    displayDetails: "Exibir detalhes",
    resetButtonTitle: "Limpar busca",
    backButtonTitle: "Fechar busca",
    noResultsText: "Nenhum resultado para",
    footer: {
      selectText: "para selecionar",
      navigateText: "para navegar",
      closeText: "para fechar",
      selectKeyAriaLabel: "Enter",
      navigateUpKeyAriaLabel: "Seta para cima",
      navigateDownKeyAriaLabel: "Seta para baixo",
      closeKeyAriaLabel: "Escape",
    },
  },
};
