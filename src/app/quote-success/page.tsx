import Link from "next/link";
import { CheckCircle2, PhoneCall } from "lucide-react";

export default async function QuoteSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; company?: string }>;
}) {
  const { ref = "QT-2026-501", company = "your kitchen project" } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
          Reference: {ref}
        </span>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Quote Request Received!</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Our commercial engineering desk has logged your inquiry for{" "}
          <span className="font-semibold text-slate-900">{company}</span>. A project specialist will send your
          itemized BOQ, power-load summary, and freight estimate within 24 business hours.
        </p>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 flex items-center justify-center gap-2">
          <PhoneCall className="h-4 w-4 text-orange-600" />
          <span>Need urgent dispatch? Call our Project Desk: +91 11 4089 2200</span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/shop"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Continue Browsing Catalog
          </Link>
          <Link
            href="/custom-kitchen-solutions"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Turnkey Solutions
          </Link>
        </div>
      </div>
    </div>
  );
}

