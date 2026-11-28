"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      {/* Institutional Micro-Strip */}
      <div className="border-b border-slate-100 bg-white text-[10px] font-medium tracking-[0.12em] text-slate-500 uppercase">
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-8 lg:px-12 xl:px-14">
          <div className="flex flex-wrap items-center gap-3">
            <span>DIRECT MANUFACTURER</span>
            <span className="text-slate-300">&bull;</span>
            <span>COMMERCIAL KITCHEN EQUIPMENT</span>
            <span className="text-slate-300">&bull;</span>
            <Link href="/custom-kitchen-solutions" className="hover:text-[#13233A] transition-colors">
              CUSTOM SOLUTIONS
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              ISO 9001:2015 CERTIFIED
            </span>
            <span className="text-slate-300">&bull;</span>
            <span>EXPORT GRADE HEAVY FABRICATION</span>
          </div>
        </div>
      </div>

      <div className="w-full px-4 py-14 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <div className="text-sm font-extrabold tracking-tight text-[#13233A]">
                HIND KITCHEN WORLD
              </div>
              <div className="mt-0.5 text-[10px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
                INDUSTRIAL EQUIPMENT ENGINEERING
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Precision-engineered commercial kitchen equipment and custom stainless steel fabrication.
              Serving luxury hotels, cloud kitchens, bakeries, and institutional cafeterias across India and
              international markets.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                AISI 304 STAINLESS
              </span>
              <span className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                HEAVY DUTY 16G
              </span>
            </div>
          </div>

          {/* Equipment Taxonomy */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#13233A]">
              EQUIPMENT TAXONOMY
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/categories/bakery-equipment" className="hover:text-[#8F471F]">Bakery Deck Ovens</Link></li>
              <li><Link href="/categories/cooking-equipment" className="hover:text-[#8F471F]">North Indian Cooking Ranges</Link></li>
              <li><Link href="/categories/food-display-equipment" className="hover:text-[#8F471F]">Refrigerated Display Counters</Link></li>
              <li><Link href="/categories/dough-preparation" className="hover:text-[#8F471F]">Industrial Dough Mixers</Link></li>
              <li><Link href="/categories/stainless-steel-equipment" className="hover:text-[#8F471F]">Stainless Steel Fabrication</Link></li>
            </ul>
          </div>

          {/* Procurement & RFQ */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#13233A]">
              PROCUREMENT &amp; RFQ
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/request-a-quote" className="hover:text-[#8F471F]">Request Commercial RFQ</Link></li>
              <li><Link href="/custom-kitchen-solutions" className="hover:text-[#8F471F]">Turnkey Kitchen Layouts</Link></li>
              <li><Link href="/support" className="hover:text-[#8F471F]">Warranty &amp; AMC Support</Link></li>
              <li><Link href="/about-us" className="hover:text-[#8F471F]">Company Profile</Link></li>
            </ul>
          </div>

          {/* Technical Support */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#13233A]">
              TECHNICAL SUPPORT
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  DIRECT PHONE:
                </div>
                <div className="mt-0.5 font-semibold text-[#13233A]">+91 11 4089 2200</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  WHATSAPP ENGINEERING:
                </div>
                <div className="mt-0.5 font-semibold text-[#13233A]">+91 98110 77500</div>
              </div>
              <div className="flex items-center gap-3 pt-1 text-[11px] font-semibold text-slate-600">
                <Link href="/track-order" className="hover:text-[#13233A]">Track Order</Link>
                <span className="text-slate-300">&bull;</span>
                <Link href="/admin" className="hover:text-[#13233A]">Admin Console</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Bulletins Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-bold text-[#13233A]">Technical Bulletins &amp; Spec Updates</div>
            <div className="text-xs text-slate-500">
              Receive updated CAD libraries, commercial project case studies, and engineering revisions.
            </div>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>Subscribed to Engineering Bulletins</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubscribed(true);
              }}
              className="flex w-full max-w-sm items-center gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter institutional email"
                suppressHydrationWarning
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-[#13233A] placeholder:text-slate-400 focus:border-[#13233A] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                suppressHydrationWarning
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#13233A] text-white hover:bg-slate-800"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-6 text-[11px] text-slate-400">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} HIND KITCHEN WORLD. All rights reserved. Commercial Kitchen Equipment Manufacturer.
          </p>
          <div className="flex flex-wrap items-center gap-5 font-semibold uppercase tracking-wider text-slate-500">
            <Link href="/privacy-policy" className="hover:text-[#13233A]">PRIVACY POLICY</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#13233A]">TERMS OF SERVICE</Link>
            <Link href="/shipping-policy" className="hover:text-[#13233A]">SHIPPING</Link>
            <Link href="/return-policy" className="hover:text-[#13233A]">RETURNS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
