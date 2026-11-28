import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export function NotFoundView() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <div className="text-xs font-bold uppercase tracking-widest text-orange-700">Error 404</div>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The equipment page or route you requested could not be found. Browse our catalog or search by SKU below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/home"
          className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Go to Home
        </Link>
        <Link
          href="/shop"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Shop Equipment
        </Link>
        <Link
          href="/search"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Search SKUs
        </Link>
      </div>
    </div>
  );
}

