"use client";

import { pageNumbers } from "@/lib/pagination";

type Props = {
  page: number;
  pageCount: number;
  total: number;
  start: number;
  end: number;
  onChange: (page: number) => void;
  className?: string;
};

export default function CatalogPagination({
  page,
  pageCount,
  total,
  start,
  end,
  onChange,
  className = "",
}: Props) {
  if (total <= 0 || pageCount <= 1) return null;

  const numbers = pageNumbers(page, pageCount);

  return (
    <nav
      aria-label="Pages"
      className={`mt-8 flex flex-col items-center gap-3 sm:mt-10 ${className}`}
    >
      <p className="text-sm text-pam-muted">
        Showing {start}–{end} of {total}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          className="min-h-11 rounded-full px-4 text-sm font-semibold text-pam-ink ring-1 ring-pam-border transition enabled:hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        {numbers.map((n, i) =>
          n === "…" ? (
            <span
              key={`gap-${i}`}
              className="px-1 text-sm text-pam-muted"
              aria-hidden
            >
              …
            </span>
          ) : (
            <button
              key={n}
              type="button"
              aria-current={n === page ? "page" : undefined}
              onClick={() => onChange(n)}
              className={`min-h-11 min-w-11 rounded-full px-3 text-sm font-semibold transition ${
                n === page
                  ? "bg-pam-red text-white"
                  : "text-pam-ink ring-1 ring-pam-border hover:bg-white"
              }`}
            >
              {n}
            </button>
          ),
        )}
        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={page >= pageCount}
          className="min-h-11 rounded-full px-4 text-sm font-semibold text-pam-ink ring-1 ring-pam-border transition enabled:hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </nav>
  );
}
