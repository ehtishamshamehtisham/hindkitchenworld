"use client";

import { useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";
import { useStore } from "@/context/StoreContext";

export default function AccountAddressesPage() {
  const { addresses, addAddress, removeAddress } = useStore();
  const [label, setLabel] = useState("");
  const [recipient, setRecipient] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({ label, recipient, company, phone, line1, city, state, pincode });
    setLabel("");
    setRecipient("");
    setCompany("");
    setPhone("");
    setLine1("");
    setCity("");
    setState("");
    setPincode("");
  };

  return (
    <AccountShell
      title="Saved Kitchen & Warehouse Addresses"
      subtitle="Manage multiple outlet delivery locations and GST billing sites."
    >
      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        {addresses.map((addr) => (
          <div key={addr.id} className="rounded-xl border border-slate-200 p-4 space-y-1.5 relative">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-orange-700">
                <MapPin className="h-3.5 w-3.5" />
                {addr.label}
              </span>
              <button
                type="button"
                onClick={() => removeAddress(addr.id)}
                className="text-slate-400 hover:text-red-600"
                aria-label="Delete address"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="font-bold text-slate-900 text-sm">{addr.company}</div>
            <div className="text-xs text-slate-600">{addr.recipient} &bull; {addr.phone}</div>
            <div className="text-xs text-slate-600">
              {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
            </div>
            {addr.gstin && <div className="text-[11px] font-mono text-slate-500">GSTIN: {addr.gstin}</div>}
          </div>
        ))}
      </div>

      <form onSubmit={handleAdd} className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Plus className="h-4 w-4 text-orange-600" />
          <span>Add New Delivery Site</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Site Label (e.g., Central Kitchen)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Company / Outlet Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Recipient Name"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Contact Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <input
          required
          placeholder="Street Address / Plot / Industrial Sector"
          value={line1}
          onChange={(e) => setLine1(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            required
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="State"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Save Address
        </button>
      </form>
    </AccountShell>
  );
}

