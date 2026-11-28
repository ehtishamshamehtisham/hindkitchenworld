import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const INDUSTRIES = [
  {
    title: "Hotels, Resorts & Banquet Halls",
    summary: "900-series modular hot lines, bulk tilting pans, pastry commissaries, and scullery pot-wash zones.",
    collection: "hotel-banquet-heavy-duty",
  },
  {
    title: "Cloud Kitchens & Multi-Brand Commissaries",
    summary: "Space-optimized prep tables, twin fryers, under-counter refrigeration, and modular exhaust hoods.",
    collection: "cloud-kitchen-starter-pack",
  },
  {
    title: "Artisan Bakeries, Patisseries & Cafes",
    summary: "Stone-hearth electric deck ovens, spiral dough mixers, proofers, and curved-glass cold displays.",
    collection: "artisan-bakery-suite",
  },
  {
    title: "QSR Chains, Shawarma & Food Courts",
    summary: "High-margin vertical ceramic shawarma broilers, contact grills, and fast-recovery electric fryers.",
    collection: "qsr-shawarma-grill-line",
  },
  {
    title: "Hospitals, Hostels & Industrial Canteens",
    summary: "Hygienic SS-304 dining counters, heated bain-maries, bulk rice boilers, and triple-compartment sinks.",
    collection: "hotel-banquet-heavy-duty",
  },
  {
    title: "Central Food Processing & Catering",
    summary: "36-tray rotary rack ovens, heavy dough dividers, and custom stainless steel transport trolleys.",
    collection: "artisan-bakery-suite",
  },
];

export default function IndustriesPage() {
  return (
    <div>
      <PageHeader
        title="Industries We Serve"
        description="Purpose-built commercial kitchen workflows tailored to foodservice throughput, space constraints, and FSSAI hygiene norms."
        crumbs={[{ label: "Industries" }]}
      />
      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <div key={ind.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{ind.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{ind.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <Link href={`/collections/${ind.collection}`} className="text-orange-700 hover:underline">
                  View Recommended Suite &rarr;
                </Link>
                <Link href="/request-a-quote" className="text-slate-700 hover:text-slate-900">
                  Get Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

