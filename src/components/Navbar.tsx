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
  { href: "/products", label: "PRODUCTS" },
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
    <header className="animate-fade-down sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D2D0C9]">
      <div ref={headerChromeRef}>
        {/* Top Institutional Micro-Strip */}
      <div className="hidden min-[1101px]:flex border-b border-[#E5E2DC] bg-white text-[11px] font-medium text-[#171717]">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-4 px-4 py-1.5 sm:px-8 lg:px-12 xl:px-14">
            <span>Direct Manufacturer</span>
            <span className="text-[#D2D0C9]">|</span>
            <span>Commercial Kitchen Equipment</span>
            <span className="text-[#D2D0C9]">|</span>
            <span>Custom Fabrication &amp; Solutions</span>
          </div>
          <div className="flex items-center bg-[#003522] px-6 py-1.5 text-[11px] font-semibold text-white" style={{ clipPath: "polygon(14px 0, 100% 0, 100% 100%, 0 100%)" }}>
            <span>Export Grade Heavy Fabrication</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="border-b border-[#E5E2DC] bg-white">
        <div className="flex w-full items-center justify-between gap-2 min-[480px]:gap-3 sm:gap-5 px-3 min-[480px]:px-4 py-2.5 min-[480px]:py-3 sm:px-8 lg:px-12 xl:px-14">
          <Link href="/home" className="shrink-0 flex items-center gap-2">
            <img
              src="/images/hind-logo.jpg"
              alt="Hind Kitchen World Logo"
              className="h-7 w-7 md:h-8 md:w-8 rounded-full border border-[#D2D0C9] object-cover"
            />
            <div>
              <div className="text-[15px] md:text-[16px] font-black tracking-tight text-[#171717] leading-tight">
                <span className="md:hidden">HKW</span>
                <span className="hidden md:inline">HIND KITCHEN </span>
                <span className="hidden md:inline text-[#806A45]">WORLD</span>
              </div>
              <div className="hidden md:block mt-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#806A45] uppercase">
                COMMERCIAL EQUIPMENT
              </div>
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
                    className="w-full rounded-full border border-[#D2D0C9] bg-white py-1.5 min-[480px]:py-2 pl-8 min-[480px]:pl-10 pr-12 min-[480px]:pr-16 text-xs text-[#171717] placeholder:text-[#8A8A86] focus:border-[#00452F] focus:bg-white focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      suppressHydrationWarning
                      className="absolute right-8 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-[#012D1D]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label="Search catalog"
                    suppressHydrationWarning
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-[#012D1D]"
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
                            className="flex items-center px-4 py-2.5 hover:bg-slate-50 transition-colors"
                          >
                            <span className="truncate text-xs font-bold text-[#012D1D]">
                              {item.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href={`/search?q=${encodeURIComponent(query.trim())}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#012D1D] hover:bg-slate-100"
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
              className="relative hidden min-[621px]:inline-flex items-center gap-1 rounded-full p-1.5 text-[#171717] hover:bg-[#EFECE4] transition-colors"
            >
              <Heart
                className={`h-4 w-4 transition-all duration-300 ${
                  wishlist.length === 0
                    ? "text-[#171717]"
                    : wishlist.length === 1
                    ? "fill-rose-200 text-rose-500 scale-105"
                    : wishlist.length === 2
                    ? "fill-red-400 text-red-500 scale-110"
                    : "fill-red-600 text-red-600 scale-110"
                }`}
              />
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full border border-[#D2D0C9] bg-white px-1 text-[10px] font-semibold text-[#171717]">
                {wishlist.length}
              </span>
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="hidden min-[621px]:inline-flex items-center gap-1.5 rounded-full border border-[#D2D0C9] bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] hover:border-[#171717] transition-colors"
            >
              <ShoppingBag
                className={`h-3.5 w-3.5 transition-colors duration-300 ${
                  cartCount === 0 ? "text-[#626262]" : "text-[#171717]"
                }`}
              />
              <span>{cartCount}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              suppressHydrationWarning
              className="relative min-[715px]:hidden flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#003522] bg-[#003522] text-white hover:bg-[#002618]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              {cartCount + wishlist.length > 0 && (
                <span className="min-[621px]:hidden absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#171717] px-1 text-[10px] font-bold text-white shadow-sm">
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
                  className={`relative pb-1 text-[11px] font-bold tracking-[0.08em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-[#806A45] after:transition-transform after:duration-300 ${
                    active
                      ? "text-[#171717] after:scale-x-100"
                      : "text-[#626262] hover:text-[#171717] after:scale-x-0 hover:after:scale-x-100"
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
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#012D1D]"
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
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#012D1D]"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-[#012D1D]" />
                <span>Cart</span>
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold">
                {cartCount}
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-bold text-[#012D1D]">
            <Link href="/home" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl border border-[#E7E5E0] bg-[#FBF9F6] px-3 hover:border-[#012D1D]">HOME</Link>
            <Link href="/products" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl border border-[#E7E5E0] bg-[#FBF9F6] px-3 hover:border-[#012D1D]">PRODUCTS</Link>
            <Link href="/about-us" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl border border-[#E7E5E0] bg-[#FBF9F6] px-3 hover:border-[#012D1D]">ABOUT US</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl border border-[#E7E5E0] bg-[#FBF9F6] px-3 hover:border-[#012D1D]">CONTACT</Link>
            <Link href="/gallery" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl border border-[#E7E5E0] bg-[#FBF9F6] px-3 hover:border-[#012D1D]">GALLERY</Link>
            <Link href="/request-a-quote" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl border border-[#012D1D]/30 bg-[#F4F4F5] px-3 text-[#012D1D]">GET QUOTE</Link>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
            <a
              href="https://www.instagram.com/hind_kitchenworld"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-[2px] border border-[#D2D0C9] bg-white px-2 text-[11px] font-semibold text-[#171717] hover:border-[#806A45]"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm9.1 2.15a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
              </svg>
              <span>Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/mirza.alibaig.3386"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-[2px] border border-[#D2D0C9] bg-white px-2 text-[11px] font-semibold text-[#171717] hover:border-[#806A45]"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href="https://wa.me/919949656440"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-[2px] bg-[#25D366] px-2 text-[11px] font-semibold text-white hover:bg-[#1ebe5b]"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M12.04 2a9.93 9.93 0 0 0-8.44 15.17L2 22l4.96-1.55A9.93 9.93 0 1 0 12.04 2zm5.8 14.08c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.14.1-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.07.13.07.73-.17 1.41z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
