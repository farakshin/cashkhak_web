export function withBase(path: string) {
  const base = import.meta.env.BASE_URL === "/" ? "" : import.meta.env.BASE_URL.replace(/\/$/, "");
  const target = path.startsWith("/") ? path : `/${path}`;
  // Pages serves the physical .html files. Nginx also resolves short routes.
  return base ? base + target : target.replace(/\.html$/, "");
}
