import { PageHeader } from "@/components/PageHeader";

export interface PolicySection {
  heading: string;
  body: string;
}

export function PolicyPageView({
  title,
  description,
  updatedAt,
  sections,
}: {
  title: string;
  description: string;
  updatedAt: string;
  sections: PolicySection[];
}) {
  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        badge={`Effective ${updatedAt}`}
        crumbs={[{ label: title }]}
      />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-6">
          {sections.map((sec, idx) => (
            <section key={idx} className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900">
                {idx + 1}. {sec.heading}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

