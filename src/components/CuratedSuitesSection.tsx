import Link from "next/link";
import {
  ArrowRight,
  Award,
  Flame,
  Fuel,
  Gauge,
  Layers,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Weight,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

export type SuiteSpecIcon =
  | "flame"
  | "thermometer"
  | "layers"
  | "fuel"
  | "shield"
  | "snowflake"
  | "award"
  | "gauge"
  | "weight";

export interface CuratedSuiteSpec {
  label: string;
  shortLabel?: string;
  value: string;
  shortValue?: string;
  icon: SuiteSpecIcon;
}

export interface CuratedSuiteItem {
  badge: string;
  tag: string;
  shortTag?: string;
  title: string;
  slug: string;
  image: string;
  reverse: boolean;
  description: string;
  shortDescription?: string;
  specs: CuratedSuiteSpec[];
}

function SpecIcon({ name }: { name: SuiteSpecIcon }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-[#8F471F]";
  switch (name) {
    case "flame":
      return <Flame className={cls} />;
    case "thermometer":
      return <Thermometer className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "fuel":
      return <Fuel className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "snowflake":
      return <Snowflake className={cls} />;
    case "award":
      return <Award className={cls} />;
    case "gauge":
      return <Gauge className={cls} />;
    case "weight":
      return <Weight className={cls} />;
  }
}

export function CuratedSuitesSection({ suites }: { suites: CuratedSuiteItem[] }) {
  return (
    <section className="border-b border-slate-100 bg-white py-12 sm:py-16">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-14 space-y-6 sm:space-y-8">
        <Reveal>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
              ARCHITECTURAL LOOKBOOK
            </div>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#13233A] sm:text-2xl lg:text-3xl">
              Curated Heavy Equipment Suites
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Modular lines configured to integrate seamlessly with kitchen MEP and ventilation drawings.
            </p>
          </div>
        </Reveal>

        {/* MOBILE VIEW (< 768px): Compact card (<480px) -> Horizontal detail card (480px-767px) */}
        <div className="space-y-3 md:hidden">
          {suites.map((suite) => (
            <Reveal key={suite.slug}>
              <Link
                href={`/collections/${suite.slug}`}
                className="group flex items-center gap-3 min-[480px]:gap-4 rounded-2xl border border-slate-200 bg-white p-2.5 min-[480px]:p-3.5 transition-all duration-300 hover:border-[#13233A]/35 hover:shadow-md"
              >
                <div className="h-20 w-20 min-[480px]:h-28 min-[480px]:w-36 sm:w-44 shrink-0 overflow-hidden rounded-xl bg-white">
                  <img
                    src={suite.image}
                    alt={suite.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1 min-[480px]:space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[8px] min-[480px]:text-[9px] font-bold uppercase tracking-wider">
                    <span className="rounded bg-orange-50 px-2 py-0.5 text-[#8F471F]">
                      {suite.badge}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                      {suite.shortTag || suite.tag}
                    </span>
                  </div>

                  <h3 className="text-[13px] min-[480px]:text-sm font-extrabold leading-snug text-[#13233A]">
                    {suite.title}
                  </h3>

                  <p className="hidden min-[480px]:line-clamp-2 text-[11px] leading-relaxed text-slate-500">
                    {suite.shortDescription || suite.description}
                  </p>

                  <div className="hidden min-[480px]:inline-flex items-center gap-1.5 pt-0.5 text-[11px] font-bold text-[#8F471F]">
                    <span>View Collection</span>
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 text-[#8F471F] min-[480px]:hidden transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          ))}
        </div>

        {/* TABLET / IPAD VIEW (768px - 1023px): Clean 2x2 Architectural Grid */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-5 lg:hidden">
          {suites.map((suite) => (
            <Reveal key={suite.slug}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-[#13233A]/35 hover:shadow-md">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-wider">
                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[#8F471F]">
                      {suite.badge}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-600">
                      {suite.tag}
                    </span>
                  </div>

                  <div className="mt-3 overflow-hidden rounded-xl bg-white">
                    <img
                      src={suite.image}
                      alt={suite.title}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <h3 className="mt-3 text-base font-extrabold text-[#13233A]">{suite.title}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 line-clamp-2">
                    {suite.description}
                  </p>

                  <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 text-[11px]">
                    {suite.specs.map((sp) => (
                      <div key={sp.label} className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-500 shrink-0">
                          <SpecIcon name={sp.icon} />
                          <span>{sp.shortLabel || sp.label}</span>
                        </span>
                        <span className="font-semibold text-[#13233A] text-right truncate">
                          {sp.shortValue || sp.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 pt-1">
                  <Link
                    href={`/collections/${suite.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8F471F] hover:underline"
                  >
                    <span>View Collection</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* DESKTOP VIEW (1024px+): Preserved Alternating Lookbook Layout with Flush Image Border */}
        <div className="hidden lg:block space-y-6">
          {suites.map((suite) => (
            <Reveal key={suite.slug}>
              <div className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch transition-all duration-300 hover:border-[#13233A]/35 hover:shadow-md">
                <div
                  className={`overflow-hidden bg-white lg:col-span-6 ${
                    suite.reverse
                      ? "lg:order-2 lg:border-l lg:border-slate-100"
                      : "lg:border-r lg:border-slate-100"
                  }`}
                >
                  <img
                    src={suite.image}
                    alt={suite.title}
                    className="h-full min-h-[340px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div
                  className={`flex flex-col justify-center space-y-4 p-7 xl:p-8 lg:col-span-6 ${
                    suite.reverse ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-bold uppercase tracking-wider">
                    <span className="rounded bg-orange-50 px-2.5 py-1 text-[#8F471F]">
                      {suite.badge}
                    </span>
                    <span className="text-slate-400">{suite.tag}</span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-[#13233A]">{suite.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{suite.description}</p>

                  <div className="space-y-2 border-t border-slate-100 pt-3 text-xs">
                    {suite.specs.map((sp) => (
                      <div key={sp.label} className="flex items-center justify-between gap-4">
                        <span className="text-slate-500">{sp.label}</span>
                        <span className="font-semibold text-[#13233A] text-right">{sp.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/collections/${suite.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8F471F] hover:underline"
                    >
                      <span>VIEW COLLECTION</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

