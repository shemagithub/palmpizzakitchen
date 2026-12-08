"use client";

import {
  Suspense,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CloseIcon, SearchIcon } from "@/components/icons";

type Props = {
  /** global → /search?q= · local → keep current path, set ?q= */
  mode?: "global" | "local";
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  showSubmit?: boolean;
  submitLabel?: string;
  trailing?: ReactNode;
  /** Called after navigation (e.g. close mobile drawer). */
  onSubmitDone?: () => void;
  size?: "sm" | "md";
  /** Soft card style used in the mobile header. */
  soft?: boolean;
};

function MenuSearchBarInner({
  mode = "global",
  placeholder = "Search pizza, flowers, drinks…",
  className = "",
  inputClassName = "",
  showSubmit = false,
  submitLabel = "Search",
  trailing,
  onSubmitDone,
  size = "md",
  soft = false,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(urlQ);

  useEffect(() => {
    setQuery(urlQ);
  }, [urlQ]);

  const go = (raw: string) => {
    const q = raw.trim();
    if (mode === "global") {
      router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    } else {
      const params = new URLSearchParams(searchParams.toString());
      if (q) params.set("q", q);
      else params.delete("q");
      const next = params.toString();
      router.push(next ? `${pathname}?${next}` : pathname, { scroll: false });
    }
    onSubmitDone?.();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    go(query);
  };

  const clear = () => {
    setQuery("");
    go("");
  };

  const tall = size === "sm" ? "min-h-12" : "min-h-14";
  const text =
    size === "sm"
      ? "text-[0.95rem] sm:text-base"
      : "text-base sm:text-[1.05rem]";
  const shell = soft
    ? `soft-card flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 ${tall}`
    : `flex min-w-0 flex-1 items-center gap-3 rounded-2xl border-2 border-pam-ink/15 bg-white px-4 shadow-[0_1px_0_rgba(28,25,23,0.04)] ${tall} focus-within:border-pam-red focus-within:shadow-[0_0_0_3px_rgba(227,24,55,0.12)]`;

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={`flex w-full items-stretch gap-2.5 sm:gap-3 ${className}`}
    >
      <label className={shell}>
        <SearchIcon className="h-5 w-5 shrink-0 text-pam-ink/55" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          enterKeyHint="search"
          autoComplete="off"
          className={`w-full min-w-0 bg-transparent font-semibold text-pam-ink outline-none placeholder:font-medium placeholder:text-pam-muted ${text} ${inputClassName}`}
          aria-label={placeholder}
        />
        {query ? (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pam-sand text-pam-ink transition hover:bg-pam-ink hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        ) : null}
      </label>
      {showSubmit ? (
        <button
          type="submit"
          className={`shrink-0 rounded-2xl bg-pam-red px-5 font-bold text-white transition hover:bg-pam-red-deep active:scale-[0.98] sm:px-7 ${tall} ${text}`}
        >
          {submitLabel}
        </button>
      ) : null}
      {trailing}
    </form>
  );
}

export default function MenuSearchBar(props: Props) {
  const soft = props.soft;
  const size = props.size || "md";
  const pad = size === "sm" ? "h-12" : "h-14";
  return (
    <Suspense
      fallback={
        <div
          className={`flex w-full items-center gap-3 ${props.className || ""}`}
          aria-hidden
        >
          <div
            className={`${soft ? "soft-card" : "border-2 border-pam-ink/10 bg-white"} ${pad} flex-1 animate-pulse rounded-2xl`}
          />
          {props.showSubmit ? (
            <div className={`${pad} w-24 animate-pulse rounded-2xl bg-pam-red/40`} />
          ) : null}
        </div>
      }
    >
      <MenuSearchBarInner {...props} />
    </Suspense>
  );
}
