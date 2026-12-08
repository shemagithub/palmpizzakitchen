"use client";

import { Suspense } from "react";
import CatalogPagination from "@/components/CatalogPagination";
import CatalogSearchHeader from "@/components/CatalogSearchHeader";
import ProductCard from "@/components/ProductCard";
import { useMenu } from "@/components/MenuProvider";
import { useCatalogSearch } from "@/hooks/useCatalogSearch";
import { usePagedItems } from "@/hooks/usePagedItems";
import { CATALOG_PAGE_SIZE } from "@/lib/pagination";

function CombosGrid() {
  const { combos, loading } = useMenu();
  const { q, filtered } = useCatalogSearch(combos);
  const paged = usePagedItems(filtered, CATALOG_PAGE_SIZE, q);

  return (
    <>
      <CatalogSearchHeader
        q={q}
        count={filtered.length}
        emptyLabel={combos.length ? `${combos.length} combos` : "Combos"}
        placeholder="Search combos…"
        clearHref="/combos"
      />
      {loading && !combos.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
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
          {q ? "No combos match your search." : "No combos available."}
        </p>
      )}
    </>
  );
}

export default function CombosCatalog() {
  return (
    <section className="bg-pam-warm py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 md:px-8">
        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
                />
              ))}
            </div>
          }
        >
          <CombosGrid />
        </Suspense>
      </div>
    </section>
  );
}
