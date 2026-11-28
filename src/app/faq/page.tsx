import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const FAQS = [
  {
    q: "Do you provide GST tax invoices for B2B purchases?",
    a: "Yes. Every order includes a compliant 18% GST tax invoice with your company GSTIN for full input tax credit.",
  },
  {
    q: "Can stainless steel tables and sinks be fabricated in custom dimensions?",
    a: "Yes. Our CNC fabrication unit builds custom lengths, depths, L-shaped corners, splashbacks, and undershelves within 5–7 business days.",
  },
  {
    q: "What warranty covers Hind Kitchen World machinery?",
    a: "Thermal and motor-driven equipment carries 12 to 18 months warranty; SS-304 structural fabrication carries a 36-month structural warranty.",
  },
  {
    q: "Do you handle pan-India shipping and installation?",
    a: "We ship wooden-crated equipment across India via insured commercial freight carriers, with optional onsite commissioning for turnkey setups.",
  },
  {
    q: "Are spare parts like heating elements, thermostats, and burners stocked?",
    a: "Yes, we maintain ready stock of all wear-and-tear components in New Delhi for 24–48 hour courier dispatch.",
  },
];

export default function FaqPage() {
  return (
    <div>
      <PageHeader
        title="Frequently Asked Questions"
        description="Answers on GST billing, custom stainless fabrication, lead times, freight, and warranty coverage."
        crumbs={[{ label: "FAQ" }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-4">
        {FAQS.map((item) => (
          <div key={item.q} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">{item.q}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.a}</p>
          </div>
        ))}

        <div className="rounded-xl border border-slate-200 bg-slate-100 p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm font-medium text-slate-800">
            Still have technical or installation questions?
          </div>
          <Link
            href="/support"
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Contact Technical Support
          </Link>
        </div>
      </div>
    </div>
  );
}

