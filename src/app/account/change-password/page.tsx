"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";

export default function AccountChangePasswordPage() {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [updated, setUpdated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPw && newPw === confirmPw) {
      setUpdated(true);
      setCurrentPw("");
      setNewPw("");
      setConfirmPw("");
    }
  };

  return (
    <AccountShell title="Change Password" subtitle="Keep your commercial procurement account secure.">
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Current Password</label>
          <input
            type="password"
            required
            value={currentPw}
            onChange={(e) => setCurrentPw(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">New Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Confirm New Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        {newPw && confirmPw && newPw !== confirmPw && (
          <p className="text-xs text-red-600">Passwords do not match.</p>
        )}
        {updated && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            <span>Password updated successfully.</span>
          </div>
        )}
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Update Password
        </button>
      </form>
    </AccountShell>
  );
}

