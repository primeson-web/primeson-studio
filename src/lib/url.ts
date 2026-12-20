// Ссылка с учётом базового пути сайта (/primeson-studio/ на GitHub Pages).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.replace(/^\//, '');
  return `${base}/${p}`;
}
