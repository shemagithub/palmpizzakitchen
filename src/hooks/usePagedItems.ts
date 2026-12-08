"use client";

import { useEffect, useMemo, useState } from "react";
import { clampPage, slicePage } from "@/lib/pagination";

export function usePagedItems<T>(
  items: T[],
  pageSize: number,
  resetKey = "",
) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [resetKey]);

  useEffect(() => {
    setPage((current) => clampPage(current, items.length, pageSize));
  }, [items.length, pageSize]);

  const paged = useMemo(
    () => slicePage(items, page, pageSize),
    [items, page, pageSize],
  );

  return {
    ...paged,
    setPage: (next: number) =>
      setPage(clampPage(next, items.length, pageSize)),
  };
}
