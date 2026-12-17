import Link from "next/link";

export interface CuratedSuiteSpec {
  label: string;
  value: string;
}

export interface CuratedSuiteItem {
  eyebrow: string;
  title: string;
  slug: string;
  image: string;
  reverse: boolean;
  description: string;
  specs: [CuratedSuiteSpec, CuratedSuiteSpec];
  techInfo: string;
}

export function CuratedSuitesSection({ suites }: { suites: CuratedSuiteItem[] }) {
  return (
    <section className="w-full bg-[#FAF9F6] py-10 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-[12px] sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p
            className="text-[9.5px] md:text-[11px] font-medium uppercase tracking-[1px] text-[#806A45]"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            TURNKEY PACKAGES
          </p>
          <h2
            className="mt-2 md:mt-3 text-[24px] font-semibold leading-[1.15] text-[#171717] md:text-[36px] lg:text-[40px]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Curated Heavy Equipment Suites
          </h2>
          <p
            className="mt-2 md:mt-3.5 text-[12px] font-normal leading-[1.5] md:leading-[1.6] text-[#626262] md:text-[16px]"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Pre-matched thermal and prep configurations calibrated for immediate commissioning.
          </p>
        </div>

        {/* Suite Cards */}
        <div className="mt-6 space-y-6 md:mt-12 md:space-y-12 lg:mt-[60px] lg:space-y-[60px]">
          {suites.map((suite) => (
            <article
              key={suite.slug}
              className="grid grid-cols-1 overflow-hidden rounded-[2px] border border-[#D2D0C9] bg-white md:grid-cols-2 lg:min-h-[475px]"
            >
              {/* Image Panel */}
              <Link
                href={`/${suite.slug}`}
                aria-label={`View ${suite.title}`}
                className={`group relative block h-[210px] w-full overflow-hidden bg-[#F5F4F0] md:h-auto md:min-h-[380px] lg:min-h-[475px] ${
                  suite.reverse ? "md:order-2" : "md:order-1"
                }`}
              >
                <img
                  src={suite.image}
                  alt={suite.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>

              {/* Content Panel */}
              <div
                className={`flex flex-col justify-between p-4 md:p-9 lg:p-[56px] ${
                  suite.reverse ? "md:order-1" : "md:order-2"
                }`}
              >
                <div>
                  <p
                    className="text-[10px] md:text-[12px] font-medium uppercase tracking-[0.8px] text-[#806A45]"
                    style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                  >
                    {suite.eyebrow}
                  </p>

                  <h3
                    className="mt-2.5 md:mt-4 text-[22px] font-semibold leading-[1.2] text-[#171717] md:text-[30px] lg:text-[34px]"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    {suite.title}
                  </h3>

                  <p
                    className="mt-2.5 md:mt-4 text-[13px] font-normal leading-[1.6] md:leading-[1.7] text-[#626262] md:text-[15px] lg:text-[16px]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {suite.description}
                  </p>

                  {/* Specifications */}
                  <div className="mt-4 md:mt-7 grid grid-cols-2 gap-4 md:gap-6 border-y border-[#D8D6D0] py-3.5 md:py-5">
                    {suite.specs.map((spec) => (
                      <div key={spec.label}>
                        <div
                          className="text-[10px] md:text-[12px] font-medium uppercase tracking-[0.6px] text-[#806A45]"
                          style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                        >
                          {spec.label}
                        </div>
                        <div
                          className="mt-1 md:mt-1.5 text-[14px] md:text-[16px] font-medium text-[#171717] lg:text-[17px]"
                          style={{ fontFamily: "var(--font-inter), sans-serif" }}
                        >
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Row */}
                <div className="mt-4 md:mt-6 flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-3 md:gap-4 pt-1">
                  <span
                    className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.6px] text-[#626262]"
                    style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                  >
                    {suite.techInfo}
                  </span>

                  <Link
                    href={`/request-a-quote?suite=${encodeURIComponent(suite.slug)}&name=${encodeURIComponent(suite.title)}`}
                    className="inline-flex h-[44px] w-full md:w-auto md:h-[48px] shrink-0 items-center justify-center rounded-[2px] bg-[#00452F] px-[28px] text-[14px] md:text-[15px] font-semibold text-white transition-colors hover:bg-[#003523]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    Request Suite Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
