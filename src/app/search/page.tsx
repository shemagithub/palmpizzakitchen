import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SearchCatalog from "@/components/SearchCatalog";
import { publicPageMeta } from "@/lib/seo";

export const metadata: Metadata = publicPageMeta(
  "Search the menu",
  "Search Palm Pizza Kitchen for pizzas, burgers, sides, drinks, wine, fruit parts, flowers, and combos in Kigali.",
  "/search",
);

export default function SearchPage() {
  return (
    <>
      <PageHero
        title="Search"
        subtitle="Find anything on the menu — pizzas, flowers, wine, drinks, and more."
      />
      <SearchCatalog />
    </>
  );
}
