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
    <section className="border-b border-slate-200 bg-white">
      <div className="w-full px-4 py-6 sm:py-8 sm:px-8 lg:px-12 xl:px-14">
        {crumbs && crumbs.length > 0 && (
          <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <Link href="/home" className="hover:text-slate-900">
              Home
            </Link>
            {crumbs.map((c, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-slate-900">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-medium text-slate-800">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            {badge && (
              <span className="mb-2 inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-800">
                {badge}
              </span>
            )}
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
            {description && (
              <p className="mt-2 max-w-2xl text-sm text-slate-600 leading-relaxed">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}

