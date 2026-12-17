"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Ruler,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { formatINR, getDiscountPercent, ProductItem, PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const CATEGORY_PRIMARY_IMAGE: Record<string, string> = {
  "bakery-equipment": "/images/cat-bakery.jpg",
  "commercial-ovens": "/images/cat-ovens.jpg",
  "cooking-equipment": "/images/cat-cooking.jpg",
  "dough-preparation": "/images/cat-dough.jpg",
  "food-display-equipment": "/images/cat-display.jpg",
  "stainless-steel-equipment": "/images/cat-fabrication.jpg",
  "shawarma-machines": "/images/cat-shawarma.jpg",
  "sinks-wash-stations": "/images/cat-sinks.jpg",
};

const CATEGORY_SECONDARY_IMAGE: Record<string, string> = {
  "bakery-equipment": "/images/cat-ovens.jpg",
  "commercial-ovens": "/images/cat-bakery.jpg",
  "cooking-equipment": "/images/hero-kitchen.jpg",
  "dough-preparation": "/images/cat-bakery.jpg",
  "food-display-equipment": "/images/hero-kitchen.jpg",
  "stainless-steel-equipment": "/images/hero-kitchen.jpg",
  "shawarma-machines": "/images/cat-cooking.jpg",
  "sinks-wash-stations": "/images/cat-fabrication.jpg",
};

interface GallerySlide {
  id: string;
  label: string;
  kind: "image" | "spec";
  src?: string;
}

function buildProductGallery(product: ProductItem): GallerySlide[] {
  const combinedCustom = Array.from(
    new Set([
      ...(product.thumbnail ? [product.thumbnail] : []),
      ...(product.images || []),
    ])
  );

  if (combinedCustom.length > 0) {
    const customSlides: GallerySlide[] = combinedCustom.map((src, idx) => ({
      id: `custom-${idx}`,
      label: idx === 0 ? `${product.name} — Primary View` : `${product.name} — View ${idx + 1}`,
      kind: "image",
      src,
    }));
    return [
      ...customSlides,
      { id: "blueprint", label: "Dimensions & Utility Spec Sheet", kind: "spec" },
    ];
  }

  const primary = CATEGORY_PRIMARY_IMAGE[product.categorySlug] || "/images/hero-kitchen.jpg";
  const secondary = CATEGORY_SECONDARY_IMAGE[product.categorySlug] || "/images/cat-fabrication.jpg";

  return [
    { id: "primary", label: `${product.name} — Studio View`, kind: "image", src: primary },
    { id: "suite", label: `${product.categoryName} — Line Integration`, kind: "image", src: secondary },
    { id: "cnc", label: "Precision ±0.1mm CNC Laser Cutting", kind: "image", src: "/images/mfg-cnc.jpg" },
    { id: "tig", label: "99.9% Argon TIG Sanitary Weld Detail", kind: "image", src: "/images/mfg-tig.jpg" },
    { id: "testing", label: "48-Hour Thermal & QA Burn-In Tested", kind: "image", src: "/images/mfg-testing.jpg" },
    { id: "blueprint", label: "Dimensions & Utility Spec Sheet", kind: "spec" },
  ];
}

export function ProductDetailClient({ product }: { product: ProductItem }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const wishlisted = isWishlisted(product.id);
  const discountPercent = getDiscountPercent(product.price, product.compareAtPrice);

  const slides = buildProductGallery(product);
  const current = slides[activeSlide] || slides[0];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handleAdd = () => {
    addToCart(product.id, qty);
    setAdded(true);
    const msg = `Hello Hind Kitchen World, I would like to order / get a quote for ${product.name} (SKU: ${product.sku}, Qty: ${qty}).`;
    window.open(`https://wa.me/919949656440?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    router.push("/cart");
  };

  return (
    <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Etsy-Style Product Gallery */}
      <div className="min-w-0 lg:col-span-6 space-y-3 sm:space-y-4">
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
          }}
          className="flex flex-col-reverse gap-2.5 sm:gap-3 sm:flex-row sm:items-stretch focus:outline-none"
        >
          {/* Vertical Thumbnail Rail (Desktop/Tablet) + Horizontal Strip (Mobile) */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-0.5 snap-x sm:w-16 md:w-[70px] sm:shrink-0 sm:flex-col sm:overflow-y-auto sm:overflow-x-visible sm:py-0 sm:max-h-[430px] lg:max-h-[460px]">
            {slides.map((slide, idx) => {
              const selected = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View ${slide.label}`}
                  className={`snap-start relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl bg-white transition-all ${
                    selected
                      ? "border-2 border-[#18181B] ring-2 ring-[#18181B]/15 opacity-100"
                      : "border border-slate-200 opacity-75 hover:opacity-100 hover:border-slate-400"
                  }`}
                >
                  {slide.kind === "image" && slide.src ? (
                    <img
                      src={slide.src}
                      alt={slide.label}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-50 px-1 text-center text-[#18181B]">
                      <Ruler className="h-4 w-4 text-[#18181B]" />
                      <span className="mt-1 text-[9px] font-extrabold uppercase leading-none">
                        Specs
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Active Showcase Frame */}
          <div
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX;
              const diff = touchStartX - endX;
              if (diff > 40) handleNext();
              else if (diff < -40) handlePrev();
              setTouchStartX(null);
            }}
            className="relative flex-1 min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 aspect-[4/3] min-h-[260px] sm:min-h-[380px] lg:min-h-[430px] touch-pan-y"
          >
            {current.kind === "image" && current.src ? (
              <img
                src={current.src}
                alt={current.label}
                className="h-full w-full object-cover transition-opacity duration-200"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className="rounded-md bg-[#18181B] px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold text-white">
                    SKU: {product.sku}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-slate-700">
                    {product.powerType}
                  </span>
                </div>

                <div className="space-y-2 sm:space-y-3 my-auto py-2">
                  <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#18181B]">
                    ENGINEERING SPEC SHEET
                  </div>
                  <div className="text-sm min-[420px]:text-base sm:text-xl font-extrabold text-[#18181B] leading-snug line-clamp-2">
                    {product.name}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] sm:text-xs">
                    <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-2.5 min-w-0">
                      <div className="text-[9px] sm:text-[10px] font-semibold uppercase text-slate-400">
                        Dimensions
                      </div>
                      <div className="mt-0.5 font-mono font-semibold text-[#18181B] break-words">
                        {product.dimensions}
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-2 sm:p-2.5 min-w-0">
                      <div className="text-[9px] sm:text-[10px] font-semibold uppercase text-slate-400">
                        Grade
                      </div>
                      <div className="mt-0.5 font-semibold text-[#18181B] truncate">
                        {product.material}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden min-[440px]:block text-[10px] sm:text-[11px] font-medium text-slate-500">
                  CAD & MEP connection drawings shared on order confirmation.
                </div>
              </div>
            )}

            {/* Top-Right Wishlist Floating Heart Button */}
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              suppressHydrationWarning
              className={`absolute right-2.5 sm:right-3 top-2.5 sm:top-3 z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border shadow-md transition-transform hover:scale-105 ${
                wishlisted
                  ? "border-red-200 bg-red-50 text-red-600"
                  : "border-slate-200/80 bg-white/95 text-slate-700 hover:text-red-600"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? "fill-current" : ""}`} />
            </button>

            {/* Left / Right Carousel Arrows */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product photo"
              className="absolute left-2 sm:left-3 top-1/2 z-10 flex h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-[#18181B] shadow-md transition-all hover:bg-white hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product photo"
              className="absolute right-2 sm:right-3 top-1/2 z-10 flex h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-[#18181B] shadow-md transition-all hover:bg-white hover:scale-105"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        <p className="rounded-lg border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-600">
          <span className="font-semibold text-[#18181B]">Note:</span> Studio images above are illustrative renders; actual fabricated units may vary slightly in finish or control layout. Scroll down for real workshop photos or{" "}
          <a
            href={`https://wa.me/919811077500?text=${encodeURIComponent(
              `Hi Hind Kitchen World, please share real workshop photos/video of ${product.name}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#18181B] underline hover:text-[#763918]"
          >
            contact the owner directly on WhatsApp
          </a>{" "}
          for live unit photos.
        </p>
      </div>

      {/* Right Purchase & Specs */}
      <div className="min-w-0 lg:col-span-6 space-y-5 sm:space-y-6">
        <div>
          <Link
            href={`/categories/${product.categorySlug}`}
            className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-900 hover:underline"
          >
            {product.categoryName}
          </Link>
          <h1 className="mt-1 text-xl font-bold text-slate-900 min-[480px]:text-2xl sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="flex items-center rounded-lg border border-slate-300 bg-white">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              -
            </button>
            <span className="px-3.5 sm:px-4 py-2 text-sm font-semibold">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 min-w-[140px] items-center justify-center gap-2 whitespace-nowrap rounded-[2px] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
              added ? "bg-[#00452F] text-white" : "bg-[#003522] text-white hover:bg-[#002618]"
            }`}
          >
            {added ? <Check className="h-4 w-4 shrink-0" /> : <ShoppingCart className="h-4 w-4 shrink-0" />}
            <span>{added ? "Added to Cart" : "Add to Cart"}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className={`rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              wishlisted
                ? "border-red-300 bg-red-50 text-red-600"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
            aria-label="Wishlist"
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
        </div>

        <div>
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-900 mb-2">
            Key Features
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-900 mb-2">
            Technical Specifications
          </h2>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-xs sm:text-sm">
              <tbody className="divide-y divide-slate-200">
                {Object.entries(product.specs).map(([k, v], idx) => (
                  <tr key={k} className={idx % 2 === 0 ? "bg-slate-50/70" : "bg-white"}>
                    <td className="w-[42%] sm:w-[38%] px-3 sm:px-4 py-2.5 font-medium text-slate-600">
                      {k === "Dimensions" ? "Dimensions (Approx.)" : k}
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 font-semibold text-slate-900 break-words">
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex flex-col gap-3 rounded-xl border border-[#18181B]/20 bg-[#18181B]/5 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] sm:text-xs leading-relaxed text-slate-700">
              <span className="font-bold text-[#18181B]">Custom Sizing Available:</span>{" "}
              Listed dimensions are indicative reference sizes and may vary slightly. We custom-fabricate to match your exact kitchen space and utility layout.
            </p>
            <a
              href={`https://wa.me/919811077500?text=${encodeURIComponent(
                `Hi Hind Kitchen World, I have a query / custom dimension requirement for ${product.name} (${product.sku}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#1EB954]"
            >
              <span>WhatsApp Query</span>
            </a>
          </div>
        </div>
      </div>

      {/* Real Product & Workshop Photos (only shown when an actual unit photo exists) */}
      {(product.slug === "triple-deck-commercial-bakery-oven" ||
        product.slug === "triple-deck-bakery-oven" ||
        product.slug === "double-deck-oven" ||
        product.slug === "rotary-oven" ||
        product.slug === "bread-slicer" ||
        product.slug === "dough-mixer" ||
        product.slug === "planetary-mixer" ||
        product.slug === "spiral-mixer" ||
        product.slug === "double-deck-pizza-oven" ||
        product.slug === "waffle-maker" ||
        product.slug === "double-deck-stone-base-pizza-oven" ||
        product.slug === "3-burner-north-indian-range" ||
        product.slug === "2-1-burner-chinese-range-with-stockpot" ||
        product.slug === "4-burner-continental-range-with-underdeck-electrical-oven" ||
        product.slug === "tandoor-char-coal-tandoor-gas" ||
        product.slug === "hot-plate-with-puffer" ||
        product.slug === "idly-box-with-steam-generator" ||
        product.slug === "straight-glass-bakery-display" ||
        product.slug === "cool-bakery-display" ||
        product.slug === "hot-bakery-display" ||
        product.slug === "work-table-with-overhead-shelf" ||
        product.slug === "work-table-with-2-under-shelves" ||
        product.slug === "4-sitting-folding-table" ||
        product.slug === "hi-rise-table-ss-top" ||
        product.slug === "multi-purpose-trolley" ||
        product.slug === "platform-trolley" ||
        product.slug === "electrical-steam-hot-bain-marie" ||
        product.slug === "commercial-rice-cooker" ||
        product.slug === "rice-vessels" ||
        product.slug === "vertical-deep-freezer-2-doors" ||
        product.slug === "vertical-deep-freezer-3-doors" ||
        product.slug === "vertical-deep-freezer-4-doors" ||
        product.slug === "chest-freezer" ||
        product.slug === "salad-fridge" ||
        product.slug === "8-sitting-folding-table" ||
        product.slug === "restaurant-table") && (
        <div className="lg:col-span-12 border-t border-slate-200 pt-10 space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#18181B]">
              HYDERABAD WORKSHOP &amp; ACTUAL UNIT
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#18181B]">
              Real Product &amp; Workshop Photos
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Actual fabricated finish, welds, and controls for {product.name}.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            {(product.slug === "triple-deck-commercial-bakery-oven" ||
            product.slug === "triple-deck-bakery-oven"
              ? ["/images/products/triple-deck-oven-real.jpg"]
              : product.slug === "double-deck-oven"
                ? ["/images/products/double-deck-oven-real.jpg"]
                : product.slug === "rotary-oven"
                  ? ["/images/products/rotary-oven-real.jpg"]
                  : product.slug === "bread-slicer"
                    ? ["/images/products/bread-slicer-real.jpg"]
                    : product.slug === "dough-mixer"
                      ? ["/images/products/dough-mixer-real.jpg"]
                      : product.slug === "planetary-mixer"
                        ? ["/images/products/planetary-mixer-real.jpg"]
                        : product.slug === "spiral-mixer"
                          ? ["/images/products/spiral-mixer-real.jpg"]
                          : product.slug === "double-deck-pizza-oven"
                            ? ["/images/products/double-deck-pizza-oven-real.jpg"]
                            : product.slug === "waffle-maker"
                              ? ["/images/products/waffle-maker-real.jpg"]
                              : product.slug === "double-deck-stone-base-pizza-oven"
                                ? ["/images/products/double-deck-stone-base-pizza-oven-real.jpg"]
                                : product.slug === "3-burner-north-indian-range"
                                  ? ["/images/products/3-burner-north-indian-range-real.jpg"]
                                  : product.slug === "2-1-burner-chinese-range-with-stockpot"
                                    ? ["/images/products/2-1-burner-chinese-range-with-stockpot-real.jpg"]
                                    : product.slug === "4-burner-continental-range-with-underdeck-electrical-oven"
                                      ? ["/images/products/4-burner-continental-range-with-underdeck-electrical-oven-real.jpg"]
                                      : product.slug === "tandoor-char-coal-tandoor-gas"
                                        ? [
                                            "/images/products/tandoor-real-1.jpg",
                                            "/images/products/tandoor-real-2.jpg",
                                            "/images/products/tandoor-real-3.jpg",
                                          ]
                                        : product.slug === "hot-plate-with-puffer"
                                          ? ["/images/products/hot-plate-with-puffer-real.jpg"]
                                          : product.slug === "idly-box-with-steam-generator"
                                            ? ["/images/products/idly-box-with-steam-generator-real.jpg"]
                                            : product.slug === "straight-glass-bakery-display"
                                              ? ["/images/products/straight-glass-bakery-display-real.jpg"]
                                              : product.slug === "cool-bakery-display"
                                                ? ["/images/products/cool-bakery-display-real.jpg"]
                                                : product.slug === "hot-bakery-display"
                                                  ? ["/images/products/hot-bakery-display-real.jpg"]
                                                  : product.slug === "work-table-with-overhead-shelf"
                                                    ? ["/images/products/work-table-with-overhead-shelf-real.jpg"]
                                                    : product.slug === "work-table-with-2-under-shelves"
                                                      ? ["/images/products/work-table-with-2-under-shelves-real.jpg"]
                                                      : product.slug === "4-sitting-folding-table"
                                                        ? ["/images/products/4-sitting-folding-table-real.jpg"]
                                                        : product.slug === "hi-rise-table-ss-top"
                                                          ? ["/images/products/hi-rise-table-ss-top-real.jpg"]
                                                          : product.slug === "multi-purpose-trolley"
                                                            ? ["/images/products/multi-purpose-trolley-real.jpg"]
                                                            : product.slug === "platform-trolley"
                                                              ? ["/images/products/platform-trolley-real.jpg"]
                                                              : product.slug === "electrical-steam-hot-bain-marie"
                                                                ? ["/images/products/electrical-steam-hot-bain-marie-real.jpg"]
                                                                : product.slug === "commercial-rice-cooker"
                                                                  ? ["/images/products/commercial-rice-cooker-real.jpg"]
                                                                  : product.slug === "rice-vessels"
                                                                    ? ["/images/products/rice-vessels-real.jpg"]
                                                                  : product.slug === "vertical-deep-freezer-2-doors"
                                                                    ? ["/images/products/vertical-deep-freezer-2-door-real.jpg"]
                                                                    : product.slug === "vertical-deep-freezer-3-doors"
                                                                      ? ["/images/products/vertical-deep-freezer-3-doors-real.jpg"]
                                                                      : product.slug === "vertical-deep-freezer-4-doors"
                                                                        ? ["/images/products/vertical-deep-freezer-4-doors-real.jpg"]
                                                                        : product.slug === "chest-freezer"
                                                                          ? ["/images/products/chest-freezer-real.png"]
                                                                          : product.slug === "salad-fridge"
                                                                            ? ["/images/products/salad-fridge-real.jpg"]
                                                                            : product.slug === "8-sitting-folding-table"
                                                                              ? ["/images/products/8-sitting-folding-table-real.jpg"]
                                                                              : product.slug === "restaurant-table"
                                                                                ? ["/images/products/restaurant-table-real.jpg"]
                                                                                : product.images ?? []
            )
              .slice(0, 3)
              .map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="aspect-square w-full overflow-hidden bg-slate-50">
                    <img
                      src={img}
                      alt={`${product.name} real unit view ${i + 1}`}
                      width={800}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-3 py-2 text-[11px] font-semibold text-slate-600">
                    Actual Unit View {i + 1}
                  </div>
                </div>
              ))}
          </div>

          <div className="lg:col-span-7 pt-1 lg:pl-4 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18181B] leading-tight">
              {product.name} — Built for High-Throughput {product.categoryName}.
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fabricated in our Hyderabad plant using {product.material} ({product.dimensions}), this {product.powerType} unit is engineered for non-stop commercial kitchens across Telangana, Andhra Pradesh, Karnataka, and Tamil Nadu—with zero dealer markups.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 text-xs font-semibold text-[#18181B]">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#18181B]" />
                <span>Factory-Direct Hyderabad Pricing</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#18181B]" />
                <span>{product.powerType} Commercial Grade</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#18181B]" />
                <span>Custom {product.dimensions} Sizing</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#18181B]" />
                <span>South India Delivery &amp; Support</span>
              </div>
            </div>
            <div className="pt-1">
              <a
                href={`https://wa.me/919811077500?text=${encodeURIComponent(
                  `Hi Hind Kitchen World, I want factory-direct pricing and details for ${product.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#18181B] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition-all hover:bg-slate-800"
              >
                <span>GET FACTORY-DIRECT QUOTE</span>
              </a>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* Product-Specific FAQ */}
      <div className="lg:col-span-12 border-t border-slate-200 pt-10 space-y-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#18181B]">
            PRODUCT QUESTIONS
          </div>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#18181B]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {[
            {
              q: `Can ${product.name} be customized to our kitchen dimensions?`,
              a: `Yes. While the standard size is ${product.dimensions}, our Hyderabad workshop fabricates custom dimensions and utility cutouts to match your kitchen layout.`,
            },
            {
              q: `What material grade is used in ${product.name}?`,
              a: `It is built with ${product.material} for food-grade hygiene, corrosion resistance, and continuous commercial duty.`,
            },
            {
              q: `Do you deliver and install ${product.name} across South India?`,
              a: `Yes. We supply and support installations across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and pan-India.`,
            },
            {
              q: `How do I request pricing or technical drawings for ${product.name}?`,
              a: `Add the unit to your inquiry cart or message us directly on WhatsApp for factory-direct pricing, MEP specs, and lead time.`,
            },
          ].map((faq) => (
            <details key={faq.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#18181B] transition-colors group-open:text-[#18181B]">
                <span>{faq.q}</span>
                <span className="shrink-0 text-lg font-normal text-[#18181B] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* Other Equipment */}
      {(() => {
        const others = PRODUCTS.filter(
          (p) => p.categorySlug !== product.categorySlug
        ).slice(0, 4);
        if (others.length === 0) return null;
        return (
          <div className="lg:col-span-12 border-t border-slate-200 pt-10 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#18181B]">
                  EXPLORE MORE CATEGORIES
                </div>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#18181B]">
                  Other Equipment
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs sm:text-sm font-bold text-[#18181B] hover:underline shrink-0"
              >
                View All Products
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

