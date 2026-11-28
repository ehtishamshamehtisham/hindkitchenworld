"use client";

import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

interface CountryInfo {
  code: string;
  name: string;
}

const COUNTRIES: Record<string, CountryInfo> = {
  IN: { code: "IN", name: "India" },
  AE: { code: "AE", name: "UAE" },
  SA: { code: "SA", name: "Saudi Arabia" },
  US: { code: "US", name: "United States" },
  GB: { code: "GB", name: "United Kingdom" },
  SG: { code: "SG", name: "Singapore" },
  CA: { code: "CA", name: "Canada" },
  AU: { code: "AU", name: "Australia" },
  DE: { code: "DE", name: "Germany" },
  FR: { code: "FR", name: "France" },
};

const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Asia/Singapore": "SG",
  "Europe/London": "GB",
  "Europe/Berlin": "DE",
  "Europe/Paris": "FR",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
};

function detectCountryCode(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_TO_COUNTRY[tz]) {
      return TIMEZONE_TO_COUNTRY[tz];
    }
    const lang = navigator.language || "";
    const region = lang.split("-")[1]?.toUpperCase();
    if (region && COUNTRIES[region]) {
      return region;
    }
    if (tz?.startsWith("America/")) return "US";
    if (tz?.startsWith("Australia/")) return "AU";
  } catch {
    // Fallback to India
  }
  return "IN";
}

function FlagSvg({ code }: { code: string }) {
  switch (code) {
    case "IN":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="5.33" y="0" fill="#FF9933" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#138808" />
          <circle cx="12" cy="8" r="1.8" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="12" cy="8" r="0.4" fill="#000080" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="5.33" y="0" fill="#00732F" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#000000" />
          <rect width="6" height="16" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="16" fill="#006C35" />
          <rect x="6" y="7" width="12" height="1.5" rx="0.7" fill="#FFFFFF" />
          <rect x="7" y="10.5" width="10" height="1" rx="0.5" fill="#FFFFFF" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.3" y="0" fill="#B22234" />
          <rect width="24" height="2.3" y="4.6" fill="#B22234" />
          <rect width="24" height="2.3" y="9.2" fill="#B22234" />
          <rect width="24" height="2.2" y="13.8" fill="#B22234" />
          <rect width="10.5" height="9.2" fill="#3C3B6E" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="8" y="0" fill="#EF3340" />
          <rect width="24" height="8" y="8" fill="#FFFFFF" />
          <circle cx="6" cy="4" r="2.2" fill="#FFFFFF" />
          <circle cx="6.8" cy="4" r="1.8" fill="#EF3340" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="6" height="16" x="0" fill="#FF0000" />
          <rect width="12" height="16" x="6" fill="#FFFFFF" />
          <rect width="6" height="16" x="18" fill="#FF0000" />
          <circle cx="12" cy="8" r="2.5" fill="#FF0000" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="16" fill="#00008B" />
          <rect width="10" height="7" fill="#012169" />
          <path d="M5 0V7M0 3.5H10" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M5 0V7M0 3.5H10" stroke="#C8102E" strokeWidth="0.9" />
          <circle cx="17" cy="5" r="1" fill="#FFFFFF" />
          <circle cx="19" cy="11" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="24" height="5.33" y="0" fill="#000000" />
          <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.33" y="10.67" fill="#FFCE00" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200/80 shrink-0">
          <rect width="8" height="16" x="0" fill="#002395" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#ED2939" />
        </svg>
      );
    default:
      return <Globe className="h-3.5 w-3.5 text-slate-600 shrink-0" />;
  }
}

export function CountryFlagBadge() {
  const [countryCode, setCountryCode] = useState("IN");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setCountryCode(detectCountryCode());
  }, []);

  const current = COUNTRIES[countryCode] || { code: countryCode, name: countryCode };

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        title={`Region: ${current.name}`}
        aria-label={`Region: ${current.name}`}
        suppressHydrationWarning
        className="inline-flex items-center justify-center p-1 transition-transform hover:scale-105"
      >
        <FlagSvg code={current.code} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg z-50">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Delivery Region
          </div>
          {Object.values(COUNTRIES).map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => {
                setCountryCode(c.code);
                setOpen(false);
              }}
              suppressHydrationWarning
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                c.code === current.code
                  ? "bg-slate-100 font-bold text-[#13233A]"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <FlagSvg code={c.code} />
              <span className="flex-1">{c.name}</span>
              <span className="text-[10px] font-mono text-slate-400">{c.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

