"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ChefHat,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  User,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CountryFlagBadge } from "@/components/CountryFlagBadge";
import { formatINR, searchProducts } from "@/data/catalog";

const MAIN_NAV = [
  { href: "/home", label: "HOME" },
  { href: "/shop", label: "SHOP" },
  { href: "/about-us", label: "ABOUT US" },
  { href: "/contact", label: "CONTACT" },
  { href: "/gallery", label: "GALLERY" },
];

export function Navbar() {
  const { allProducts, cartCount, wishlist, user } = useStore();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const headerChromeRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const liveMatches = useMemo(() => {
    if (!query.trim()) return [];
    return searchProducts(query, allProducts);
  }, [query, allProducts]);

  useEffect(() => {
    const el = headerChromeRef.current;
    if (!el) return;

    const syncHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height + 1);
      document.documentElement.style.setProperty("--navbar-height", `${h}px`);
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    window.addEventListener("resize", syncHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncHeight);
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <header className="animate-fade-down sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div ref={headerChromeRef}>
        {/* Top Institutional Micro-Strip (Hidden <= 1100px, moved to Footer) */}
      <div className="hidden min-[1101px]:block border-b border-slate-100 bg-white text-[10px] font-medium tracking-[0.12em] text-slate-500 uppercase">
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-8 lg:px-12 xl:px-14">
          <div className="flex flex-wrap items-center gap-3">
            <span>DIRECT MANUFACTURER</span>
            <span className="text-slate-300">&bull;</span>
            <span className="hidden sm:inline">COMMERCIAL KITCHEN EQUIPMENT</span>
            <span className="hidden sm:inline text-slate-300">&bull;</span>
            <Link href="/custom-kitchen-solutions" className="hover:text-[#13233A] transition-colors">
              CUSTOM SOLUTIONS
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              ISO 9001:2015 CERTIFIED
            </span>
            <span className="hidden md:inline text-slate-300">&bull;</span>
            <span className="hidden md:inline">EXPORT GRADE HEAVY FABRICATION</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="border-b border-slate-100 bg-white">
        <div className="flex w-full items-center justify-between gap-2 min-[480px]:gap-3 sm:gap-5 px-2.5 min-[480px]:px-4 py-2.5 min-[480px]:py-3.5 sm:px-8 lg:px-12 xl:px-14">
          <Link href="/home" className="shrink-0">
            <div className="text-[11px] min-[480px]:text-[15px] font-extrabold tracking-tight text-[#13233A] leading-tight min-[480px]:leading-none">
              <span className="block min-[480px]:inline">HIND KITCHEN</span>
              <span className="mt-0.5 flex items-center gap-1.5 min-[480px]:mt-0 min-[480px]:inline min-[480px]:ml-1">
                <span>WORLD</span>
                <span className="min-[480px]:hidden inline-flex items-center gap-1 rounded bg-orange-50/90 px-1.5 py-0.5 text-[#8F471F]">
                  <ChefHat className="h-3 w-3" />
                  <UtensilsCrossed className="h-2.5 w-2.5" />
                </span>
              </span>
            </div>
            <div className="hidden min-[480px]:block mt-1 text-[9px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
              COMMERCIAL EQUIPMENT
            </div>
          </Link>

          {/* Search Pill + Live Results + Country Flag (single row at all widths) */}
          <div className="flex flex-1 min-w-0 max-w-3xl items-center gap-1.5 min-[480px]:gap-2.5">
            <div ref={searchBoxRef} className="relative flex-1 min-w-0">
              <form onSubmit={handleSearch}>
                <div className="relative w-full">
                  <Search className="absolute left-3 min-[480px]:left-3.5 top-1/2 h-3.5 w-3.5 min-[480px]:h-4 min-[480px]:w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setSearchOpen(false);
                    }}
                    placeholder="Search Triple Deck Ovens, North Indian Ranges, Dough Mixers..."
                    suppressHydrationWarning
                    className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-1.5 min-[480px]:py-2 pl-8 min-[480px]:pl-10 pr-12 min-[480px]:pr-16 text-xs text-[#13233A] placeholder:text-slate-400 focus:border-[#13233A] focus:bg-white focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      suppressHydrationWarning
                      className="absolute right-8 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-[#13233A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label="Search catalog"
                    suppressHydrationWarning
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-[#13233A]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>

              {/* Live Search Dropdown */}
              {searchOpen && query.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  {liveMatches.length > 0 ? (
                    <>
                      <div className="border-b border-slate-100 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Matching Products ({liveMatches.length})
                      </div>
                      <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                        {liveMatches.slice(0, 7).map((item) => (
                          <Link
                            key={item.id}
                            href={`/products/${item.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-xs font-bold text-[#13233A]">
                                  {item.name}
                                </span>
                                <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                                  {item.sku}
                                </span>
                              </div>
                              <div className="mt-0.5 truncate text-[11px] text-slate-500">
                                {item.categoryName} &bull; {item.shortDescription}
                              </div>
                            </div>
                            <span className="shrink-0 text-xs font-bold text-[#13233A]">
                              {formatINR(item.price)}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href={`/search?q=${encodeURIComponent(query.trim())}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#13233A] hover:bg-slate-100"
                      >
                        <span>View all {liveMatches.length} results for &ldquo;{query.trim()}&rdquo;</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </>
                  ) : (
                    <div className="px-4 py-6 text-center text-xs text-slate-500">
                      No matching products found for &ldquo;{query.trim()}&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>
            <CountryFlagBadge />
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative hidden min-[621px]:inline-flex items-center gap-1 rounded-full p-1.5 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Heart
                className={`h-4 w-4 transition-all duration-300 ${
                  wishlist.length === 0
                    ? "text-slate-600"
                    : wishlist.length === 1
                    ? "fill-rose-200 text-rose-500 scale-105"
                    : wishlist.length === 2
                    ? "fill-red-400 text-red-500 scale-110"
                    : "fill-red-600 text-red-600 scale-110"
                }`}
              />
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-1 text-[10px] font-semibold text-slate-700">
                {wishlist.length}
              </span>
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="hidden min-[621px]:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#13233A] hover:border-[#13233A] transition-colors"
            >
              <ShoppingBag
                className={`h-3.5 w-3.5 transition-colors duration-300 ${
                  cartCount === 0 ? "text-slate-600" : "text-[#13233A]"
                }`}
              />
              <span>{cartCount}</span>
            </Link>

            {user ? (
              <div className="hidden min-[715px]:flex items-center gap-2.5">
                <Link
                  href="/account"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#13233A]"
                >
                  <span>Account</span>
                </Link>
                <Link
                  href="/account/profile"
                  aria-label="Account profile"
                  title={`${user.name} (${user.email})`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#13233A] text-white hover:bg-slate-800"
                >
                  <User className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="hidden min-[715px]:flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#13233A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#13233A]"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-md bg-[#13233A] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              suppressHydrationWarning
              className="relative min-[715px]:hidden rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              {cartCount + wishlist.length > 0 && (
                <span className="min-[621px]:hidden absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#13233A] px-1 text-[10px] font-bold text-white shadow-sm">
                  {cartCount + wishlist.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar (>= 715px) */}
      <div className="hidden min-[715px]:block bg-white">
        <div className="flex w-full items-center justify-between gap-4 px-4 py-2.5 sm:px-8 lg:px-12 xl:px-14">
          <nav className="flex items-center gap-6">
            {MAIN_NAV.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/home" && pathname === "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative pb-1 text-[11px] font-bold tracking-[0.08em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-[#13233A] after:transition-transform after:duration-300 ${
                    active
                      ? "text-[#13233A] after:scale-x-100"
                      : "text-slate-600 hover:text-[#13233A] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      </div>

      {/* Mobile / <= 714px Hamburger Drawer (No Search Bar) */}
      {mobileOpen && (
        <div className="min-[715px]:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          {/* Wishlist & Cart inside Hamburger up to 620px */}
          <div className="min-[621px]:hidden grid grid-cols-2 gap-2 border-b border-slate-100 pb-3">
            <Link
              href="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#13233A]"
            >
              <span className="inline-flex items-center gap-2">
                <Heart
                  className={`h-4 w-4 ${
                    wishlist.length === 0
                      ? "text-slate-600"
                      : wishlist.length === 1
                      ? "fill-rose-200 text-rose-500"
                      : wishlist.length === 2
                      ? "fill-red-400 text-red-500"
                      : "fill-red-600 text-red-600"
                  }`}
                />
                <span>Likes</span>
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold">
                {wishlist.length}
              </span>
            </Link>

            <Link
              href="/cart"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#13233A]"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-[#13233A]" />
                <span>Cart</span>
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold">
                {cartCount}
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
            <Link href="/home" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">HOME</Link>
            <Link href="/shop" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">SHOP</Link>
            <Link href="/collections" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">COLLECTIONS</Link>
            <Link href="/about-us" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">ABOUT US</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">CONTACT</Link>
            <Link href="/gallery" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">GALLERY</Link>
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-slate-50">ADMIN</Link>
          </div>

          <div className="border-t border-slate-100 pt-3 flex items-center gap-2">
            {user ? (
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-md bg-[#13233A] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white"
              >
                My Account
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#13233A]"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-md bg-[#13233A] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
