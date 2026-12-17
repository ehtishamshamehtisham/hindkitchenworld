"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  spanClass: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "factory-3",
    src: "/images/gallery/factory-3.jpg",
    alt: "Commercial 3-burner gas range flame testing",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-1",
    src: "/images/gallery/factory-1.jpg",
    alt: "Stainless steel disinfection tunnel entry unit",
    width: 768,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-5",
    src: "/images/gallery/factory-5.jpg",
    alt: "Commercial rotary rack bakery oven",
    width: 670,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-4",
    src: "/images/gallery/factory-4.jpg",
    alt: "Electric griddle and twin coil cooking station",
    width: 1024,
    height: 460,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-2",
    src: "/images/gallery/factory-2.jpg",
    alt: "4-burner commercial range with oven",
    width: 772,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-6",
    src: "/images/gallery/factory-6.jpg",
    alt: "3-burner heavy-duty Chinese wok range",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-2",
  },
  {
    id: "factory-7",
    src: "/images/gallery/factory-7.jpg",
    alt: "3-burner commercial Chinese cooking range",
    width: 707,
    height: 405,
    spanClass: "col-span-1 row-span-1",
  },
  {
    id: "factory-8",
    src: "/images/gallery/factory-8.jpg",
    alt: "6-burner heavy-duty commercial gas range",
    width: 808,
    height: 605,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-9",
    src: "/images/gallery/factory-9.jpg",
    alt: "Hind Commercial Kitchen Solutions refrigerated display & prep counter",
    width: 976,
    height: 1024,
    spanClass: "sm:col-span-2 row-span-2",
  },
  {
    id: "factory-10",
    src: "/images/gallery/factory-10.jpg",
    alt: "Stainless steel buffet and bain-marie service line",
    width: 1024,
    height: 654,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-11",
    src: "/images/gallery/factory-11.jpg",
    alt: "2-burner heavy-duty commercial gas range",
    width: 720,
    height: 540,
    spanClass: "col-span-1 row-span-1",
  },
  {
    id: "factory-12",
    src: "/images/gallery/factory-12.jpg",
    alt: "2-burner commercial Chinese wok range",
    width: 720,
    height: 960,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-13",
    src: "/images/gallery/factory-13.jpg",
    alt: "Twin-burner commercial circular range unit",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-14",
    src: "/images/gallery/factory-14.jpg",
    alt: "Row of single-burner commercial wok ranges",
    width: 720,
    height: 960,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-15",
    src: "/images/gallery/factory-15.jpg",
    alt: "Commercial kitchen tilting braising pans and exhaust hood line",
    width: 576,
    height: 1024,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-16",
    src: "/images/gallery/factory-16.jpg",
    alt: "Commercial kitchenware and cutlery display showroom",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-17",
    src: "/images/gallery/factory-17.jpg",
    alt: "Stainless steel curry counter with curved glass sneeze guard",
    width: 715,
    height: 902,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-18",
    src: "/images/gallery/factory-18.jpg",
    alt: "Double-basket commercial stainless steel deep fryer",
    width: 460,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-19",
    src: "/images/gallery/factory-19.jpg",
    alt: "Custom fabricated stainless steel food kiosk counter",
    width: 576,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-20",
    src: "/images/gallery/factory-20.jpg",
    alt: "Hind Kitchen World equipment and tableware exhibition display",
    width: 612,
    height: 816,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-21",
    src: "/images/gallery/factory-21.jpg",
    alt: "Commercial buffet chafing dishes and catering ware",
    width: 612,
    height: 816,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-22",
    src: "/images/gallery/factory-22.jpg",
    alt: "Double-door stainless steel bakery proofer and tray cabinet",
    width: 768,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-23",
    src: "/images/gallery/factory-23.jpg",
    alt: "Curved glass LED illuminated bakery display counters",
    width: 720,
    height: 506,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-24",
    src: "/images/gallery/factory-24.jpg",
    alt: "Wall-mounted stainless steel multi-tap handwash station",
    width: 712,
    height: 474,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-25",
    src: "/images/gallery/factory-25.jpg",
    alt: "2-burner heavy-duty commercial Chinese wok range",
    width: 720,
    height: 523,
    spanClass: "col-span-1 row-span-1",
  },
  {
    id: "factory-26",
    src: "/images/gallery/factory-26.jpg",
    alt: "Vertical glass-door commercial chiller and prep counter",
    width: 576,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-27",
    src: "/images/gallery/factory-27.jpg",
    alt: "Commercial kitchen exhaust hood, range, and sink installation",
    width: 720,
    height: 547,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-28",
    src: "/images/gallery/factory-28.jpg",
    alt: "Industrial central kitchen tilting braising pan line",
    width: 540,
    height: 720,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-29",
    src: "/images/gallery/factory-29.jpg",
    alt: "Full commercial kitchen setup with exhaust hood and storage racks",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-2",
  },
  {
    id: "factory-30",
    src: "/images/gallery/factory-30.jpg",
    alt: "Commercial cooking ranges, shawarma machine, and bain-marie showroom",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-31",
    src: "/images/gallery/factory-31.jpg",
    alt: "3-burner commercial Chinese wok range with stockpot burner",
    width: 720,
    height: 334,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-32",
    src: "/images/gallery/factory-32.jpg",
    alt: "Stainless steel double-chamber steamer with boiler unit",
    width: 768,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-33",
    src: "/images/gallery/factory-33.jpg",
    alt: "Stainless steel commercial water coolers and utility trolleys",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-34",
    src: "/images/gallery/factory-34.jpg",
    alt: "Industrial stainless steel tilting boiling kettle",
    width: 768,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-35",
    src: "/images/gallery/factory-35.jpg",
    alt: "3-burner heavy-duty Chinese wok range in fabrication unit",
    width: 720,
    height: 962,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-36",
    src: "/images/gallery/factory-36.jpg",
    alt: "Single-chamber stainless steel commercial steamer on stand",
    width: 576,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-37",
    src: "/images/gallery/factory-37.jpg",
    alt: "Twin-pot countertop electric bain-marie warmer",
    width: 1024,
    height: 768,
    spanClass: "sm:col-span-2 row-span-1",
  },
  {
    id: "factory-38",
    src: "/images/gallery/factory-38.jpg",
    alt: "Exhibition showcase with custom stainless steel shawarma and grill station",
    width: 768,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-39",
    src: "/images/gallery/factory-39.jpg",
    alt: "Custom stainless steel Lassi Point food cart with canopy",
    width: 575,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
  {
    id: "factory-40",
    src: "/images/gallery/factory-40.jpg",
    alt: "Fresh Juice Point stainless steel glass display counter",
    width: 768,
    height: 1024,
    spanClass: "col-span-1 row-span-2",
  },
];

export default function GalleryPage() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showScrollPopup, setShowScrollPopup] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);

  useEffect(() => {
    setPhotos((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollPopup(window.scrollY > 260);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeLightbox =
    lightboxIndex !== null && photos[lightboxIndex] ? photos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, photos.length]);

  return (
    <div className="bg-white">
      <PageHeader
        title="Equipment & Factory Gallery"
        description="Real installations, heavy-duty commercial ranges, ovens, and stainless steel fabrication from Hind Kitchen World."
        crumbs={[{ label: "Gallery" }]}
        action={
          <a
            href={`https://wa.me/918297181555?text=${encodeURIComponent(
              "Hello Hind Kitchen World, I saw your Equipment & Factory Gallery and would like to inquire."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1ebe5b]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>
        }
      />

      <div className="w-full px-2 py-4 sm:px-3">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-2 space-y-2">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={photo.alt}
              className="group relative block w-full break-inside-avoid overflow-hidden bg-slate-100 transition-opacity duration-300 hover:opacity-95"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Scroll Milestone Popup */}
      {!popupDismissed && (
        <div
          className={`fixed bottom-[72px] md:bottom-4 left-3 sm:left-5 z-40 max-w-[calc(100vw-1.5rem)] transition-all duration-300 ${
            showScrollPopup
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-4 scale-95 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3 rounded-2xl border border-slate-700/60 bg-[#18181B]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold">
              <span>
                <strong className="text-[#E08E55]">2K+</strong> Products Sold
              </span>
              <span className="text-slate-500">&bull;</span>
              <span>
                <strong className="text-[#E08E55]">1.6K+</strong> Happy Customers
              </span>
              <span className="text-slate-500">&bull;</span>
              <span>
                <strong className="text-[#E08E55]">11+</strong> Yrs
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPopupDismissed(true)}
              aria-label="Close milestone popup"
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] max-w-5xl items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close"
              className="absolute -top-11 right-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? null : (prev - 1 + photos.length) % photos.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-2 sm:-left-12 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activeLightbox.src}
              alt={activeLightbox.alt}
              className="max-h-[85vh] w-auto rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
              }
              aria-label="Next photo"
              className="absolute right-2 sm:-right-12 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
