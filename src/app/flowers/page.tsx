import type { Metadata } from "next";
import MenuCategoryJsonLd from "@/components/MenuCategoryJsonLd";
import PageHero from "@/components/PageHero";
import FlowersCatalog from "@/components/FlowersCatalog";
import { publicPageMeta } from "@/lib/seo";

export const metadata: Metadata = publicPageMeta(
  "Flowers in Kigali",
  "Buy bouquets from Palm Pizza Kitchen for 10,000 to 70,000 RWF and have them delivered with your order in Kigali.",
  "/flowers",
  {
    image: "/rose-bouquet.jpg",
    imageAlt: "Red rose bouquet from Palm Pizza Kitchen",
  },
);

export default function FlowersPage() {
  return (
    <>
      <MenuCategoryJsonLd
        title="Flowers"
        path="/flowers"
        category="flower"
      />
      <PageHero
        title="Flowers"
        subtitle="White roses 10,000 RWF. Mixed roses 12,000 RWF. Baby girl or baby boy roses and balloons, or red rose buds, 20,000 RWF. Birthday rose gift set 25,000 RWF. Heart, large red, round red, yellow, white with eucalyptus, bouquet A, pink and red, red, red and white, or roses and chrysanthemums 30,000 RWF. Red and pink roses 40,000 RWF. Yellow and white bouquet 50,000 RWF. Grand red roses 70,000 RWF."
      />
      <FlowersCatalog />
    </>
  );
}
