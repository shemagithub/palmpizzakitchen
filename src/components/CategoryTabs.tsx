"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Category = {
  slug: string;
  title: string;
};

type Props = {
  categories: readonly Category[];
};

export default function CategoryTabs({ categories }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = (searchParams.get("category") || "").toLowerCase();

  const select = (slug?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) params.set("category", slug);
    else params.delete("category");
    const next = params.toString();
    router.push(next ? `${pathname}?${next}` : pathname, { scroll: false });
  };

  const tabClass = (isActive: boolean) =>
    `shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${
      isActive
        ? "bg-pam-red text-white shadow-sm"
        : "bg-white text-pam-muted ring-1 ring-pam-border hover:text-pam-ink"
    }`;

  return (
    <div
      role="tablist"
      aria-label="Pizza categories"
      className="mb-5 flex flex-wrap gap-2"
    >
      <button
        type="button"
        role="tab"
        aria-selected={!active}
        onClick={() => select()}
        className={tabClass(!active)}
      >
        All
      </button>
      {categories.map((cat) => {
        const isActive = active === cat.slug;
        return (
          <button
            key={cat.slug}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => select(cat.slug)}
            className={tabClass(isActive)}
          >
            {cat.title}
          </button>
        );
      })}
    </div>
  );
}
