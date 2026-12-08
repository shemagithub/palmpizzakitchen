export const CATALOG_PAGE_SIZE = 8;
export const ADMIN_PAGE_SIZE = 12;

export function pageCount(total: number, pageSize: number) {
  if (total <= 0) return 1;
  return Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
}

export function clampPage(page: number, total: number, pageSize: number) {
  const pages = pageCount(total, pageSize);
  const next = Math.floor(Number(page) || 1);
  if (next < 1) return 1;
  if (next > pages) return pages;
  return next;
}

export function slicePage<T>(items: T[], page: number, pageSize: number) {
  const safe = clampPage(page, items.length, pageSize);
  const size = Math.max(1, pageSize);
  const start = (safe - 1) * size;
  return {
    page: safe,
    pageCount: pageCount(items.length, size),
    items: items.slice(start, start + size),
    start: items.length ? start + 1 : 0,
    end: Math.min(start + size, items.length),
    total: items.length,
  };
}

export function pageNumbers(page: number, pages: number): Array<number | "…"> {
  if (pages <= 7) {
    return Array.from({ length: pages }, (_, i) => i + 1);
  }
  const set = new Set<number>([1, pages, page, page - 1, page + 1]);
  if (page <= 3) {
    set.add(2);
    set.add(3);
    set.add(4);
  }
  if (page >= pages - 2) {
    set.add(pages - 1);
    set.add(pages - 2);
    set.add(pages - 3);
  }
  const sorted = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const out: Array<number | "…"> = [];
  for (const n of sorted) {
    const last = out[out.length - 1];
    if (typeof last === "number" && n - last > 1) out.push("…");
    out.push(n);
  }
  return out;
}
