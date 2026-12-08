"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import CatalogPagination from "@/components/CatalogPagination";
import CatalogSearchHeader from "@/components/CatalogSearchHeader";
import ProductCard from "@/components/ProductCard";
import { useMenu } from "@/components/MenuProvider";
import { ALCOHOL_KINDS, normalizeAlcoholKind } from "@/data/menu";
import { useCatalogSearch } from "@/hooks/useCatalogSearch";
import { usePagedItems } from "@/hooks/usePagedItems";
import { CATALOG_PAGE_SIZE } from "@/lib/pagination";

const FILTERS = [{ id: "all", label: "All" }, ...ALCOHOL_KINDS] as const;

function AlcoholGrid() {
  const { alcohol, loading } = useMenu();
  const [kind, setKind] = useState<(typeof FILTERS)[number]["id"]>("all");
  const { q, filtered: searched } = useCatalogSearch(alcohol);

  const visible = useMemo(() => {
    if (kind === "all") return searched;
    return searched.filter(
      (item) =>
        (normalizeAlcoholKind(item.details?.alcoholKind) || "other") === kind,
    );
  }, [searched, kind]);

  const paged = usePagedItems(visible, CATALOG_PAGE_SIZE, `${kind}|${q}`);

  return (
    <>
      <p className="rounded-2xl bg-white px-4 py-3 text-sm text-pam-ink ring-1 ring-pam-border">
        Wine, champagne, beer, and other alcohol are for guests 18 and over.
        Soft drinks, juice, and water are on the{" "}
        <Link href="/drinks" className="font-bold text-pam-red underline">
          Drinks
        </Link>{" "}
        page.
      </p>

      <div className="mt-5">
        <CatalogSearchHeader
          q={q}
          count={visible.length}
          emptyLabel={
            alcohol.length ? `${alcohol.length} wine & bar items` : "Wine & bar"
          }
          placeholder="Search wine, beer, champagne…"
          clearHref="/bar"
        />
      </div>

      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {FILTERS.map((filter) => {
          const count =
            filter.id === "all"
              ? searched.length
              : searched.filter(
                  (item) =>
                    (normalizeAlcoholKind(item.details?.alcoholKind) ||
                      "other") === filter.id,
                ).length;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setKind(filter.id)}
              className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold transition ${
                kind === filter.id
                  ? "bg-pam-red text-white"
                  : "bg-white text-pam-muted ring-1 ring-pam-border"
              }`}
            >
              {filter.label}
              <span className="ml-1 opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      {loading && !alcohol.length ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {paged.items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
          <CatalogPagination
            page={paged.page}
            pageCount={paged.pageCount}
            total={paged.total}
            start={paged.start}
            end={paged.end}
            onChange={paged.setPage}
          />
        </>
      )}
      {!loading && !visible.length && (
        <p className="py-16 text-center text-pam-muted">
          {q
            ? "No wine or alcohol matches your search."
            : alcohol.length
              ? "Nothing in this group yet."
              : "No wine or alcohol on the menu right now."}
        </p>
      )}
    </>
  );
}

export default function AlcoholCatalog() {
  return (
    <section className="bg-pam-warm py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 md:px-8">
        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
                />
              ))}
            </div>
          }
        >
          <AlcoholGrid />
        </Suspense>
      </div>
    </section>
  );
}
