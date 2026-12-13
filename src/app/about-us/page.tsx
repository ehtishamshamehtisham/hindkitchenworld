import { Award, Building2, CheckCircle2, Compass, Flame, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const PLANT_METRICS = [
  {
    icon: Building2,
    value: "Balanagar, Hyd",
    label: "Manufacturing Facility",
    detail: "Hyderabad, Telangana - 500018",
  },
  {
    icon: Flame,
    value: "LPG • Steam • Elec",
    label: "Multi-Operated Equipment",
    detail: "Burners, ovens, chillers & counters",
  },
  {
    icon: Compass,
    value: "AutoCAD + Install",
    label: "End-to-End Planning",
    detail: "Designed for optimum space usage",
  },
  {
    icon: CheckCircle2,
    value: "1,800+",
    label: "Commercial Kitchens",
    detail: "Hotels, bakeries, canteens & hospitals",
  },
];

const CORE_HIGHLIGHTS = [
  "Direct factory manufacturing in Balanagar, Hyderabad with zero middleman markups",
  "Full range of SS-304 equipment: Chinese & Indian burners, ovens, chillers, sinks & counters",
  "LPG, Steam, and Electrical commercial equipment engineered for continuous shifts",
  "Complete kitchen planning, AutoCAD layout design, manufacturing, and installation",
];

const SECTORS_SERVED = [
  "Hotels & Resorts",
  "Restaurants & Bakeries",
  "Banquets & Clubs",
  "Industrial Canteens",
  "Hospitals & Institutions",
  "Armed Forces & Catering",
];

export default function AboutUsPage() {
  return (
    <div className="bg-white text-[#13233A]">
      <PageHeader
        badge="HIND COMMERCIAL KITCHEN EQUIPMENT • HYDERABAD"
        title="About Hind Kitchen World"
        description="Manufacturing and supplying high-precision stainless steel commercial kitchen equipment from Balanagar, Hyderabad."
        crumbs={[{ label: "About Us" }]}
      />

      <div className="w-full px-4 py-8 sm:px-8 sm:py-12 lg:px-12 xl:px-14 space-y-10 sm:space-y-12">
        {/* Company Overview + Founder Profile */}
        <section className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center space-y-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                OUR COMPANY
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#13233A] sm:text-3xl leading-tight">
                Precision Commercial Kitchen Equipment Manufacturer in Hyderabad
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Based in Balanagar, Hyderabad (Telangana),{" "}
              <span className="font-semibold text-[#13233A]">Hind Commercial Kitchen Equipment</span>{" "}
              manufactures and supplies stainless steel commercial kitchen machinery—from Chinese
              and Indian burners, hot plates, and idly machines to deck ovens, tilting braising
              pans, pastry chillers, food display counters, sinks, and exhaust systems.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We plan, AutoCAD design, manufacture, and install LPG, Steam, and Electrical
              equipment built for higher productivity, compact footprints, and long service life.
            </p>

            <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
              {CORE_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-2">
              {SECTORS_SERVED.map((sector) => (
                <span
                  key={sector}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          {/* Leadership Profile */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col justify-center">
            <div className="p-4 sm:p-6 flex items-center justify-center">
              <img
                src="/images/founder-profile.jpg"
                alt="Founder — Hind Commercial Kitchen Equipment"
                className="h-64 w-64 sm:h-72 sm:w-72 rounded-2xl object-cover object-top"
              />
            </div>
            <div className="px-5 pb-5 sm:px-6 sm:pb-6 space-y-3 text-center lg:text-left">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  LEADERSHIP &amp; ENGINEERING
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-[#13233A]">
                  Hind Commercial Kitchen Equipment
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Direct Manufacturer • Balanagar, Hyderabad, Telangana - 18
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold text-slate-700">
                <a
                  href="tel:+918297181555"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 hover:border-[#13233A] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8F471F]" />
                  <span>+91 82971 81555</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#13233A] px-3.5 py-2 text-white hover:bg-[#8F471F] transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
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
                <div className="text-lg sm:text-xl font-extrabold tracking-tight text-[#13233A]">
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
