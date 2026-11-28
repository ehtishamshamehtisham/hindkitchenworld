import { Award, Building2, CheckCircle2, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

const PLANT_METRICS = [
  {
    icon: Building2,
    value: "45,000 sq.ft.",
    label: "Manufacturing & R&D Plant",
    detail: "Okhla Industrial Area, New Delhi",
  },
  {
    icon: Users,
    value: "140+",
    label: "Engineers, Welders & Techs",
    detail: "In-house fabrication & service teams",
  },
  {
    icon: Award,
    value: "ISO 9001:2015",
    label: "Certified Quality System",
    detail: "Batch-inspected prime stainless steel",
  },
  {
    icon: CheckCircle2,
    value: "1,800+",
    label: "Commercial Kitchens",
    detail: "Commissioned across 26 Indian states",
  },
];

const CORE_HIGHLIGHTS = [
  "Direct factory manufacturing with zero middleman markups",
  "100% virgin AISI 304 food-grade stainless steel construction",
  "Dedicated 2D/3D MEP layout & ventilation planning support",
  "Nationwide crated freight and ready stocked spare parts",
];

export default function AboutUsPage() {
  return (
    <div className="bg-white text-[#13233A]">
      <PageHeader
        badge="DIRECT MANUFACTURER • EST. 2011"
        title="About Hind Kitchen World"
        description="Engineering commercial kitchens, artisan bakery lines, and heavy-duty AISI-304 fabrication for hospitality leaders."
        crumbs={[{ label: "About Us" }]}
      />

      <div className="w-full px-4 py-8 sm:px-8 sm:py-12 lg:px-12 xl:px-14 space-y-10 sm:space-y-12">
        {/* Core Company Story + Facility Image */}
        <section className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                OUR COMPANY
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#13233A] sm:text-3xl leading-tight">
                Built in India for Continuous-Duty Commercial Kitchens
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Founded in 2011, Hind Kitchen World combines precision CNC sheet-metal fabrication with
              certified gas and electric thermal engineering. Every deck oven, continental range, dough
              mixer, and stainless workstation is tested under full load before leaving our New Delhi
              manufacturing facility.
            </p>

            <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
              {CORE_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <img
              src="/images/cat-fabrication.jpg"
              alt="Hind Kitchen World commercial kitchen installation"
              className="h-64 sm:h-80 lg:h-full lg:min-h-[340px] w-full object-cover"
            />
          </div>
        </section>

        {/* Key Facility Numbers */}
        <section className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {PLANT_METRICS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition-all hover:border-[#13233A]/35 hover:shadow-sm"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#8F471F]">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#13233A]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-bold text-slate-700">{stat.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{stat.detail}</div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
