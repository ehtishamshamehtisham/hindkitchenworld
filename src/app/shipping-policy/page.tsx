import { PolicyPageView } from "@/components/PolicyPageView";

export default function ShippingPolicyPage() {
  return (
    <PolicyPageView
      title="Shipping & Freight Policy"
      description="Dispatch timelines, wooden crating standards, and pan-India commercial freight delivery."
      updatedAt="November 2026"
      sections={[
        {
          heading: "Dispatch Timelines",
          body: "In-stock equipment dispatches within 24–48 business hours from our New Delhi warehouse. Made-to-order rotary ovens and custom SS-304 fabrication ship in 7–18 business days.",
        },
        {
          heading: "Protective Packaging",
          body: "All heavy machinery, glass showcases, and ovens are wrapped in foam sheeting and secured in fumigated wooden crates prior to handover.",
        },
        {
          heading: "Unloading & Site Inspection",
          body: "Standard commercial freight includes doorstep/ground-floor delivery. Buyers must inspect outer crates upon arrival and note any visible transit damage on the carrier LR copy.",
        },
      ]}
    />
  );
}

