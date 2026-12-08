"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CatalogPagination from "@/components/CatalogPagination";
import MenuSearchBar from "@/components/MenuSearchBar";
import ProductCard from "@/components/ProductCard";
import { useMenu } from "@/components/MenuProvider";
import { categoryPage, type MenuItem } from "@/data/menu";
import { usePagedItems } from "@/hooks/usePagedItems";
import { CATALOG_PAGE_SIZE } from "@/lib/pagination";
import { normalizeSearchQuery, searchMenuItems } from "@/lib/menuSearch";

function groupBySection(items: MenuItem[]) {
  const order = [
    "pizza",
    "burger",
    "side",
    "combo",
    "drink",
    "fruit",
    "alcohol",
    "flower",
  ] as const;
  const buckets: Record<(typeof order)[number], MenuItem[]> = {
    pizza: [],
    burger: [],
    side: [],
    combo: [],
    drink: [],
    fruit: [],
    alcohol: [],
    flower: [],
  };
  for (const item of items) {
    if (
      item.category === "classic" ||
      item.category === "cheese" ||
      item.category === "veggie" ||
      item.category === "meat" ||
      item.category === "special"
    ) {
      buckets.pizza.push(item);
    } else if (item.category in buckets) {
      buckets[item.category as Exclude<(typeof order)[number], "pizza">].push(
        item,
      );
    }
  }
  const labels: Record<(typeof order)[number], string> = {
    pizza: "Pizzas",
    burger: "Burgers",
    side: "Sides",
    combo: "Combos",
    drink: "Drinks",
    fruit: "Fruit parts",
    alcohol: "Wine & bar",
    flower: "Flowers",
  };
  return order
    .filter((key) => buckets[key].length)
    .map((key) => ({
      key,
      label: labels[key],
      path: key === "pizza" ? "/pizzas" : categoryPage(key as MenuItem["category"]).path,
      items: buckets[key],
    }));
}

function SearchBody() {
  const searchParams = useSearchParams();
  const q = normalizeSearchQuery(searchParams.get("q") || "");
  const { items, loading } = useMenu();

  const matches = useMemo(
    () => (q ? searchMenuItems(items, q) : []),
    [items, q],
  );
  const groups = useMemo(() => groupBySection(matches), [matches]);
  const paged = usePagedItems(matches, CATALOG_PAGE_SIZE, q);

  return (
    <section className="bg-pam-warm py-8 md:py-14">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 md:px-8">
        <MenuSearchBar
          mode="global"
          showSubmit
          placeholder="Search pizza, flowers, drinks, wine…"
          className="mb-6 w-full"
        />

        {!q ? (
          <div className="rounded-3xl bg-white px-5 py-8 ring-1 ring-pam-border sm:px-8">
            <h2 className="font-[family-name:var(--font-oswald)] text-2xl text-pam-ink">
              Search the full menu
            </h2>
            <p className="mt-2 max-w-xl text-sm text-pam-muted">
              Type a name or word — pizza, bouquet, wine, burger, fruit — then
              press Search. Results cover every live item in the shop.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: "Pizzas", href: "/pizzas" },
                { label: "Flowers", href: "/flowers" },
                { label: "Wine & bar", href: "/bar" },
                { label: "Burgers", href: "/burgers" },
                { label: "Drinks", href: "/drinks" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full bg-pam-sand px-3.5 py-2 text-sm font-bold text-pam-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ) : loading && !items.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] animate-pulse rounded-3xl bg-pam-sand"
              />
            ))}
          </div>
        ) : matches.length ? (
          <>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm text-pam-muted">
                  {matches.length} result{matches.length === 1 ? "" : "s"} for{" "}
                  <span className="font-bold text-pam-ink">“{q}”</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {groups.map((group) => (
                    <span
                      key={group.key}
                      className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-pam-ink ring-1 ring-pam-border"
                    >
                      {group.label} · {group.items.length}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/search"
                className="text-sm font-bold text-pam-red underline"
              >
                Clear search
              </Link>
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
          </>
        ) : (
          <div className="rounded-3xl bg-white px-5 py-10 text-center ring-1 ring-pam-border sm:px-8">
            <p className="font-[family-name:var(--font-oswald)] text-2xl text-pam-ink">
              No matches for “{q}”
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-pam-muted">
              Try a shorter word, check the spelling, or browse a category
              below.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link
                href="/search"
                className="rounded-full bg-pam-red px-4 py-2.5 text-sm font-bold text-white"
              >
                Clear search
              </Link>
              <Link
                href="/pizzas"
                className="rounded-full bg-pam-sand px-4 py-2.5 text-sm font-bold text-pam-ink"
              >
                Browse pizzas
              </Link>
              <Link
                href="/flowers"
                className="rounded-full bg-pam-sand px-4 py-2.5 text-sm font-bold text-pam-ink"
              >
                Browse flowers
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function SearchCatalog() {
  return (
    <Suspense
      fallback={
        <section className="bg-pam-warm py-8 md:py-14">
          <div className="mx-auto max-w-[1600px] px-3 sm:px-5 md:px-8">
            <div className="h-12 max-w-2xl animate-pulse rounded-full bg-pam-sand" />
          </div>
        </section>
      }
    >
      <SearchBody />
    </Suspense>
  );
}
