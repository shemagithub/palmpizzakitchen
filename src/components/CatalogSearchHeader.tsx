"use client";

import Link from "next/link";
import MenuSearchBar from "@/components/MenuSearchBar";

type Props = {
  q: string;
  count: number;
  emptyLabel: string;
  placeholder: string;
  clearHref: string;
};

export default function CatalogSearchHeader({
  q,
  count,
  emptyLabel,
  placeholder,
  clearHref,
}: Props) {
  return (
    <div className="mb-6 space-y-3">
      <MenuSearchBar
        mode="local"
        placeholder={placeholder}
        className="w-full"
        showSubmit
        submitLabel="Filter"
      />
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm text-pam-muted">
        <p>
          {q ? (
            <>
              {count} match{count === 1 ? "" : "es"} for{" "}
              <span className="font-bold text-pam-ink">“{q}”</span>
            </>
          ) : (
            emptyLabel
          )}
        </p>
        {q ? (
          <Link href={clearHref} className="font-bold text-pam-red underline">
            Clear search
          </Link>
        ) : (
          <Link href="/search" className="font-bold text-pam-ink underline">
            Search whole menu
          </Link>
        )}
      </div>
    </div>
  );
}
