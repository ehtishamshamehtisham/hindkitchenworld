"use client";

import { AdminShell } from "@/components/AdminShell";
import { useStore } from "@/context/StoreContext";

export default function AdminInquiriesPage() {
  const { inquiries, resolveInquiry } = useStore();

  return (
    <AdminShell
      title="Customer Inquiries & Tickets"
      subtitle="Contact form messages, custom fabrication CAD queries, and technical support tickets."
    >
      <div className="space-y-3">
        {inquiries.map((inq) => (
          <div
            key={inq.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-500">{inq.id}</span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {inq.channel}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    inq.status === "Resolved"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {inq.status}
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900">{inq.subject}</div>
              <div className="text-xs text-slate-500">
                From {inq.name} ({inq.email}) on {inq.createdAt}
              </div>
            </div>
            {inq.status !== "Resolved" && (
              <button
                type="button"
                onClick={() => resolveInquiry(inq.id)}
                className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 shrink-0"
              >
                Mark Resolved
              </button>
            )}
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
