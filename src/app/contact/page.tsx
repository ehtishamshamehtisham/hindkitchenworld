"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useStore } from "@/context/StoreContext";
import { InquiryRecord } from "@/data/mockDb";

const TOPIC_OPTIONS: Array<{ label: string; channel: InquiryRecord["channel"]; placeholder: string }> = [
  {
    label: "Equipment Purchase",
    channel: "Contact Form",
    placeholder: "e.g., Triple Deck Oven availability & freight timeline",
  },
  {
    label: "Custom Kitchen Layout",
    channel: "Custom CAD",
    placeholder: "e.g., Custom SS fabrication / hotel kitchen CAD quote",
  },
  {
    label: "Warranty & Spares",
    channel: "Support Ticket",
    placeholder: "e.g., Thermostat / blower spare dispatch for HKW unit",
  },
  {
    label: "Dealer / Bulk Order",
    channel: "Contact Form",
    placeholder: "e.g., Multi-branch restaurant roll-out pricing",
  },
];

const SERVICE_HUBS = [
  "New Delhi (HQ Plant)",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Jaipur",
  "Pune",
  "Chandigarh",
];

export default function ContactPage() {
  const { addInquiry } = useStore();
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyCity, setCompanyCity] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<InquiryRecord | null>(null);

  const activeTopic = TOPIC_OPTIONS[selectedTopic];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addInquiry({
      name: companyCity.trim() ? `${name.trim()} (${companyCity.trim()})` : name.trim(),
      email: email.trim(),
      subject: phone.trim() ? `${subject.trim()} — Ph: ${phone.trim()}` : subject.trim(),
      channel: activeTopic.channel,
    });
    setSubmittedTicket(record);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setEmail("");
    setCompanyCity("");
    setSubject("");
    setMessage("");
    setSubmittedTicket(null);
  };

  return (
    <div className="bg-white text-[#13233A]">
      <PageHeader
        badge="SALES, MEP & TECHNICAL SUPPORT"
        title="Contact Hind Kitchen World"
        description="Reach our commercial sales engineers, custom fabrication desk, or pan-India spares team."
        crumbs={[{ label: "Contact" }]}
        action={
          <Link
            href="/request-a-quote"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#13233A] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            <span>Request Commercial Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="w-full px-4 py-8 sm:px-8 sm:py-12 lg:px-12 xl:px-14 space-y-8 sm:space-y-10">
        {/* Direct Contact Channels */}
        <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-5">
          <a
            href="tel:+918297181555"
            className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition-all hover:border-[#13233A]/40 hover:shadow-sm"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#8F471F]">
              <Phone className="h-4 w-4" />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              PRIMARY SALES &amp; FACTORY DESK
            </div>
            <div className="mt-1 text-sm sm:text-base font-extrabold text-[#13233A] group-hover:text-[#8F471F]">
              +91 82971 81555
            </div>
            <div className="mt-0.5 text-xs text-slate-500">New machine pricing &amp; bulk dispatch</div>
          </a>

          <a
            href="tel:+919490908785"
            className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition-all hover:border-[#13233A]/40 hover:shadow-sm"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#8F471F]">
              <MessageSquare className="h-4 w-4" />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ENGINEERING &amp; SUPPORT
            </div>
            <div className="mt-1 text-sm sm:text-base font-extrabold text-[#13233A] group-hover:text-[#8F471F]">
              +91 94909 08785
            </div>
            <div className="mt-0.5 text-xs text-slate-500">AutoCAD layouts, custom sizing &amp; installation</div>
          </a>

          <a
            href="mailto:info.hckem@gmail.com"
            className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition-all hover:border-[#13233A]/40 hover:shadow-sm"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#8F471F]">
              <Mail className="h-4 w-4" />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              EMAIL QUOTATIONS
            </div>
            <div className="mt-1 truncate text-sm sm:text-base font-extrabold text-[#13233A] group-hover:text-[#8F471F]">
              info.hckem@gmail.com
            </div>
            <div className="mt-0.5 truncate text-xs text-slate-500">Also: info.hindkitchen@gmail.com</div>
          </a>
        </section>

        {/* Main Split: Facility Info + Interactive Inquiry Form */}
        <section className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left Panel */}
          <div className="min-w-0 lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F471F]">
                  EXPERIENCE CENTER &amp; PLANT
                </div>
                <h2 className="mt-1 text-lg font-extrabold text-[#13233A]">
                  Head Office &amp; Live Demo Kitchen
                </h2>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#8F471F] mt-0.5 shrink-0" />
                  <span>Balanagar, Hyderabad, Telangana - 500018, India</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#8F471F] mt-0.5 shrink-0" />
                  <span>Monday – Saturday: 9:30 AM – 6:30 PM IST</span>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="h-4 w-4 text-[#8F471F] mt-0.5 shrink-0" />
                  <span>AutoCAD kitchen planning, SS-304 fabrication &amp; live equipment inspection.</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  CONNECT ON SOCIAL &amp; WHATSAPP
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://www.facebook.com/mirza.alibaig.3386"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#13233A] hover:border-[#1877F2] hover:text-[#1877F2] transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/hind_kitchenworld"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#13233A] hover:border-[#E4405F] hover:text-[#E4405F] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://wa.me/918297181555"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#13233A] hover:border-[#25D366] hover:text-[#1EB954] transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  REGIONAL TECHNICIAN &amp; DISPATCH HUBS
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SERVICE_HUBS.map((hub) => (
                    <span
                      key={hub}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#13233A] p-5 sm:p-6 text-white space-y-3">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-300">
                PLANNING A FULL KITCHEN?
              </div>
              <h3 className="text-base sm:text-lg font-extrabold">
                Need Custom Stainless Dimensions or MEP Blueprints?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Send us your floor plan and appliance list — our team shares equipment footprints,
                utility loads, and bundled pricing.
              </p>
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold uppercase tracking-wider text-orange-300 hover:underline"
              >
                <span>Request Turnkey Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
              {submittedTicket ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
                  <div>
                    <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold text-emerald-700">
                      Ticket #{submittedTicket.id} Logged
                    </span>
                    <h3 className="mt-2 text-xl font-extrabold text-[#13233A]">
                      Inquiry Sent Successfully
                    </h3>
                    <p className="mt-1.5 mx-auto max-w-md text-xs sm:text-sm text-slate-600">
                      Thank you, <span className="font-semibold text-[#13233A]">{name}</span>. Our
                      commercial desk will respond to <span className="font-semibold">{email}</span>{" "}
                      within 1 business day.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#13233A] hover:border-[#13233A]"
                    >
                      Send Another Inquiry
                    </button>
                    <Link
                      href="/shop"
                      className="rounded-lg bg-[#13233A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
                    >
                      Browse Shop
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#13233A]">
                      Send an Inquiry to Our Team
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select an inquiry topic below so it routes to the right engineering desk.
                    </p>
                  </div>

                  {/* Topic Selector Pills */}
                  <div className="flex flex-wrap gap-2">
                    {TOPIC_OPTIONS.map((topic, idx) => {
                      const active = idx === selectedTopic;
                      return (
                        <button
                          key={topic.label}
                          type="button"
                          onClick={() => setSelectedTopic(idx)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#13233A] bg-[#13233A] text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#13233A] mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        placeholder="Aarav Mehta"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        suppressHydrationWarning
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#13233A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#13233A] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98110 00000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        suppressHydrationWarning
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#13233A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#13233A] mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        suppressHydrationWarning
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#13233A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#13233A] mb-1">
                        Company / City
                      </label>
                      <input
                        placeholder="e.g., Hotel Taj / Mumbai"
                        value={companyCity}
                        onChange={(e) => setCompanyCity(e.target.value)}
                        suppressHydrationWarning
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#13233A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#13233A] mb-1">
                      Subject *
                    </label>
                    <input
                      required
                      placeholder={activeTopic.placeholder}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      suppressHydrationWarning
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#13233A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#13233A] mb-1">
                      Project Details / Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share equipment requirements, dimensions, power supply preference (Electric/Gas), or delivery city..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      suppressHydrationWarning
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm focus:border-[#13233A] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                    <span className="text-[11px] text-slate-500">
                      Average response time: under 4 business hours.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#13233A] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800 transition-colors"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
