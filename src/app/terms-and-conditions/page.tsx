import { PolicyPageView } from "@/components/PolicyPageView";

export default function TermsAndConditionsPage() {
  return (
    <PolicyPageView
      title="Terms & Conditions"
      description="Commercial terms governing equipment sales, custom stainless fabrication, payments, and warranties."
      updatedAt="November 2026"
      sections={[
        {
          heading: "Quotations & Pricing",
          body: "Standard catalog prices are listed exclusive of 18% GST unless specified otherwise. Custom BOQ quotations remain valid for 15 calendar days from issuance.",
        },
        {
          heading: "Custom Fabrication Orders",
          body: "Custom-dimension stainless steel tables, hoods, and counters enter CNC fabrication upon written CAD approval and receipt of 50% advance payment.",
        },
        {
          heading: "Electrical & Gas Site Readiness",
          body: "Buyers are responsible for providing certified 3-phase/single-phase electrical earthing, stabilized voltage, and licensed LPG/PNG manifolds prior to equipment commissioning.",
        },
        {
          heading: "Warranty Scope",
          body: "Manufacturer warranty covers defective components under normal commercial usage. Damage from voltage surges, improper gas pressure, or unauthorized repairs is excluded.",
        },
      ]}
    />
  );
}

