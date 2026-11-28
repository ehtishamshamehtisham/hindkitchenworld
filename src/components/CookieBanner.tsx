"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";

const COOKIE_STORAGE_KEY = "hkw_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie Policy Consent"
      className="fixed bottom-16 left-3 right-3 sm:bottom-5 sm:left-6 sm:right-auto sm:max-w-md z-50 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#8F471F]">
            <Cookie className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#13233A]">
              Cookies &amp; Privacy Notice
            </h2>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              We use essential browser storage and cookies to preserve your shopping cart, wishlist,
              and catalog preferences. Review our{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#8F471F] hover:underline">
                Privacy Policy
              </Link>{" "}
              for details.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Dismiss cookie notice"
          className="shrink-0 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-[#13233A]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-400 transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="rounded-lg bg-[#13233A] px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-800 transition-colors"
        >
          Accept Cookies
        </button>
      </div>
    </div>
  );
}

