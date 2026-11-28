import { PolicyPageView } from "@/components/PolicyPageView";

export default function ReturnPolicyPage() {
  return (
    <PolicyPageView
      title="Return & Cancellation Policy"
      description="Guidelines for transit damage claims, standard SKU returns, and custom fabrication cancellations."
      updatedAt="November 2026"
      sections={[
        {
          heading: "Transit Damage Claims",
          body: "Report any transit damage within 24 hours of delivery with unboxing photos and the signed freight receipt so we can initiate immediate replacement or repair.",
        },
        {
          heading: "Standard Catalog Returns",
          body: "Unused, uninstalled standard SKUs in original crating may be returned within 7 days of delivery subject to a 10% inspection and restocking fee plus return freight.",
        },
        {
          heading: "Non-Returnable Custom Items",
          body: "Custom-fabricated stainless steel equipment, non-standard dimensions, and special-order imported machinery cannot be cancelled or returned once fabrication begins.",
        },
      ]}
    />
  );
}

