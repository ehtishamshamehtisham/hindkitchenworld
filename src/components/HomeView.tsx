import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  CakeSlice,
  Calendar,
  Coffee,
  CookingPot,
  Croissant,
  FileText,
  Layers,
  MapPin,
  MessageSquare,
  Star,
  Utensils,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CategoryShowcaseGrid } from "@/components/CategoryShowcaseGrid";
import { CuratedSuitesSection, CuratedSuiteItem } from "@/components/CuratedSuitesSection";
import { TopSellingCarousel } from "@/components/TopSellingCarousel";
import { GsapHomeEffects } from "@/components/GsapHomeEffects";
import { PRODUCTS, getCategoryBySlug, getProductsByCategory } from "@/data/catalog";

const TOP_SELLING_PRODUCTS = [
  ...PRODUCTS.filter((p) => p.featured && (p.images?.length ?? 0) > 0),
  ...PRODUCTS.filter((p) => !p.featured && (p.images?.length ?? 0) > 0),
].slice(0, 15);

const HERO_MARQUEE_ITEMS = [
  "AISI-304 FOOD-GRADE STAINLESS",
  "±0.1MM CNC LASER TOLERANCE",
  "450°C STONE HEARTH DECKS",
  "99.9% ARGON TIG WELDING",
  "48-HR THERMAL BURN-IN TEST",
  "24/7 COMMERCIAL DUTY CYCLE",
  "HYDERABAD PLANT • SOUTH INDIA SUPPLY",
];

const EQUIPMENT_CATEGORIES_BASE = [
  {
    title: "Bakery Equipment",
    slug: "bakery-equipment",
    image: "/images/cat-bakery.jpg",
  },
  {
    title: "Commercial Ovens",
    slug: "commercial-ovens",
    image: "/images/cat-ovens.jpg",
  },
  {
    title: "Cooking Equipment",
    slug: "cooking-equipment",
    image: "/images/cat-cooking.jpg",
  },
  {
    title: "Dough Preparation",
    slug: "dough-preparation",
    image: "/images/cat-dough.jpg",
  },
  {
    title: "Food Display Equipment",
    slug: "food-display-equipment",
    image: "/images/cat-display.jpg",
  },
  {
    title: "Stainless Steel Equipment",
    slug: "stainless-steel-equipment",
    image: "/images/cat-fabrication.jpg",
  },
  {
    title: "Shawarma Machines",
    slug: "shawarma-machines",
    image: "/images/cat-shawarma.jpg",
  },
  {
    title: "Sinks & Wash Stations",
    slug: "sinks-wash-stations",
    image: "/images/cat-sinks.jpg",
  },
  {
    title: "Chinese & Fast Food Equipment",
    slug: "chinese-fast-food-equipment",
    image: "/images/cat-chinese-fast-food.jpg",
  },
];

const EQUIPMENT_CATEGORIES = EQUIPMENT_CATEGORIES_BASE.map((item) => {
  const meta = getCategoryBySlug(item.slug);
  const products = getProductsByCategory(item.slug);
  return {
    ...item,
    badge: meta?.badge || "Commercial Line",
    description: meta?.description || "",
    highlights: meta?.highlights || [],
    equipmentNames: products.map((p) => p.name),
  };
});

const CURATED_SUITES: CuratedSuiteItem[] = [
  {
    eyebrow: "SUITE 01 · ARTISAN BOULANGERIE",
    title: "Artisan Sourdough & Hearth Suite",
    slug: "artisan-bakery-suite",
    image: "/images/hero-bakery-editorial.jpg",
    reverse: false,
    description:
      "Complete stone-hearth baking line pairing a 3-deck steam oven, 60kg spiral mixer, and 2-door retarder proofer.",
    specs: [
      { label: "OUTPUT", value: "180 Loaves / Hr" },
      { label: "FOOTPRINT", value: "4.2m × 2.8m" },
    ],
    techInfo: "3-PHASE · 24.5 KW",
  },
  {
    eyebrow: "SUITE 02 · PATISSERIE & VIENNOISERIE",
    title: "High-Volume Patisserie & Lamination Line",
    slug: "patisserie-lamination-suite",
    image: "/images/products/rotary-oven-1.jpg",
    reverse: true,
    description:
      "Matched 16-tray rotary rack oven, honed marble lamination table, and precision humidity proofer for laminated pastries.",
    specs: [
      { label: "CAPACITY", value: "16 Trays / Batch" },
      { label: "SURFACE", value: "30mm Honed Marble" },
    ],
    techInfo: "ELECTRIC / DIESEL · 32 KW",
  },
  {
    eyebrow: "SUITE 03 · HOSPITALITY HOT LINE",
    title: "Hotel & Banquet Cooking Suite",
    slug: "hotel-banquet-heavy-duty",
    image: "/images/suites/suite-cooking.jpg",
    reverse: false,
    description:
      "Built to withstand intense restaurant rush-hour demands. Heavy cast-iron pan rests, pilot-controlled brass burners, and easy-clean removable grease troughs.",
    specs: [
      { label: "BURNER RATING", value: "35,000 BTU/hr per Head" },
      { label: "GAS COMPATIBILITY", value: "LPG & PNG" },
    ],
    techInfo: "THERMOCOUPLE FLAME PROTECTION",
  },
  {
    eyebrow: "SUITE 04 · AISI-304 FABRICATION",
    title: "SS Fabrication & Cloud Kitchen Suite",
    slug: "cloud-kitchen-starter-pack",
    image: "/images/suites/suite-stainless.jpg",
    reverse: true,
    description:
      "The hygienic backbone of every serious kitchen. Custom fabricated preparation tables, continuous perimeter sinks, overhead exhaust hoods, and heavy-load storage racking.",
    specs: [
      { label: "MATERIAL GRADE", value: "Virgin Prime SS-304" },
      { label: "LOAD CAPACITY", value: "500kg+ Deck Load" },
    ],
    techInfo: "SANITARY COVED RADIUS WELDS",
  },
];

const INDUSTRIES = [
  {
    icon: Croissant,
    title: "Artisan Bakeries",
  },
  {
    icon: BedDouble,
    title: "5-Star Hotels",
  },
  {
    icon: CakeSlice,
    title: "Patisserie Chains",
  },
  {
    icon: CookingPot,
    title: "Cloud Kitchens",
  },
  {
    icon: Coffee,
    title: "QSR & Cafés",
  },
  {
    icon: Utensils,
    title: "Central Commissaries",
  },
];

const FABRICATION_STAGES = [
  {
    stage: "STAGE 01",
    metric: "Tolerance: ±0.1mm",
    title: "Micro-Tolerance CNC Laser Cutting",
    desc: "Fiber laser cutting systems ensure CAD-accurate cut edges, zero burrs, and interlock precision on every stainless sheet.",
    footerLeft: "Fiber Optical Head",
    footerRight: "Clean Edge Cut",
    image: "/images/mfg-cnc.jpg",
  },
  {
    stage: "STAGE 02",
    metric: "Gas Shield: 99.9% Argon",
    title: "Full Argon TIG Continuous Welding",
    desc: "Continuous seam argon TIG welds prevent bacteria entrapment in seams and guarantee 100% leak-proof wash bays and fluid tanks.",
    footerLeft: "Sanitary Coving",
    footerRight: "Hygienic Finish",
    image: "/images/mfg-tig.jpg",
  },
  {
    stage: "STAGE 03",
    metric: "Burn-In: 48 Hours",
    title: "Mirror Finishing & Thermal Testing",
    desc: "Every unit undergoes strict burn-in thermal profiling, insulation thermography, and mechanical load verification before dispatch.",
    footerLeft: "Sensor Profiling",
    footerRight: "Pre-Dispatch Validated",
    image: "/images/mfg-testing.jpg",
  },
];

const ADVANTAGES = [
  {
    label: "ADVANTAGE 01",
    title: "1.6mm SS-304 Steel",
    desc: "Zero thin-gauge shortcuts. Food-grade austenitic stainless steel resists steam, salt, and acid corrosion.",
  },
  {
    label: "ADVANTAGE 02",
    title: "72-Hour Burn-In",
    desc: "Every oven, combi steamer, and range is thermally stress-tested prior to crating for dispatch.",
  },
  {
    label: "ADVANTAGE 03",
    title: "Standardized Spares",
    desc: "European thermostats, brass gas valves, and modular heating elements stocked for 24-hour dispatch.",
  },
  {
    label: "ADVANTAGE 04",
    title: "24-Month Warranty",
    desc: "Backed by direct factory service engineers across metro hubs and regional culinary centers.",
  },
];

const CLIENT_REVIEWS = [
  {
    name: "Aarav Mehta",
    company: "Crust & Crumb Bakery, New Delhi",
    equipment: "3-Deck Bakery Oven & Spiral Mixer",
    quote:
      "Consistent stone-hearth baking temperature across 14-hour daily production runs. Zero thermal drop between consecutive batches.",
  },
  {
    name: "Vikramjit Singh",
    company: "Grand Imperial Resorts, Jaipur",
    equipment: "6-Burner Range & Custom SS Line",
    quote:
      "The 16G SS-304 fabrication and seamless Argon welds matched our MEP drawings to the millimeter. Installation was effortless.",
  },
  {
    name: "Rohan Kapoor",
    company: "Spice Route Kitchens, Mumbai",
    equipment: "Cloud Kitchen Cooking & Wash Suites",
    quote:
      "We standardized 12 delivery outlets with Hind Kitchen World ranges and double-bowl sinks. Crated delivery arrived right on schedule.",
  },
  {
    name: "Farhan Siddiqui",
    company: "Al-Bait Shawarma & Grill, Bengaluru",
    equipment: "Gas Shawarma Towers & Display",
    quote:
      "Even ceramic burner heat and sturdy stainless steel housing built for rush hours. Their spares team dispatched a valve within 24 hours.",
  },
  {
    name: "Neha Kulkarni",
    company: "Sugar & Grain Patisserie, Pune",
    equipment: "Curved Glass Showcase & Proofer",
    quote:
      "Humidity control in the proofer and zero glass condensation on our chilled cake displays elevated our daily counter presentation.",
  },
  {
    name: "Rajeshwar Nair",
    company: "Annapurna Bulk Catering, Hyderabad",
    equipment: "Tilting Brat Pans & Triple Sink Line",
    quote:
      "Handles 1,500+ meal prep cycles effortlessly. Heavy gauge frames stay rock solid without flexing under bulk vessel loads.",
  },
];

export function HomeView() {
  return (
    <div className="bg-[#FAF9F6] text-[#171717]">
      <GsapHomeEffects />
      {/* 1. EDITORIAL HERO (#FAF9F6 SURFACE + #00452F CTA) */}
      <section className="border-b border-[#E5E2DC] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1280px] px-[14px] pt-6 pb-6 sm:px-6 md:pt-12 md:pb-10 lg:px-8 lg:pt-14">
          <div className="mx-auto max-w-[820px] text-center">
            <p
              className="text-[9.5px] md:text-[11px] font-medium uppercase text-[#806A45]"
              style={{
                fontFamily: "var(--font-mono), var(--font-inter), monospace",
                letterSpacing: "1.2px",
              }}
            >
              MANUFACTURED IN HYDERABAD &middot; SS-304 COMMERCIAL GRADE
            </p>

            <h1
              className="mx-auto mt-3.5 md:mt-6 max-w-[820px] text-[28px] md:text-[48px] lg:text-[62px] font-semibold text-[#171717] leading-[1.12] md:leading-[1.06] tracking-normal"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Complete Commercial
              <br />
              Kitchen Equipment
              <br />
              Built for Scale
            </h1>

            <p
              className="mx-auto mt-3.5 md:mt-5 max-w-[600px] text-[13px] md:text-[15px] lg:text-[16px] font-normal leading-[1.55] text-[#626262]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Hind Kitchen World manufactures heavy-duty cooking ranges, stone hearth deck ovens,
              spiral mixers, and custom SS-304 fabrication for hotels, bakeries, cloud kitchens,
              and institutional cafeterias.
            </p>

            <div
              className="mt-5 md:mt-7 flex w-full flex-col items-stretch justify-center gap-2 md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-3"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              <Link
                href="/products"
                className="inline-flex h-[44px] w-full md:w-auto md:h-[46px] lg:h-[48px] items-center justify-center rounded-[2px] bg-[#003522] md:bg-[#00452F] px-5 md:px-7 text-[13px] md:text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#003423]"
              >
                Browse Equipment
              </Link>
              <Link
                href="/request-a-quote"
                className="inline-flex h-[44px] w-full md:w-auto md:h-[46px] lg:h-[48px] items-center justify-center rounded-[2px] border border-[#87958C] bg-white md:bg-transparent px-5 md:px-7 text-[13px] md:text-[14px] font-medium text-[#173C2D] transition-colors duration-200 hover:border-[#00452F] hover:text-[#00452F]"
              >
                Request Custom Quote
              </Link>
            </div>
          </div>

          <div className="mt-6 md:mt-9 w-full overflow-hidden">
            <img
              src="/images/hero-bakery-editorial.jpg"
              alt="Commercial bakery with stainless-steel multi-deck oven, copper exhaust hood, and arched windows"
              className="block h-[200px] md:h-[400px] lg:h-[540px] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 2. SHOP BY EQUIPMENT CATEGORY */}
      <section className="border-b border-[#E5E2DC] bg-[#F5F4F0] py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-[12px] sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
          <Reveal>
            <div className="mx-auto max-w-[650px] text-center">
              <p
                className="text-[9.5px] sm:text-[11px] font-medium uppercase text-[#806A45]"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  letterSpacing: "1px",
                }}
              >
                EQUIPMENT TAXONOMY
              </p>
              <h2
                className="mt-2 sm:mt-3 text-[24px] sm:text-[36px] lg:text-[40px] font-semibold text-[#171717] leading-[1.15]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Shop by Equipment Category
              </h2>
              <p
                className="mx-auto mt-2 sm:mt-3.5 max-w-[650px] text-[12px] sm:text-[16px] font-normal leading-[1.5] sm:leading-[1.6] text-[#626262]"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Eight specialized fabrication lines engineered for bakeries, patisseries, and commercial kitchens.
              </p>
            </div>
          </Reveal>

          <CategoryShowcaseGrid categories={EQUIPMENT_CATEGORIES} />
        </div>
      </section>

      {/* 2B. TOP SELLING PRODUCTS */}
      <section className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-[12px] sm:px-6 lg:px-8 space-y-5 sm:space-y-10">
          <Reveal>
            <div className="mx-auto max-w-[680px] text-center">
              <p
                className="text-[9.5px] sm:text-[11px] font-medium uppercase text-[#806A45]"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  letterSpacing: "1px",
                }}
              >
                BESTSELLING MACHINERY
              </p>
              <h2
                className="mt-2 sm:mt-3 text-[24px] sm:text-[36px] lg:text-[40px] font-semibold text-[#171717] leading-[1.15]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Top Selling Products
              </h2>
              <p
                className="mx-auto mt-2 sm:mt-3.5 max-w-[680px] text-[12px] sm:text-[16px] font-normal leading-[1.5] sm:leading-[1.6] text-[#626262]"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Fifteen high-demand commercial units stocked for rapid dispatch across India and export markets.
              </p>
            </div>
          </Reveal>

          <TopSellingCarousel products={TOP_SELLING_PRODUCTS} />
        </div>
      </section>

      {/* 2C. THE STUDIO SHOWROOM — FULL-WIDTH EDITORIAL OVERLAY */}
      <section
        className="relative flex min-h-[320px] w-full flex-col items-center justify-center overflow-hidden px-5 py-10 text-center md:min-h-[480px] md:px-6 md:py-14 lg:min-h-[580px]"
        style={{
          backgroundImage: "url('/images/banners/studio-showcase-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0, 55, 39, 0.78)" }}
        />

        <div className="relative z-10 flex w-full max-w-[900px] flex-col items-center text-center">
          <p
            className="text-[10px] md:text-[12px] font-semibold uppercase tracking-[1px] text-white"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            THE STUDIO SHOWROOM
          </p>

          <h2
            className="mt-3 md:mt-[32px] max-w-[750px] text-[26px] font-semibold leading-[1.08] text-white md:text-[40px] lg:text-[52px]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Engineered for Live Service
            <br />
            &amp; High-Output Bakeries
          </h2>

          <p
            className="mt-3 md:mt-[30px] max-w-[850px] text-[13px] font-normal leading-[1.6] md:leading-[1.7] text-[#F4F4F0] md:text-[19px]"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Test our deck ovens, spiral mixers, and brass-valve ranges in person before specifying your floor plan.
          </p>

          <Link
            href="/products"
            className="mt-5 md:mt-[32px] inline-flex h-[44px] md:h-[66px] items-center justify-center gap-2.5 md:gap-3 rounded-[2px] bg-white px-7 md:px-[40px] text-[13px] md:text-[16px] font-semibold text-[#003927] transition-colors hover:bg-[#F5F4F0]"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            <span>SHOP NOW</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </Link>
        </div>
      </section>

      {/* 3. CURATED HEAVY EQUIPMENT SUITES (RESPONSIVE LOOKBOOK) */}
      <CuratedSuitesSection suites={CURATED_SUITES} />

      {/* 4. INDUSTRIES WE SERVE */}
      <section className="w-full bg-[#F5F4F0] pt-14 pb-14 lg:pt-[80px] lg:pb-[75px]">
        <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p
              className="text-[12px] font-medium uppercase tracking-[1px] text-[#806A45]"
              style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              SECTORS
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.15] text-[#171717] lg:text-[42px]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Industries We Serve
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-[20px] md:grid-cols-3 lg:mt-[55px] lg:grid-cols-6">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.title}
                  href="/industries"
                  className="flex h-[145px] flex-col items-center justify-center rounded-[2px] border border-[#D2D0C9] bg-white p-4 text-center transition-colors hover:border-[#806A45] sm:p-[24px] md:h-[164px]"
                >
                  <Icon className="h-[28px] w-[28px] shrink-0 text-[#00452F]" strokeWidth={2.5} />
                  <h3
                    className="mt-[16px] text-[15px] font-medium leading-[1.5] text-[#171717] sm:text-[17px] lg:text-[19px]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {ind.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4B. CLIENT TESTIMONIALS */}
      <section className="w-full overflow-hidden bg-[#FAF9F6] py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full px-4 text-center sm:px-6">
          <p
            className="text-[12px] font-medium uppercase tracking-[1px] text-[#806A45]"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            CLIENT TESTIMONIALS
          </p>

          <h2
            className="mt-3 text-[30px] font-semibold leading-[1.15] text-[#171717] sm:text-[34px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Trusted by Commercial Kitchens
          </h2>

          <div className="mt-5 flex justify-center">
            <div
              className="inline-flex items-center gap-2 rounded-[24px] border border-[#D2D0C9] bg-transparent px-[18px] py-[7px] text-[12px] text-[#171717] sm:text-[13px]"
              style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              <Star className="h-3.5 w-3.5 fill-[#A67C35] text-[#A67C35]" />
              <span>4.9 / 5.0 &middot; 1,800+ COMMERCIAL KITCHENS</span>
            </div>
          </div>
        </div>

        <div
          role="region"
          aria-label="Client testimonials carousel"
          className="mt-10 w-full overflow-hidden pb-2 lg:mt-14"
        >
          <div className="animate-reviews-marquee items-stretch gap-5 pr-5 sm:gap-[30px] sm:pr-[30px]">
            {[...CLIENT_REVIEWS, ...CLIENT_REVIEWS].map((rev, idx) => (
              <article
                key={`${rev.name}-${idx}`}
                aria-hidden={idx >= CLIENT_REVIEWS.length ? true : undefined}
                className="flex min-h-[240px] w-[calc(100vw-48px)] max-w-[400px] shrink-0 flex-col justify-between rounded-[2px] border border-[#D2D0C9] bg-white p-[22px] lg:h-[263px] lg:w-[400px] lg:p-[30px]"
              >
                <p
                  className="line-clamp-4 text-left text-[15px] font-normal leading-[1.7] text-[#626262] lg:text-[17px] lg:leading-[1.75]"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  &ldquo;{rev.quote}&rdquo;
                </p>

                <div className="mt-[20px] border-t border-[#D8D6D0] pt-[14px] text-left">
                  <div
                    className="text-[17px] font-medium text-[#171717] lg:text-[19px]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {rev.name}
                  </div>
                  <div
                    className="mt-1 text-[12px] font-medium uppercase tracking-[0.5px] text-[#806A45]"
                    style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                  >
                    {rev.company.replace(/,\s*/g, " · ")}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PROJECT GALLERY */}
      <section className="w-full bg-[#F5F4F0] py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p
              className="text-[12px] font-medium uppercase tracking-[1px] text-[#806A45]"
              style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              COMMISSIONED SITES
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.15] text-[#171717] lg:text-[42px]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Project Gallery
            </h2>
            <div className="mt-4 flex justify-center">
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#00452F] transition-opacity hover:opacity-80 sm:text-[16px]"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                <span>Request Full Installation Portfolio</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:gap-[20px] lg:mt-[60px] lg:grid-cols-4 lg:auto-rows-[110px]">
            {[
              {
                alt: "3-burner commercial range live flame test",
                image: "/images/gallery/factory-3.jpg",
                gridClass: "lg:col-start-1 lg:row-start-1 lg:row-span-2",
              },
              {
                alt: "Hind Commercial Kitchen Solutions refrigerated display counter",
                image: "/images/gallery/factory-9.jpg",
                gridClass: "lg:col-start-2 lg:row-start-1 lg:row-span-2",
              },
              {
                alt: "Stainless steel buffet and bain-marie service line",
                image: "/images/gallery/factory-10.jpg",
                gridClass: "lg:col-start-3 lg:row-start-1 lg:row-span-3",
              },
              {
                alt: "Curved glass LED illuminated bakery display counters",
                image: "/images/gallery/factory-23.jpg",
                gridClass: "lg:col-start-4 lg:row-start-1 lg:row-span-3",
              },
              {
                alt: "Commercial rotary rack bakery oven",
                image: "/images/gallery/factory-5.jpg",
                gridClass: "lg:col-start-1 lg:row-start-3 lg:row-span-2",
              },
              {
                alt: "Full commercial kitchen setup with exhaust hood and storage racks",
                image: "/images/gallery/factory-29.jpg",
                gridClass: "lg:col-start-2 lg:row-start-3 lg:row-span-2",
              },
              {
                alt: "3-burner heavy-duty Chinese wok range",
                image: "/images/gallery/factory-6.jpg",
                gridClass: "lg:col-start-3 lg:row-start-4 lg:row-span-2",
              },
              {
                alt: "Fresh Juice Point stainless steel glass display counter",
                image: "/images/gallery/factory-40.jpg",
                gridClass: "lg:col-start-4 lg:row-start-4 lg:row-span-2",
              },
            ].map((shot) => (
              <Link
                key={shot.image}
                href="/gallery"
                className={`group block h-[170px] w-full overflow-hidden rounded-[2px] bg-[#E8E6E0] sm:h-[220px] md:h-[260px] lg:h-auto ${shot.gridClass}`}
              >
                <img
                  src={shot.image}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HOW WE WORK */}
      <section className="w-full bg-[#FAF9F6] py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p
              className="text-[12px] font-medium uppercase tracking-[1px] text-[#806A45]"
              style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              COMMISSIONING PROCESS
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.15] text-[#171717] lg:text-[42px]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              How We Work
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-[30px] md:grid-cols-2 lg:mt-[58px] lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Site & Menu Audit",
                desc: "We review your daily output targets, utility loads, and floor dimensions to size every oven and prep station.",
              },
              {
                step: "02",
                title: "CAD & MEP Blueprint",
                desc: "Receive 2D/3D equipment layouts with exact electrical, gas, drainage, and exhaust hood coordinates.",
              },
              {
                step: "03",
                title: "Precision Fabrication",
                desc: "Laser-cut 16-gauge SS-304 assembly, TIG-welded seams, and 72-hour thermal burn-in testing on our floor.",
              },
              {
                step: "04",
                title: "On-Site Commissioning",
                desc: "Factory engineers install, calibrate burners and PID controllers, and train your culinary brigade.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex h-full flex-col rounded-[2px] border border-[#D2D0C9] bg-white p-[26px] text-left md:p-8 lg:min-h-[385px] lg:p-[40px]"
              >
                <div
                  className="mb-[24px] text-[38px] font-semibold leading-none text-[#8A601C] lg:text-[44px]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {item.step}
                </div>
                <h3
                  className="mb-[18px] text-[26px] font-semibold leading-[1.3] text-[#171717] lg:text-[30px]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[15px] font-normal leading-[1.75] text-[#626262] lg:text-[17px]"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. THE MANUFACTURING ADVANTAGE */}
      <section className="w-full bg-[#F5F4F0] py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p
              className="text-[12px] font-medium uppercase tracking-[1px] text-[#806A45]"
              style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              FACTORY STANDARDS
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.15] text-[#171717] lg:text-[42px]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              The Manufacturing Advantage
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-[30px] md:grid-cols-2 lg:mt-[58px] lg:grid-cols-4">
            {ADVANTAGES.map((adv) => (
              <div
                key={adv.label}
                className="flex h-full flex-col rounded-[2px] border border-[#D2D0C9] bg-white p-[26px] text-left md:p-8 lg:min-h-[342px] lg:p-[40px]"
              >
                <div
                  className="mb-[24px] text-[11px] font-medium uppercase tracking-[0.5px] text-[#806A45] lg:text-[12px]"
                  style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                >
                  {adv.label}
                </div>
                <h3
                  className="mb-[18px] text-[25px] font-semibold leading-[1.35] text-[#171717] lg:text-[29px]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {adv.title}
                </h3>
                <p
                  className="text-[15px] font-normal leading-[1.75] text-[#626262] lg:text-[17px]"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full bg-[#FAF9F6] py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[680px] text-center">
            <p
              className="text-[12px] font-medium uppercase tracking-[1px] text-[#806A45]"
              style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              TECHNICAL &amp; LOGISTICS
            </p>
            <h2
              className="mt-3 text-[32px] font-semibold leading-[1.15] text-[#171717] lg:text-[42px]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Frequently Asked Questions
            </h2>
            <p
              className="mt-3.5 text-[15px] font-normal leading-[1.6] text-[#626262] md:text-[16px]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Everything you need to know about our Hyderabad manufacturing, South India delivery, custom sizing, and warranty.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-[880px] divide-y divide-[#D8D6D0] rounded-[2px] border border-[#D2D0C9] bg-white lg:mt-[52px]">
            {[
              {
                q: "Do you manufacture all equipment in-house in Hyderabad?",
                a: "Yes. Every stainless steel table, sink, range, oven, and display counter is fabricated in our Hyderabad facility using AISI-304 food-grade stainless steel.",
              },
              {
                q: "Which regions do you supply and install across?",
                a: "We supply and support commercial kitchens across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and pan-India for turnkey projects.",
              },
              {
                q: "Can we order custom dimensions for our kitchen layout?",
                a: "Yes. Share your floor plan or required dimensions on WhatsApp or via our Contact page, and our engineering team will fabricate equipment to your exact measurements.",
              },
              {
                q: "What warranty and after-sales support do you provide?",
                a: "All equipment includes a manufacturer warranty on fabrication and components, backed by dedicated service support across South India.",
              },
            ].map((item) => (
              <details key={item.q} className="group px-5 py-5 sm:px-8 sm:py-6">
                <summary
                  className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[16px] font-medium leading-[1.4] text-[#171717] sm:text-[18px]"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <span>{item.q}</span>
                  <span className="shrink-0 text-[22px] font-light leading-none text-[#00452F] transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p
                  className="mt-3.5 text-[14px] font-normal leading-[1.7] text-[#626262] sm:text-[16px]"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TURNKEY CONSULTATION CTA BOX */}
      <section className="w-full bg-[#F5F4F0] px-4 py-14 sm:px-6 md:py-20 lg:py-24">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center rounded-[2px] bg-[#003522] px-[22px] py-[55px] text-center md:px-10 md:py-14 lg:min-h-[482px] lg:px-[50px] lg:py-[70px]">
          <p
            className="text-[13px] font-semibold uppercase tracking-[0.8px] text-white"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            DIRECT FACTORY DESK
          </p>

          <h2
            className="mt-6 text-[32px] font-semibold leading-[1.15] text-white md:text-[40px] lg:mt-[34px] lg:whitespace-nowrap lg:text-[52px]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Turnkey Engineering Consultation
          </h2>

          <p
            className="mt-5 max-w-[850px] text-[15px] font-normal leading-[1.7] text-[#F4F4F0] md:text-[18px] lg:mt-[24px] lg:text-[20px]"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Planning a new artisan bakery, hotel kitchen, or central commissary? Speak directly with our fabrication engineers for custom sizing and factory-direct pricing.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center sm:gap-[20px] lg:mt-[40px]">
            <a
              href={`https://wa.me/918297181555?text=${encodeURIComponent(
                "Hello Hind Kitchen World, I would like a turnkey commercial kitchen consultation."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[66px] items-center justify-center gap-3 rounded-[2px] bg-[#956019] px-[40px] text-[16px] font-semibold text-white transition-colors hover:bg-[#7F5114]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>CONTACT ON WHATSAPP</span>
            </a>

            <Link
              href="/request-a-quote"
              className="inline-flex h-[66px] items-center justify-center gap-3 rounded-[2px] bg-white px-[40px] text-[16px] font-semibold text-[#003522] transition-colors hover:bg-[#F5F4F0]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              <span>REQUEST B2B QUOTE</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
