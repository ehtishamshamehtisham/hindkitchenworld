"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { PageHeader } from "@/components/PageHeader";

export default function RequestAQuotePage() {
  const router = useRouter();
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("Cloud Kitchen Setup");
  const [budget, setBudget] = useState("₹5L – ₹12L");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `QT-2026-${Math.floor(500 + Math.random() * 400)}`;
    router.push(`/quote-success?ref=${encodeURIComponent(refId)}&company=${encodeURIComponent(company || "Your Kitchen")}`);
  };

  return (
    <div>
      <PageHeader
        title="Request a Commercial Quote (BOQ)"
        description="Tell us your project scope, equipment list, or custom stainless steel dimensions. Receive an itemized quotation within 24 hours."
        badge="B2B Project Desk"
        crumbs={[{ label: "Request a Quote" }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b border-slate-100 pb-4">
            <FileText className="h-5 w-5 text-orange-600" />
            <span>Project &amp; Equipment Specification</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700">Contact Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Vikramaditya Singh"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700">Company / Brand *</label>
              <input
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Heritage Resorts Pvt Ltd"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="procurement@brand.in"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700">Phone / WhatsApp *</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700">Kitchen Type</label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              >
                <option>Cloud Kitchen Setup</option>
                <option>Artisan Bakery &amp; Cafe</option>
                <option>Hotel &amp; Banquet Kitchen</option>
                <option>QSR / Shawarma Outlet</option>
                <option>Custom SS-304 Fabrication Only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700">Estimated Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              >
                <option>Under ₹5L</option>
                <option>₹5L – ₹12L</option>
                <option>₹12L – ₹25L</option>
                <option>₹25L+ Turnkey Project</option>
              </select>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase text-slate-700 mb-2">
              Equipment Lines Needed
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <label
                  key={c.slug}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  <input type="checkbox" defaultChecked={c.slug === "cooking-equipment"} />
                  <span>{c.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-700">
              SKUs, Kitchen Dimensions &amp; Delivery City
            </label>
            <textarea
              required
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="List required SKUs, fuel preference (LPG/PNG/Electric 3-Phase), and target launch date..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <span>Submit Quote Request</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

