import type { MarkdownRenderer } from "vitepress";

const labels: Record<string, string> = {
  NOTE: "NOTA", TIP: "DICA", IMPORTANT: "IMPORTANTE",
  WARNING: "AVISO", CAUTION: "CUIDADO", INFO: "INFORMAÇÃO",
  DANGER: "PERIGO", Details: "Detalhes",
};

export function localizationPlugin(md: MarkdownRenderer) {
  const fence = md.renderer.rules.fence;
  if (fence) {
    md.renderer.rules.fence = (tokens, index, options, env, renderer) => {
      const html = fence(tokens, index, options, env, renderer);
      return typeof env?.relativePath === "string" && env.relativePath.startsWith("pt-br/")
        ? html.replace('title="Copy Code"', 'title="Copiar código"')
        : html;
    };
  }
  md.core.ruler.push("localize_callouts", (state) => {
    if (typeof state.env.relativePath !== "string" || !state.env.relativePath.startsWith("pt-br/")) return;
    for (const token of state.tokens) {
      if (token.type === "github_alert_open" && token.meta &&
          typeof token.meta.title === "string" && labels[token.meta.title]) {
        token.meta.title = labels[token.meta.title];
      }
      if (token.type.startsWith("container_") && token.nesting === 1) {
        const kind = token.info.trim();
        const label = labels[kind.toUpperCase()] ?? (kind === "details" ? labels.Details : undefined);
        if (label) token.info = `${kind} ${label}`;
      }
    }
  });
}
