"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";

export default function AdminSettingsPage() {
  const [companyName, setCompanyName] = useState("Hind Kitchen World Pvt. Ltd.");
  const [gstRate, setGstRate] = useState("18");
  const [salesEmail, setSalesEmail] = useState("sales@hindkitchenworld.com");
  const [dispatchLeadDays, setDispatchLeadDays] = useState("2");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AdminShell
      title="Store & Operations Settings"
      subtitle="Configure company GST billing defaults, sales routing, and standard dispatch SLA."
    >
      <form onSubmit={handleSave} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 max-w-2xl">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Legal Entity Name</label>
          <input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">Default GST Rate (%)</label>
            <input
              type="number"
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              In-Stock Dispatch SLA (Days)
            </label>
            <input
              type="number"
              value={dispatchLeadDays}
              onChange={(e) => setDispatchLeadDays(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Quote &amp; Sales Routing Email</label>
          <input
            type="email"
            value={salesEmail}
            onChange={(e) => setSalesEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>

        {saved && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            <span>Admin settings saved.</span>
          </div>
        )}

        <button
          type="submit"
          className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Save Settings
        </button>
      </form>
    </AdminShell>
  );
}

