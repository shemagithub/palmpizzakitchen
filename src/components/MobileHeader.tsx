"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import MenuSearchBar from "@/components/MenuSearchBar";
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/icons";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { useAuthUser, userInitials } from "@/hooks/useAuthUser";
import { useCartCount } from "@/hooks/useCartCount";
import { clearSession } from "@/lib/api";

const ORDER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pizzas", href: "/pizzas" },
  { label: "Burgers", href: "/burgers" },
  { label: "Sides", href: "/sides" },
  { label: "Fruit", href: "/fruit" },
  { label: "Drinks", href: "/drinks" },
  { label: "Wine & bar", href: "/bar" },
  { label: "Flowers", href: "/flowers" },
  { label: "Combos", href: "/combos" },
  { label: "Offers", href: "/offers" },
  { label: "Cart", href: "/cart" },
];

const INFO_LINKS = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function MobileHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchCardRef = useRef<HTMLDivElement>(null);
  const { settings } = useSiteSettings();
  const cartCount = useCartCount();
  const { user, isLoggedIn } = useAuthUser();

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      const input = searchCardRef.current?.querySelector<HTMLInputElement>(
        'input[type="search"]',
      );
      input?.focus();
    }, 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [searchOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#f7f4ef]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen(true);
            }}
            className="soft-card flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-pam-ink"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="flex min-w-0 flex-1 items-center gap-2"
            aria-label={`${settings.company_name} home`}
          >
            <BrandLogo size="xs" href={null} priority />
            <span className="brand-script min-w-0 text-[clamp(1rem,4.6vw,1.35rem)] leading-[1.15] text-pam-ink">
              {settings.company_name}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-label="Search menu"
              aria-expanded={searchOpen}
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="soft-card flex h-11 w-11 items-center justify-center rounded-2xl text-pam-ink"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link
              href="/cart"
              aria-label={cartCount > 0 ? `Cart, ${cartCount} items` : "Cart"}
              className="soft-card relative flex h-11 w-11 items-center justify-center rounded-2xl text-pam-ink"
            >
              <BagIcon className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-pam-red px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Search card — only after tapping the search icon */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[95] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Search the menu"
        >
          <button
            type="button"
            aria-label="Close search"
            className="absolute inset-0 bg-pam-black/45 backdrop-blur-[2px]"
            onClick={() => setSearchOpen(false)}
          />
          <div
            ref={searchCardRef}
            className="absolute inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] animate-fade-up rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-pam-border sm:inset-x-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-pam-red uppercase">
                  Search
                </p>
                <p className="font-[family-name:var(--font-oswald)] text-xl text-pam-ink">
                  Find food & flowers
                </p>
              </div>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pam-sand text-pam-ink"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <MenuSearchBar
              mode="global"
              showSubmit
              submitLabel="Search"
              placeholder="Pizza, flowers, drinks, wine…"
              className="w-full"
              onSubmitDone={() => setSearchOpen(false)}
            />
            <p className="mt-3 text-xs text-pam-muted">
              Tip: try “rose”, “pepperoni”, or “wine”.
            </p>
          </div>
        </div>
      )}

      {/* Full-screen menu popup - above bottom nav */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="absolute inset-0 bg-pam-black/50 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />

          <div className="absolute inset-y-0 left-0 flex w-[min(86vw,320px)] flex-col bg-white shadow-2xl animate-fade-up">
            <div className="flex min-w-0 items-center justify-between gap-2 border-b border-pam-border px-4 py-3">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <BrandLogo size="xs" href={null} />
                <p className="brand-script min-w-0 text-[clamp(1.05rem,4.5vw,1.4rem)] leading-[1.15] text-pam-ink">
                  {settings.company_name}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pam-sand text-pam-ink"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-3">
              {(settings.open_hours || settings.phone || settings.address) && (
                <div className="mb-3 space-y-1 rounded-2xl bg-pam-sand px-4 py-3 text-sm">
                  {settings.open_hours ? (
                    <p className="font-bold text-pam-ink">{settings.open_hours}</p>
                  ) : null}
                  {settings.phone ? (
                    <a
                      href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                      className="block font-bold text-pam-red"
                    >
                      Call {settings.phone}
                    </a>
                  ) : null}
                  {settings.address ? (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="block font-semibold text-pam-ink"
                    >
                      {settings.address}
                    </a>
                  ) : null}
                </div>
              )}
              <p className="px-4 pb-1 text-[11px] font-bold tracking-wide text-pam-muted uppercase">
                Order
              </p>
              {ORDER_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-semibold text-pam-ink transition hover:bg-pam-sand active:bg-pam-sand"
                >
                  {item.label}
                </Link>
              ))}
              <p className="mt-2 px-4 pb-1 text-[11px] font-bold tracking-wide text-pam-muted uppercase">
                Info
              </p>
              {INFO_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-semibold text-pam-ink transition hover:bg-pam-sand active:bg-pam-sand"
                >
                  {item.label}
                </Link>
              ))}
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3.5 text-base font-semibold text-pam-red transition hover:bg-pam-sand active:bg-pam-sand"
                >
                  Shop manager
                </Link>
              )}
            </nav>

            <div className="space-y-2 border-t border-pam-border p-4">
              {isLoggedIn ? (
                <>
                  <div className="mb-1 flex items-center gap-3 rounded-2xl bg-pam-sand/70 px-3 py-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pam-red font-[family-name:var(--font-oswald)] text-sm font-bold text-white">
                      {userInitials(user)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-pam-ink">
                        {user?.name || "Your account"}
                      </p>
                      <p className="truncate text-xs text-pam-muted">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/account"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-semibold text-pam-ink hover:bg-pam-sand"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-semibold text-pam-ink hover:bg-pam-sand"
                  >
                    My orders
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clearSession();
                      setMenuOpen(false);
                      router.push("/account");
                    }}
                    className="w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold text-pam-red hover:bg-pam-red/8"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <Link
                  href="/account"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-pam-red py-3.5 text-sm font-bold text-white"
                >
                  <UserIcon className="h-4 w-4" />
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
