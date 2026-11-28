"use client";

import { useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { MOCK_QUOTES, QuoteRecord } from "@/data/mockDb";

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState<QuoteRecord[]>(MOCK_QUOTES);

  const markQuoted = (id: string) => {
    setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status: "Quoted" } : q)));
  };

  return (
    <AdminShell
      title="B2B Quote Requests (BOQs)"
      subtitle="Review incoming turnkey kitchen inquiries, budget bands, and CAD layout requests."
    >
      <div className="space-y-4">
        {quotes.map((q) => (
          <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold text-orange-700">{q.id}</span>
                <h2 className="text-base font-bold text-slate-900">
                  {q.company} — {q.projectType}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                  {q.estimatedBudget}
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {q.status}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-600">{q.notes}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
              <span>
                Contact: {q.contactName} ({q.email} / {q.phone}) &bull; {q.requestedAt}
              </span>
              {q.status !== "Quoted" && (
                <button
                  type="button"
                  onClick={() => markQuoted(q.id)}
                  className="rounded-md bg-slate-900 px-3 py-1 font-semibold text-white hover:bg-slate-800"
                >
                  Mark BOQ Sent
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}

