"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KitchenBotWidget } from "@/components/KitchenBotWidget";
import { CookieBanner } from "@/components/CookieBanner";
import { WhatsAppCartModal } from "@/components/WhatsAppCartModal";
import { GsapHomeEffects } from "@/components/GsapHomeEffects";

const AUTH_ROUTES = new Set([
  "/login",
  "/sign-up",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/logout",
  "/account/login",
  "/account/register",
]);

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_ROUTES.has(pathname);

  if (isAuthPage) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
        <div className="w-full px-6 pt-6">
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#18181B] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Hind Kitchen World</span>
          </Link>
        </div>
        <main className="flex-1 flex items-center justify-center bg-white">{children}</main>
      </div>
    );
  }

  return (
    <>
      <GsapHomeEffects key={pathname} />
      <Navbar />
      <main className="flex-1 bg-[#FBF9F6]">{children}</main>
      <Footer />
      <KitchenBotWidget />
      <a
        href="https://wa.me/919949656440"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.44 15.17L2 22l4.96-1.55A9.93 9.93 0 1 0 12.04 2zm5.8 14.08c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.14.1-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.07.13.07.73-.17 1.41z" />
        </svg>
      </a>
      <WhatsAppCartModal />
      <CookieBanner />
    </>
  );
}

