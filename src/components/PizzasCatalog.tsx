"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CatalogPagination from "@/components/CatalogPagination";
import CategoryTabs from "@/components/CategoryTabs";
import MenuSearchBar from "@/components/MenuSearchBar";
import ProductCard from "@/components/ProductCard";
import { useMenu } from "@/components/MenuProvider";
import { CATEGORIES } from "@/data/menu";
import { usePagedItems } from "@/hooks/usePagedItems";
import { matchesMenuQuery, normalizeSearchQuery } from "@/lib/menuSearch";
import { CATALOG_PAGE_SIZE } from "@/lib/pagination";

function PizzaGrid() {
  const searchParams = useSearchParams();
  const category = (searchParams.get("category") || "").toLowerCase();
  const q = normalizeSearchQuery(searchParams.get("q") || "");
  const { pizzas, loading } = useMenu();
  const selected = CATEGORIES.find((cat) => cat.slug === category);

  const filtered = useMemo(() => {
    let list = category
      ? pizzas.filter((p) => String(p.category).toLowerCase() === category)
      : pizzas;
    if (q) list = list.filter((p) => matchesMenuQuery(p, q));
    return list;
  }, [pizzas, category, q]);

  const paged = usePagedItems(
    filtered,
    CATALOG_PAGE_SIZE,
    `${category}|${q}`,
  );

  if (loading && !pizzas.length) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <MenuSearchBar
        mode="local"
        placeholder="Search pizzas on this page…"
        className="mb-4 w-full"
        showSubmit
        submitLabel="Filter"
      />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm text-pam-muted">
        <p>
          {selected ? selected.title : "All pizzas"}
          {filtered.length ? ` · ${filtered.length}` : ""}
          {q ? (
            <>
              {" "}
              · matching{" "}
              <span className="font-bold text-pam-ink">“{q}”</span>
            </>
          ) : null}
        </p>
        {q ? (
          <Link
            href={category ? `/pizzas?category=${encodeURIComponent(category)}` : "/pizzas"}
            className="font-bold text-pam-red underline"
          >
            Clear search
          </Link>
        ) : (
          <Link href="/search" className="font-bold text-pam-ink underline">
            Search whole menu
          </Link>
        )}
      </div>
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
      {filtered.length === 0 && (
        <p className="py-16 text-center text-pam-muted">
          {q
            ? "No pizzas match your search."
            : selected
              ? `No ${selected.title.toLowerCase()} on the menu right now.`
              : "No pizzas on the menu right now."}
        </p>
      )}
    </>
  );
}

export default function PizzasCatalog() {
  return (
    <section className="bg-pam-warm py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 md:px-8">
        <Suspense
          fallback={<div className="mb-8 h-10 border-b border-pam-border" />}
        >
          <CategoryTabs categories={CATEGORIES} />
        </Suspense>
        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
                />
              ))}
            </div>
          }
        >
          <PizzaGrid />
        </Suspense>
      </div>
    </section>
  );
}
