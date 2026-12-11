"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export interface ShowcaseCategoryItem {
  title: string;
  slug: string;
  image: string;
  badge: string;
  description: string;
  highlights: string[];
  equipmentNames: string[];
}

export function CategoryShowcaseGrid({
  categories,
}: {
  categories: ShowcaseCategoryItem[];
}) {
  const [hovered, setHovered] = useState<ShowcaseCategoryItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!hovered) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHovered(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hovered]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5">
        {categories.map((cat, idx) => (
          <Reveal key={cat.slug} delay={(idx % 4) * 60}>
            <Link
              href={`/categories/${cat.slug}`}
              onClick={(e) => {
                e.preventDefault();
                setHovered(cat);
              }}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-none border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#13233A]/35 hover:shadow-md"
            >
              <div className="aspect-square w-full overflow-hidden bg-white">
                <img
                  src={cat.image}
                  alt={cat.title}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-end justify-between gap-2 px-3.5 py-3 sm:px-4 sm:py-3.5">
                <div className="min-w-0">
                  <h3 className="text-[13px] sm:text-sm font-extrabold leading-snug text-[#13233A] group-hover:text-[#8F471F] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500">
                    {cat.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#8F471F] transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* Portal Locked Interactive Preview Modal (Immediate on hover; locks against accidental neighbor switches) */}
      {mounted &&
        hovered &&
        createPortal(
          <div
            onClick={() => setHovered(null)}
            className="fixed inset-0 z-[100] hidden items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4 md:flex"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-fade-up relative grid w-[760px] lg:w-[880px] grid-cols-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_70px_rgba(15,23,42,0.42)]"
            >
              <button
                type="button"
                onClick={() => setHovered(null)}
                aria-label="Close category preview"
                className="absolute right-3.5 top-3.5 z-10 rounded-full border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:border-[#13233A] hover:text-[#13233A]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left: Full-bleed Image Flush to Border */}
              <div className="col-span-6 overflow-hidden bg-white">
                <img
                  src={hovered.image}
                  alt={hovered.title}
                  className="h-[360px] lg:h-[420px] w-full object-cover"
                />
              </div>

              {/* Right: Category Details, Description & Equipment Names */}
              <div className="col-span-6 flex flex-col justify-between p-6 lg:p-7">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pr-8">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8F471F]">
                      {hovered.badge}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {hovered.equipmentNames.length} Equipment Types
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl lg:text-2xl font-extrabold tracking-tight text-[#13233A]">
                      {hovered.title}
                    </h3>
                    <p className="mt-2 text-xs lg:text-sm text-slate-600 leading-relaxed">
                      {hovered.description}
                    </p>
                  </div>

                  {hovered.highlights.length > 0 && (
                    <div className="space-y-1.5 border-t border-slate-100 pt-3">
                      {hovered.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {hovered.equipmentNames.length > 0 && (
                    <div className="border-t border-slate-100 pt-3">
                      <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Equipment in this Category
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {hovered.equipmentNames.slice(0, 6).map((name) => (
                          <span
                            key={name}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-[#13233A]"
                          >
                            {name}
                          </span>
                        ))}
                        {hovered.equipmentNames.length > 6 && (
                          <span className="rounded-md bg-orange-50 px-2 py-1 text-[11px] font-bold text-[#8F471F]">
                            +{hovered.equipmentNames.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <span className="text-[11px] text-slate-400">Click outside or &times; to close</span>
                  <Link
                    href={`/categories/${hovered.slug}`}
                    onClick={() => setHovered(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#13233A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-slate-800"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
