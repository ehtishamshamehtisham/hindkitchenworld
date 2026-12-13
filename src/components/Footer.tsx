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
      <div className="min-[1101px]:hidden border-b border-[#1E3352] bg-[#13233A] text-[10px] font-medium tracking-[0.12em] text-slate-200 uppercase">
        <div className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-8 lg:px-12 xl:px-14">
          <div className="flex flex-wrap items-center gap-3">
            <span>DIRECT MANUFACTURER</span>
            <span className="text-slate-500">&bull;</span>
            <span>COMMERCIAL KITCHEN EQUIPMENT</span>
            <span className="text-slate-500">&bull;</span>
            <span>CUSTOM SOLUTIONS</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              EXPORT GRADE HEAVY FABRICATION
            </span>
          </div>
        </div>
      </div>

      <div className="w-full px-4 py-8 sm:px-8 sm:py-10 lg:px-12 xl:px-14">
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
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://www.facebook.com/mirza.alibaig.3386"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hind Kitchen World on Facebook"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#13233A] transition-colors hover:border-[#1877F2] hover:text-[#1877F2]"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/hind_kitchenworld"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hind Kitchen World on Instagram"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#13233A] transition-colors hover:border-[#E4405F] hover:text-[#E4405F]"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm9.1 2.15a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href="https://wa.me/918297181555"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Hind Kitchen World on WhatsApp"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#13233A] transition-colors hover:border-[#25D366] hover:text-[#1EB954]"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M12.04 2a9.93 9.93 0 0 0-8.44 15.17L2 22l4.96-1.55A9.93 9.93 0 1 0 12.04 2zm5.8 14.08c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.14.1-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.07.13.07.73-.17 1.41z" />
                </svg>
                <span>WhatsApp</span>
              </a>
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
                <a href="tel:+918297181555" className="mt-0.5 block font-semibold text-[#13233A] hover:text-[#8F471F]">
                  +91 82971 81555
                </a>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  WHATSAPP ENGINEERING:
                </div>
                <a
                  href="https://wa.me/918297181555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block font-semibold text-[#13233A] hover:text-[#8F471F]"
                >
                  +91 94909 08785 / WhatsApp
                </a>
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
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4 text-[11px] text-slate-400">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} HIND KITCHEN WORLD. All rights reserved. Commercial Kitchen Equipment Manufacturer.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 font-semibold uppercase tracking-wider text-slate-500">
            <Link href="/privacy-policy" className="hover:text-[#13233A]">PRIVACY POLICY</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#13233A]">TERMS OF SERVICE</Link>
            <Link href="/shipping-policy" className="hover:text-[#13233A]">SHIPPING</Link>
            <Link href="/return-policy" className="hover:text-[#13233A]">RETURNS</Link>
          </div>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Brand Wordmark */}
      <div
        aria-hidden="true"
        className="w-full select-none overflow-hidden border-t border-slate-100 bg-white px-2 pt-3 pb-4 text-center sm:px-4 sm:pt-4 sm:pb-3"
      >
        <div className="whitespace-nowrap text-[7.8vw] font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-[8vw]">
          <span className="text-[#13233A]">HIND KITCHEN </span>
          <span className="text-[#8F471F]">WORLD</span>
        </div>
      </div>
    </footer>
  );
}
