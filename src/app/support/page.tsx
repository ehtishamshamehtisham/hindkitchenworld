"use client";

import { useState } from "react";
import { CheckCircle2, Headphones, Wrench } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export default function SupportPage() {
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [sku, setSku] = useState("");
  const [issue, setIssue] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketId(`SUP-${Math.floor(1000 + Math.random() * 8999)}`);
  };

  return (
    <div>
      <PageHeader
        title="Technical Support & Warranty Desk"
        description="Log a service ticket, request spare parts, or schedule preventive AMC maintenance."
        crumbs={[{ label: "Support" }]}
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <Headphones className="h-6 w-6 text-orange-600" />
            <h2 className="text-lg font-bold text-slate-900">Service Helpline</h2>
            <p className="text-sm text-slate-600">
              Speak directly with an electrical or gas technician for troubleshooting and spares dispatch.
            </p>
            <div className="text-sm font-bold text-slate-900">+91 11 4089 2299</div>
            <div className="text-xs text-slate-500">support@hindkitchenworld.com</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
            <Wrench className="h-6 w-6 text-slate-700" />
            <h3 className="text-base font-bold text-slate-900">Annual Maintenance Contracts</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Quarterly preventive calibration for deck ovens, refrigeration compressors, and spiral mixers.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            {ticketId ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="text-xl font-bold text-slate-900">Ticket Created: {ticketId}</h3>
                <p className="text-sm text-slate-600">
                  A field service coordinator will contact {email} within 4 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Open a Service or Spares Ticket</h2>
                <input
                  type="email"
                  required
                  placeholder="Registered Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Equipment SKU / Invoice Number (e.g., HKW-BO-306E)"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the issue, error code, or replacement spare part needed..."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Submit Support Ticket
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

