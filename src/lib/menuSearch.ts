import type { MenuItem } from "@/data/menu";
import { alcoholKindLabel, categoryDisplay, categoryLabel } from "@/data/menu";

export function normalizeSearchQuery(raw: string) {
  return raw.trim().replace(/\s+/g, " ").toLowerCase();
}

function haystack(item: MenuItem) {
  const parts = [
    item.name,
    item.description,
    item.badge,
    item.id,
    categoryLabel(item.category),
    categoryDisplay(item),
  ];
  if (item.category === "alcohol") {
    parts.push(alcoholKindLabel(item.details?.alcoholKind));
  }
  return parts.filter(Boolean).join(" ").toLowerCase();
}

/** True when every word in the query appears somewhere on the item. */
export function matchesMenuQuery(item: MenuItem, rawQuery: string) {
  const q = normalizeSearchQuery(rawQuery);
  if (!q) return true;
  const text = haystack(item);
  return q.split(" ").every((word) => text.includes(word));
}

export function scoreMenuMatch(item: MenuItem, rawQuery: string) {
  const q = normalizeSearchQuery(rawQuery);
  if (!q) return 0;
  const name = item.name.toLowerCase();
  const desc = (item.description || "").toLowerCase();
  let score = 0;
  if (name === q) score += 100;
  if (name.startsWith(q)) score += 40;
  if (name.includes(q)) score += 25;
  if (desc.includes(q)) score += 8;
  for (const word of q.split(" ")) {
    if (name.includes(word)) score += 6;
    if (desc.includes(word)) score += 2;
  }
  return score;
}

export function searchMenuItems(items: MenuItem[], rawQuery: string) {
  const q = normalizeSearchQuery(rawQuery);
  if (!q) return items;
  return items
    .filter((item) => matchesMenuQuery(item, q))
    .sort(
      (a, b) =>
        scoreMenuMatch(b, q) - scoreMenuMatch(a, q) ||
        a.name.localeCompare(b.name),
    );
}
