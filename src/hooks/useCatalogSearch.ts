"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { MenuItem } from "@/data/menu";
import { matchesMenuQuery, normalizeSearchQuery } from "@/lib/menuSearch";

export function useCatalogSearch(items: MenuItem[]) {
  const searchParams = useSearchParams();
  const q = normalizeSearchQuery(searchParams.get("q") || "");
  const filtered = useMemo(
    () => (q ? items.filter((item) => matchesMenuQuery(item, q)) : items),
    [items, q],
  );
  return { q, filtered };
}
