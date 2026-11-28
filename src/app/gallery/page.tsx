"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

type GalleryCategory =
  | "All"
  | "Commercial Kitchens"
  | "Bakery & Ovens"
  | "Display & Cold"
  | "Factory Craft";

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  href?: string;
}

const FILTER_TABS: GalleryCategory[] = [
  "All",
  "Commercial Kitchens",
  "Bakery & Ovens",
  "Display & Cold",
  "Factory Craft",
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "hero-kitchen",
    title: "Modular Island & Hot-Line Block",
    subtitle: "Integrated MEP ducting, central cooking suites, and SS-304 prep counters.",
    category: "Commercial Kitchens",
    image: "/images/hero-kitchen.jpg",
    href: "/shop",
  },
  {
    id: "chef-fabrication",
    title: "Stainless Steel Prep & Service Line",
    subtitle: "Heavy-gauge 16G AISI-304 perimeter tables and undercounter storage.",
    category: "Commercial Kitchens",
    image: "/images/cat-fabrication.jpg",
    href: "/categories/stainless-steel-equipment",
  },
  {
    id: "bakery-suite",
    title: "Rotary Rack & Double-Deck Bakery Line",
    subtitle: "Matched high-volume baking configuration with proofers and rack trolleys.",
    category: "Bakery & Ovens",
    image: "/images/cat-bakery.jpg",
    href: "/categories/bakery-equipment",
  },
  {
    id: "combi-oven",
    title: "Digital Combi & Convection Oven",
    subtitle: "Precision steam injection and PID digital stability for consistent output.",
    category: "Bakery & Ovens",
    image: "/images/cat-ovens.jpg",
    href: "/categories/commercial-ovens",
  },
  {
    id: "cooking-range",
    title: "6-Burner Continental & Wok Range",
    subtitle: "Heavy cast-iron trivet grates and pilot-controlled brass burner heads.",
    category: "Commercial Kitchens",
    image: "/images/cat-cooking.jpg",
    href: "/categories/cooking-equipment",
  },
  {
    id: "dough-mixers",
    title: "Spiral & Planetary Dough Mixers",
    subtitle: "Dual-speed heavy torque kneaders with SS-304 safety bowl guards.",
    category: "Bakery & Ovens",
    image: "/images/cat-dough.jpg",
    href: "/categories/dough-preparation",
  },
  {
    id: "display-showcase",
    title: "Curved Glass Patisserie Showcase",
    subtitle: "8mm toughened clear float glass with warm LED shelf merchandising.",
    category: "Display & Cold",
    image: "/images/cat-display.jpg",
    href: "/categories/food-display-equipment",
  },
  {
    id: "shawarma-machine",
    title: "Vertical Gas Shawarma Rotisserie",
    subtitle: "3-burner radiant ceramic tower with removable drip tray and motorized spit.",
    category: "Commercial Kitchens",
    image: "/images/cat-shawarma.jpg",
    href: "/categories/shawarma-machines",
  },
  {
    id: "wash-station",
    title: "3-Bay Sanitary Pot-Wash Station",
    subtitle: "Continuous Argon TIG coved sink bowls with integrated drainboard.",
    category: "Display & Cold",
    image: "/images/cat-sinks.jpg",
    href: "/categories/sinks-wash-stations",
  },
  {
    id: "mfg-cnc",
    title: "±0.1mm CNC Fiber Laser Profiling",
    subtitle: "Automated CAD-guided sheet cutting inside our Okhla facility.",
    category: "Factory Craft",
    image: "/images/mfg-cnc.jpg",
    href: "/about-us",
  },
  {
    id: "mfg-tig",
    title: "99.9% Argon Sanitary TIG Welding",
    subtitle: "Seamless leak-proof joints engineered for hygiene compliance.",
    category: "Factory Craft",
    image: "/images/mfg-tig.jpg",
    href: "/about-us",
  },
  {
    id: "mfg-testing",
    title: "48-Hour Thermal & QA Profiling",
    subtitle: "Full-load burn-in validation before crated pan-India dispatch.",
    category: "Factory Craft",
    image: "/images/mfg-testing.jpg",
    href: "/about-us",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeLightbox =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  return (
    <div className="bg-white text-[#13233A]">
      <PageHeader
        badge="EQUIPMENT & FACTORY PORTFOLIO"
        title="Equipment & Kitchen Gallery"
        description="Browse commissioned kitchen lines, bakery suites, refrigerated displays, and in-house SS-304 fabrication."
        crumbs={[{ label: "Gallery" }]}
        action={
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#13233A] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            <span>Shop Equipment</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="w-full px-4 py-6 sm:px-8 sm:py-10 lg:px-12 xl:px-14 space-y-6 sm:space-y-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const active = tab === activeCategory;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "border-[#13233A] bg-[#13233A] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-medium text-slate-500">
            Showing {visibleItems.length} photos
          </span>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:gap-6">
          {visibleItems.map((item, idx) => (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-[#13233A]/40 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50 text-left focus:outline-none"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-[#13233A] opacity-90 shadow-sm transition-all group-hover:opacity-100 group-hover:scale-105">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-3">
                <div>
                  <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8F471F]">
                    {item.category}
                  </span>
                  <h2 className="mt-2 text-sm sm:text-base font-extrabold text-[#13233A]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.subtitle}</p>
                </div>

                {item.href && (
                  <div className="border-t border-slate-100 pt-2.5">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8F471F] hover:underline"
                    >
                      <span>View Equipment</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer Modal */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <img
                src={activeLightbox.image}
                alt={activeLightbox.title}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#13233A] shadow-md hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-[#13233A] shadow-md hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-[#13233A] shadow-md hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F471F]">
                  {activeLightbox.category} &bull; {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <h3 className="mt-0.5 text-base font-extrabold text-[#13233A]">
                  {activeLightbox.title}
                </h3>
                <p className="text-xs text-slate-600">{activeLightbox.subtitle}</p>
              </div>
              {activeLightbox.href && (
                <Link
                  href={activeLightbox.href}
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#13233A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
                >
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

