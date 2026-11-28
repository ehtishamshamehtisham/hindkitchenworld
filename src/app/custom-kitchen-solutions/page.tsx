import Link from "next/link";
import { Compass, Ruler, Wrench } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export default function CustomKitchenSolutionsPage() {
  return (
    <div>
      <PageHeader
        title="Custom Turnkey Kitchen Solutions"
        description="End-to-end commercial kitchen design, MEP load schedules, custom SS-304 fabrication, exhaust hood ducting, and commissioning."
        badge="Turnkey Engineering"
        crumbs={[{ label: "Custom Kitchen Solutions" }]}
        action={
          <Link
            href="/request-a-quote"
            className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Book Free Layout Consultation
          </Link>
        }
      />

      <div className="w-full px-4 py-12 sm:px-8 lg:px-12 xl:px-14 space-y-10">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              step: "Phase 01",
              icon: Ruler,
              title: "Site Survey & Workflow Zoning",
              desc: "We map receiving, cold storage, hot line, bakery, and dirty-dish return zones to eliminate cross-traffic.",
            },
            {
              step: "Phase 02",
              icon: Compass,
              title: "2D CAD + Utility MEP Schedule",
              desc: "Receive exact plumbing drain points, 3-phase electrical load kW ratings, LPG manifold specs, and CFM exhaust sizing.",
            },
            {
              step: "Phase 03",
              icon: Wrench,
              title: "Fabrication, Install & Handover",
              desc: "Custom stainless tables, wall hoods, and thermal lines are installed, tested, and handed over with staff training.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-700">{item.step}</span>
                  <Icon className="h-5 w-5 text-slate-700" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-slate-900 p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Have a floor plan ready?</h3>
            <p className="text-sm text-slate-300 mt-1">
              Submit your square footage and concept to receive an itemized equipment BOQ within 48 hours.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 shrink-0 text-center"
          >
            Request Turnkey Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

