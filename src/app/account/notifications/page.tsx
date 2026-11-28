"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";

export default function AccountNotificationsPage() {
  const [prefs, setPrefs] = useState({
    orderUpdates: true,
    quoteAlerts: true,
    amcReminders: true,
    catalogLaunches: false,
  });

  const toggle = (key: keyof typeof prefs) =>
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <AccountShell
      title="Notification Preferences"
      subtitle="Control dispatch alerts, B2B quote responses, and preventive AMC service reminders."
    >
      <div className="space-y-4 max-w-xl">
        {[
          {
            key: "orderUpdates" as const,
            title: "Order & Freight Dispatch Alerts",
            desc: "SMS and email updates when equipment leaves our New Delhi fabrication unit.",
          },
          {
            key: "quoteAlerts" as const,
            title: "B2B Quote & CAD Layout Notifications",
            desc: "Instant alerts when engineers upload your BOQ or custom kitchen layout.",
          },
          {
            key: "amcReminders" as const,
            title: "Warranty & AMC Service Reminders",
            desc: "Scheduled maintenance alerts for ovens, mixers, and refrigeration compressors.",
          },
          {
            key: "catalogLaunches" as const,
            title: "New Commercial Machinery Releases",
            desc: "Quarterly digest of newly engineered lines and bulk clearance offers.",
          },
        ].map((item) => (
          <div
            key={item.key}
            className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 p-4"
          >
            <div className="flex items-start gap-3">
              <Bell className="h-4 w-4 text-orange-600 mt-1 shrink-0" />
              <div>
                <div className="text-sm font-bold text-slate-900">{item.title}</div>
                <div className="text-xs text-slate-600">{item.desc}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggle(item.key)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                prefs[item.key]
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {prefs[item.key] ? "Enabled" : "Muted"}
            </button>
          </div>
        ))}
      </div>
    </AccountShell>
  );
}

