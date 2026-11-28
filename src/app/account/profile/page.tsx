"use client";

import Link from "next/link";
import { Building2, Mail, Phone, ShieldCheck } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";
import { useStore } from "@/context/StoreContext";

export default function AccountProfilePage() {
  const { user } = useStore();

  return (
    <AccountShell
      title="Buyer Profile"
      subtitle="Your commercial contact, company registration, and GST billing details."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-5 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Primary Contact</div>
          <div className="text-lg font-bold text-slate-900">{user?.name || "Guest User"}</div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Mail className="h-4 w-4 text-slate-400" />
            <span>{user?.email || "Not signed in"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Phone className="h-4 w-4 text-slate-400" />
            <span>{user?.phone || "—"}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 p-5 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Business &amp; GSTIN</div>
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Building2 className="h-4 w-4 text-orange-600" />
            <span>{user?.company || "No company linked"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>GSTIN: {user?.gstin || "Pending verification"}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          href="/account/edit-profile"
          className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Edit Profile
        </Link>
        <Link
          href="/account/change-password"
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Change Password
        </Link>
      </div>
    </AccountShell>
  );
}

