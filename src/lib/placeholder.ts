export function generatePlaceholder(title: string, width = 1600, height = 1000): string {
  const colors = [
    { bg: "#2D2D2D", fg: "#FAF8F4" },
    { bg: "#1a1a2e", fg: "#e0e0e0" },
    { bg: "#2d3436", fg: "#dfe6e9" },
    { bg: "#1e272e", fg: "#d2dae2" },
  ];
  const hash = title.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const color = colors[hash % colors.length];
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect fill="${color.bg}" width="${width}" height="${height}"/><text fill="${color.fg}" font-family="serif" font-size="48" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">${title}</text></svg>`
  )}`;
}
