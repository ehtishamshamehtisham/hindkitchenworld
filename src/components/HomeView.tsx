import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChefHat,
  CheckCircle2,
  Cpu,
  Factory,
  MessageSquare,
  ShieldCheck,
  Star,
  Store,
  Truck,
  Utensils,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CategoryShowcaseGrid } from "@/components/CategoryShowcaseGrid";
import { CuratedSuitesSection, CuratedSuiteItem } from "@/components/CuratedSuitesSection";
import { getCategoryBySlug, getProductsByCategory } from "@/data/catalog";

const HERO_MARQUEE_ITEMS = [
  "AISI-304 FOOD-GRADE STAINLESS",
  "±0.1MM CNC LASER TOLERANCE",
  "450°C STONE HEARTH DECKS",
  "99.9% ARGON TIG WELDING",
  "48-HR THERMAL BURN-IN TEST",
  "24/7 COMMERCIAL DUTY CYCLE",
  "ISO 9001:2015 CERTIFIED PLANT",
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
    badge: "24 CONFIGURATIONS",
    tag: "Thermal Efficiency A+",
    shortTag: "Thermal A+",
    title: "The Bakery Collection",
    slug: "artisan-bakery-suite",
    image: "/images/cat-bakery.jpg",
    reverse: false,
    description:
      "Engineered for industrial crust development, moisture retention, and uniform heat dispersion across large artisan bread batches and high-output pastry production.",
    shortDescription: "Industrial crust development and uniform heat dispersion for large batches.",
    specs: [
      { label: "Hearth Base:", value: "Cordierite Stone Plates", icon: "flame" },
      { label: "Temperature Variance:", shortLabel: "Temp. Variance:", value: "±1.5°C Digital Stability", icon: "thermometer" },
      { label: "Deck Capacity:", value: "Up to 12 Trays (400×600mm)", icon: "layers" },
    ],
  },
  {
    badge: "32 CONFIGURATIONS",
    tag: "High BTU Thermal Core",
    shortTag: "High BTU Core",
    title: "Professional Cooking Collection",
    slug: "hotel-banquet-heavy-duty",
    image: "/images/cat-cooking.jpg",
    reverse: true,
    description:
      "Built to withstand intense restaurant rush-hour demands. Heavy cast-iron pan rests, pilot-controlled brass burners, and easy-clean removable grease troughs.",
    shortDescription: "Built for intensive restaurant demands with heavy-duty cast-iron burners.",
    specs: [
      { label: "Burner Rating:", value: "Up to 35,000 BTU/hr per Head", icon: "flame" },
      { label: "Gas Compatibility:", value: "LPG & Piped Natural Gas (PNG)", shortValue: "LPG & PNG", icon: "fuel" },
      { label: "Safety System:", value: "Thermocouple Flame Failure Protection", shortValue: "Thermocouple Flame Protection", icon: "shield" },
    ],
  },
  {
    badge: "18 CONFIGURATIONS",
    tag: "Thermal & Chill Wells",
    shortTag: "Thermal & Chill",
    title: "Food Service Collection",
    slug: "qsr-shawarma-grill-line",
    image: "/images/cat-display.jpg",
    reverse: false,
    description:
      "Designed for luxury hotel banquets, executive cafeteria lines, and front-of-house servery spaces requiring pristine architectural aesthetics with steady thermal control.",
    shortDescription: "Designed for hotel banquets and front-of-house service lines.",
    specs: [
      { label: "Temperature Range:", shortLabel: "Temp. Range:", value: "+2°C to +8°C / +65°C to +85°C", icon: "thermometer" },
      { label: "Glass Profile:", value: "8mm Toughened Clear Float", icon: "layers" },
      { label: "Insulation:", value: "High-Density CFC-Free Polyurethane", icon: "snowflake" },
    ],
  },
  {
    badge: "CUSTOM BUILT",
    tag: "AISI 304 / 316 Heavy",
    shortTag: "AISI 304 / 316",
    title: "Stainless Steel Collection",
    slug: "cloud-kitchen-starter-pack",
    image: "/images/cat-fabrication.jpg",
    reverse: true,
    description:
      "The hygienic backbone of every serious kitchen. Custom fabricated preparation tables, continuous perimeter sinks, overhead exhaust hoods, and heavy-load storage racking.",
    shortDescription: "Custom fabricated prep tables, sinks, hoods, and storage systems.",
    specs: [
      { label: "Material Certification:", value: "Certified Virgin Prime Coil", icon: "award" },
      { label: "Corner Finish:", value: "Sanitary Coved Radius Welds", shortValue: "Sanitary Coved Welds", icon: "gauge" },
      { label: "Load Capacity:", value: "500kg+ Distributed Deck Load", icon: "weight" },
    ],
  },
];

const INDUSTRIES = [
  {
    icon: Building2,
    title: "Hotels & Resorts",
    desc: "Bespoke banquet cooking lines, heavy cold suites, and 24-hr room service batteries.",
    tag: "BANQUET READY",
  },
  {
    icon: Utensils,
    title: "Restaurants & Cafes",
    desc: "Compact high-output cooking blocks, undercounter cold tables, and speed ranges.",
    tag: "FAST TURNAROUND",
  },
  {
    icon: ChefHat,
    title: "Bakeries",
    desc: "Multi-deck stone ovens, continuous spiral kneaders, and precision humidity proofers.",
    tag: "ARTISAN SCALE",
  },
  {
    icon: Store,
    title: "Cloud Kitchens",
    desc: "High-density modular cooking bays, efficient ducting lines, and rugged fabrication.",
    tag: "MODULAR FOOTPRINT",
  },
  {
    icon: Truck,
    title: "Catering Services",
    desc: "Heavy portable bulk cooking ranges, insulated food transport, and volume fryers.",
    tag: "MOBILE ROBUSTNESS",
  },
  {
    icon: Factory,
    title: "Food Production",
    desc: "Continuous automated slicing, industrial paste grinders, and bulk kettle cookers.",
    tag: "INDUSTRIAL BATCH",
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
    num: "01",
    title: "Direct Manufacturer",
    desc: "Zero middleman margins, direct engineering accountability, and straightforward factory-level warranty enforcement on every component.",
    tag: "DIRECT PLANT SUPPLY",
  },
  {
    num: "02",
    title: "Heavy-Duty Duty Cycle",
    desc: "Engineered for grueling 18-to-24 hour nonstop shifts in fast-paced commercial kitchens without thermal decay or structural fatigue.",
    tag: "24/7 COMMERCIAL DUTY",
  },
  {
    num: "03",
    title: "Custom Fabrication",
    desc: "Bespoke dimensions tailored to match architectural blueprints, existing ventilation duct drops, and specific gas utility lines.",
    tag: "CAD & BIM COMPATIBLE",
  },
  {
    num: "04",
    title: "Dedicated Spares & Support",
    desc: "In-stock heating elements, thermostats, motors, and certified technicians ready for rapid dispatch to prevent kitchen downtime.",
    tag: "PRIORITY AMC COVERAGE",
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
    <div className="bg-white text-[#13233A]">
      {/* 1. PURE WHITE ARCHITECTURAL HERO WITH ANIMATION */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        <div aria-hidden="true" className="hero-blueprint-grid pointer-events-none absolute inset-0" />

        <div className="relative w-full px-4 py-14 min-[480px]:py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-14">
          <div className="mx-auto max-w-4xl text-center space-y-5 min-[480px]:space-y-6">
            <h1 className="animate-fade-up text-[26px] min-[480px]:text-4xl font-extrabold uppercase tracking-tight text-[#13233A] sm:text-5xl xl:text-[58px] leading-[1.08] min-[480px]:leading-[1.05]">
              EVERYTHING YOUR COMMERCIAL KITCHEN NEEDS.
            </h1>

            <p className="animate-fade-up-1 mx-auto max-w-2xl text-sm text-slate-600 leading-relaxed sm:text-[15px]">
              Manufactured in Hyderabad and supplied across South India — Telangana, Karnataka, Andhra
              Pradesh, and beyond. Heavy-duty equipment for professional kitchens, industrial bakeries, and
              multi-location culinary operations built with certified AISI-304 stainless steel.
            </p>

            <div className="animate-fade-up-2 flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 rounded-md bg-[#13233A] px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md"
              >
                <span>EXPLORE PRODUCTS</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Continuous Spec Marquee */}
        <div className="animate-fade-up-3 relative overflow-hidden border-t border-slate-100 bg-white py-3.5">
          <div className="animate-marquee items-center gap-10 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
            {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8F471F]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SHOP BY EQUIPMENT CATEGORY (2-col mobile, 4x2 grid tablet/desktop) */}
      <section className="border-b border-slate-100 bg-white py-12 sm:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-6">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="hidden md:block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  SHOP BY EQUIPMENT CATEGORY
                </div>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#13233A] sm:text-2xl md:text-3xl">
                  <span className="md:hidden">Shop by Category</span>
                  <span className="hidden md:inline">Commercial Kitchen Equipment</span>
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#8F471F] hover:underline shrink-0"
              >
                <span className="md:hidden">View All</span>
                <span className="hidden md:inline">View All Categories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <CategoryShowcaseGrid categories={EQUIPMENT_CATEGORIES} />
        </div>
      </section>

      {/* 3. CURATED HEAVY EQUIPMENT SUITES (RESPONSIVE LOOKBOOK) */}
      <CuratedSuitesSection suites={CURATED_SUITES} />

      {/* 4. INDUSTRIES WE SERVE */}
      <section className="border-b border-slate-100 bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-8">
          <Reveal>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                TAILORED DEPLOYMENTS
              </div>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#13233A] sm:text-3xl">
                Industries We Serve
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Reveal key={ind.title} delay={idx * 60}>
                  <Link
                    href="/industries"
                    className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#13233A]/40 hover:shadow-md"
                  >
                    <div>
                      <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#13233A] transition-colors group-hover:border-[#8F471F] group-hover:text-[#8F471F]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-bold text-[#13233A]">{ind.title}</h3>
                      <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">{ind.desc}</p>
                    </div>
                    <div className="mt-5 border-t border-slate-100 pt-3 text-[9px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#8F471F]">
                      {ind.tag}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4B. CLIENT REVIEWS (CONTINUOUS MOVING MARQUEE) */}
      <section className="overflow-hidden border-b border-slate-100 bg-slate-50/40 py-12 sm:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  CLIENT REVIEWS
                </div>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#13233A] sm:text-2xl lg:text-3xl">
                  Trusted by Commercial Kitchens
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#13233A]">
                <span className="flex items-center gap-0.5 text-amber-500">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span>4.9 / 5 Rating &bull; 1,800+ Kitchens</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-6 sm:mt-8 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-14 bg-gradient-to-r from-slate-50/90 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-14 bg-gradient-to-l from-slate-50/90 to-transparent" />

          <div className="animate-reviews-marquee items-stretch gap-4 sm:gap-5 px-4 sm:px-6">
            {[...CLIENT_REVIEWS, ...CLIENT_REVIEWS].map((rev, idx) => (
              <div
                key={`${rev.name}-${idx}`}
                className="flex w-[275px] sm:w-[320px] lg:w-[345px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-[#13233A]/35 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-3.5">
                  <span className="inline-block rounded bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#8F471F]">
                    {rev.equipment}
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-[#13233A]">{rev.name}</div>
                    <div className="text-[11px] text-slate-500">{rev.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MANUFACTURING & CUSTOM FABRICATION */}
      <section className="border-b border-slate-100 bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  HYDERABAD WORKSHOP
                </div>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#13233A] sm:text-3xl">
                  Manufacturing &amp; Custom Fabrication
                </h2>
              </div>
              <Link
                href="/custom-kitchen-solutions"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#8F471F] hover:underline shrink-0"
              >
                <span>Explore Custom Solutions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "AISI-304 Food-Grade Steel",
                desc: "Heavy-gauge certified stainless steel sheets for corrosion resistance, hygiene, and 24/7 commercial durability.",
              },
              {
                title: "Precision CNC & Argon TIG",
                desc: "CAD-accurate laser cutting and continuous argon TIG seam welding for leak-proof, sanitary kitchen surfaces.",
              },
              {
                title: "Bespoke Layout Sizing",
                desc: "Custom dimensions, under-shelf configurations, and MEP-ready cutouts built to your exact floor plan.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#13233A]/35 hover:shadow-md"
              >
                <h3 className="text-base font-bold text-[#13233A]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PROJECT GALLERY */}
      <section className="border-b border-slate-100 bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  COMPLETED INSTALLATIONS
                </div>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#13233A] sm:text-3xl">
                  Project Gallery
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#8F471F] hover:underline shrink-0"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                title: "Commercial Kitchen Lineup",
                image: "/images/categories/cooking-equipment.png",
              },
              {
                title: "Industrial Bakery Setup",
                image: "/images/categories/bakery-equipment.png",
              },
              {
                title: "Stainless Fabrication Bay",
                image: "/images/categories/stainless-steel-equipment.png",
              },
              {
                title: "Display & Pastry Counters",
                image: "/images/categories/food-display-equipment.png",
              },
            ].map((shot) => (
              <Link
                key={shot.title}
                href="/gallery"
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden bg-white">
                  <img
                    src={shot.image}
                    alt={shot.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3.5 py-3 text-xs font-bold text-[#13233A] group-hover:text-[#8F471F] transition-colors">
                  {shot.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HOW WE WORK */}
      <section className="border-b border-slate-100 bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                TURNKEY EXECUTION
              </div>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#13233A] sm:text-3xl">
                How We Work
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Requirements",
                desc: "Share your menu, capacity, and kitchen floor plan with our engineering team.",
              },
              {
                step: "02",
                title: "Planning",
                desc: "We finalize equipment sizing, MEP/ventilation alignment, and fabrication drawings.",
              },
              {
                step: "03",
                title: "Manufacturing",
                desc: "Fabricated in-house in Hyderabad with AISI-304 stainless steel and rigorous testing.",
              },
              {
                step: "04",
                title: "Delivery",
                desc: "Timely dispatch, installation support, and after-sales service across South India.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#13233A]/35 hover:shadow-md"
              >
                <div className="text-2xl font-extrabold text-slate-200">{item.step}</div>
                <h3 className="mt-3 text-base font-bold text-[#13233A]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-b border-slate-100 bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-10">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                COMMON QUESTIONS
              </div>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#13233A] sm:text-3xl">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed sm:text-sm">
                Everything you need to know about our Hyderabad manufacturing, South India delivery, custom sizing, and warranty.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
            {[
              {
                q: "Do you manufacture all equipment in-house in Hyderabad?",
                a: "Yes. Every stainless steel table, sink, range, oven, and display counter is fabricated in our Hyderabad facility using certified AISI-304 food-grade stainless steel.",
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
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#13233A] transition-colors group-open:text-[#8F471F] sm:text-base">
                  <span>{item.q}</span>
                  <span className="shrink-0 text-lg font-normal text-[#8F471F] transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE MANUFACTURING ADVANTAGE */}
      <section className="bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-12">
          <div className="space-y-6">
            <Reveal>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  INSTITUTIONAL VALUE
                </div>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#13233A] sm:text-3xl">
                  The Manufacturing Advantage
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ADVANTAGES.map((adv, idx) => (
                <Reveal key={adv.num} delay={idx * 75}>
                  <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#13233A]/35 hover:shadow-md">
                    <div>
                      <div className="text-2xl font-extrabold text-slate-200">{adv.num}</div>
                      <h3 className="mt-3 text-base font-bold text-[#13233A]">{adv.title}</h3>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">{adv.desc}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {adv.num === "01" && <Factory className="h-3.5 w-3.5 text-[#8F471F]" />}
                      {adv.num === "02" && <Cpu className="h-3.5 w-3.5 text-[#8F471F]" />}
                      {adv.num === "03" && <ShieldCheck className="h-3.5 w-3.5 text-[#8F471F]" />}
                      {adv.num === "04" && <CheckCircle2 className="h-3.5 w-3.5 text-[#8F471F]" />}
                      <span>{adv.tag}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 7. TURNKEY CONSULTATION CTA BOX (PURE WHITE) */}
          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12">
              <div className="mx-auto max-w-2xl space-y-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8F471F]">
                  TURNKEY ENGINEERING CONSULTATION
                </div>
                <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#13233A] sm:text-4xl">
                  LET&apos;S BUILD YOUR PROFESSIONAL KITCHEN.
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed sm:text-sm">
                  Whether you are launching a flagship restaurant or upgrading an industrial bakery line, our
                  engineering team manufactures custom equipment built to your exact layout specifications.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-6 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#13233A] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#13233A]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>CONTACT ON WHATSAPP</span>
                  </Link>
                </div>

                <div className="pt-2 text-[11px] text-slate-400">
                  Send your kitchen layout plan (.DWG, .PDF, or CAD sketch) for an engineering quote within 24 hours.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
