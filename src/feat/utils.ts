export function highlight(cfg: string): string {
  return cfg
    .split("\n")
    .map((line) =>
      line.replace(/^(bind|alias)\b/, '<span class="kw">$1</span>'),
    )
    .join("\n");
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}
