"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Images, MessageCircle, Store } from "lucide-react";

const WHATSAPP_URL = `https://wa.me/918297181555?text=${encodeURIComponent(
  "Hello Hind Kitchen World, I would like to inquire about commercial kitchen equipment."
)}`;

export function MobileQuickBar() {
  const pathname = usePathname();

  const items = [
    { href: "/shop", label: "Products", icon: Store },
    { href: "/gallery", label: "Gallery", icon: Images },
    { href: "/request-a-quote", label: "Quote", icon: FileText },
  ];

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E5E0] bg-white/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(15,23,42,0.08)] md:hidden"
    >
      <div className="grid grid-cols-4 items-center gap-1 px-2 py-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-bold transition-colors ${
                active
                  ? "bg-zinc-100 text-[#012D1D]"
                  : "text-[#111827] hover:bg-slate-50"
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? "text-[#012D1D]" : "text-slate-600"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#25D366] px-1 py-1 text-[10px] font-extrabold text-white shadow-sm active:scale-95 transition-transform"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}

