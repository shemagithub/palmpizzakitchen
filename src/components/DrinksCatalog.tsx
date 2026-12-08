"use client";

import { Suspense } from "react";
import Link from "next/link";
import CatalogPagination from "@/components/CatalogPagination";
import CatalogSearchHeader from "@/components/CatalogSearchHeader";
import ProductCard from "@/components/ProductCard";
import { useMenu } from "@/components/MenuProvider";
import { useCatalogSearch } from "@/hooks/useCatalogSearch";
import { usePagedItems } from "@/hooks/usePagedItems";
import { CATALOG_PAGE_SIZE } from "@/lib/pagination";

function DrinksGrid() {
  const { drinks, loading } = useMenu();
  const { q, filtered } = useCatalogSearch(drinks);
  const paged = usePagedItems(filtered, CATALOG_PAGE_SIZE, q);

  return (
    <>
      <p className="mb-5 text-sm text-pam-muted">
        Sodas, juice, and water. Wine, champagne, and beer are on{" "}
        <Link href="/bar" className="font-bold text-pam-ink underline">
          Wine & bar
        </Link>
        .
      </p>
      <CatalogSearchHeader
        q={q}
        count={filtered.length}
        emptyLabel={drinks.length ? `${drinks.length} drinks` : "Drinks"}
        placeholder="Search soft drinks…"
        clearHref="/drinks"
      />
      {loading && !drinks.length ? (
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
          {q ? "No drinks match your search." : "No drinks available."}
        </p>
      )}
    </>
  );
}

export default function DrinksCatalog() {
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
          <DrinksGrid />
        </Suspense>
      </div>
    </section>
  );
}
