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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[8px] sm:gap-6 lg:gap-[30px]">
        {categories.map((cat, idx) => (
          <Reveal key={cat.slug} delay={(idx % 4) * 50}>
            <Link
              href={`/categories/${cat.slug}`}
              aria-label={`${cat.title} — ${cat.equipmentNames.length} Models`}
              className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#D2D0C9] sm:border-[#D8D6D0] bg-white transition-colors duration-200 hover:border-[#806A45] focus-visible:outline-2 focus-visible:outline-[#00452F]"
            >
              <div className="h-[105px] sm:h-auto sm:aspect-[13/10] w-full overflow-hidden bg-[#F5F4F0]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  width={650}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 sm:gap-3 border-t border-[#ECEAE4] bg-white p-[8px] sm:p-[21px]">
                <div className="min-w-0">
                  <div
                    className="text-[9px] sm:text-[12px] font-medium uppercase text-[#806A45]"
                    style={{
                      fontFamily: "var(--font-mono), var(--font-inter), monospace",
                      letterSpacing: "0.6px",
                    }}
                  >
                    {cat.equipmentNames.length}{" "}
                    {cat.equipmentNames.length === 1 ? "MODEL" : "MODELS"}
                  </div>
                  <h3
                    className="mt-0.5 sm:mt-1 text-[12px] sm:text-[19px] font-medium leading-snug text-[#171717]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {cat.title}
                  </h3>
                </div>
                <ArrowRight className="hidden sm:block h-[23px] w-[23px] shrink-0 text-[#00452F] transition-transform duration-200 group-hover:translate-x-1" />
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
                className="absolute right-3.5 top-3.5 z-10 rounded-full border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:border-[#012D1D] hover:text-[#012D1D]"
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
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#012D1D]">
                      {hovered.badge}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {hovered.equipmentNames.length} Equipment Types
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl lg:text-2xl font-extrabold tracking-tight text-[#012D1D]">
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
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-[#012D1D]"
                          >
                            {name}
                          </span>
                        ))}
                        {hovered.equipmentNames.length > 6 && (
                          <span className="rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-bold text-[#012D1D]">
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#012D1D] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-slate-800"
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
