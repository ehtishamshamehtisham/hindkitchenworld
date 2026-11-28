"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KitchenBotWidget } from "@/components/KitchenBotWidget";
import { CookieBanner } from "@/components/CookieBanner";
import { WhatsAppCartModal } from "@/components/WhatsAppCartModal";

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
      <div className="min-h-screen flex flex-col bg-white text-[#13233A]">
        <div className="w-full px-6 pt-6">
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#13233A] transition-colors"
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
      <Navbar />
      <main className="flex-1 bg-white">{children}</main>
      <Footer />
      <KitchenBotWidget />
      <WhatsAppCartModal />
      <CookieBanner />
    </>
  );
}

