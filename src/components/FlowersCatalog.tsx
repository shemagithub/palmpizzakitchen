"use client";

import { Suspense } from "react";
import CatalogPagination from "@/components/CatalogPagination";
import CatalogSearchHeader from "@/components/CatalogSearchHeader";
import ProductCard from "@/components/ProductCard";
import { useMenu } from "@/components/MenuProvider";
import { useCatalogSearch } from "@/hooks/useCatalogSearch";
import { usePagedItems } from "@/hooks/usePagedItems";
import { CATALOG_PAGE_SIZE } from "@/lib/pagination";

function FlowersGrid() {
  const { flowers, loading } = useMenu();
  const { q, filtered } = useCatalogSearch(flowers);
  const paged = usePagedItems(filtered, CATALOG_PAGE_SIZE, q);

  return (
    <>
      <p className="mb-4 text-sm text-pam-muted sm:mb-5">
        Choose a bouquet, add it to your order, and we deliver it with your
        food. Prices run from 10,000 RWF for white roses to 70,000 RWF for the
        grand red rose bouquet.
      </p>
      <CatalogSearchHeader
        q={q}
        count={filtered.length}
        emptyLabel={flowers.length ? `${flowers.length} bouquets` : "Bouquets"}
        placeholder="Search flowers…"
        clearHref="/flowers"
      />
      {loading && !flowers.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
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
      {!loading && !filtered.length && (
        <p className="py-16 text-center text-pam-muted">
          {q
            ? "No flowers match your search."
            : "No flowers on the menu right now."}
        </p>
      )}
    </>
  );
}

export default function FlowersCatalog() {
  return (
    <section className="bg-pam-warm py-8 md:py-14">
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
          <FlowersGrid />
        </Suspense>
      </div>
    </section>
  );
}
