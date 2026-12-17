import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  title,
  description,
  crumbs,
  badge,
  action,
}: {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  badge?: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="border-b border-[#D2D0C9] bg-[#FAF9F6]">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-11 lg:px-8">
        {crumbs && crumbs.length > 0 && (
          <nav
            className="mb-3 flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.8px] text-[#626262]"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            <Link href="/home" className="transition-colors hover:text-[#003522]">
              Home
            </Link>
            {crumbs.map((c, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[#806A45]" />
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-[#003522]">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[#171717]">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            {badge && (
              <span
                className="mb-2.5 inline-flex items-center rounded-[2px] border border-[#D2D0C9] bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[1px] text-[#806A45]"
                style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
              >
                {badge}
              </span>
            )}
            <h1
              className="text-[28px] font-semibold tracking-tight text-[#171717] sm:text-[36px] lg:text-[42px] leading-[1.12]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {title}
            </h1>
            {description && (
              <p
                className="mt-2.5 max-w-2xl text-[14px] sm:text-[15px] text-[#626262] leading-[1.6]"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}

