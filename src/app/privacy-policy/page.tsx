import { PolicyPageView } from "@/components/PolicyPageView";

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageView
      title="Privacy Policy"
      description="How Hind Kitchen World collects, uses, and protects your business, contact, and billing information."
      updatedAt="November 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: "We collect contact details, company names, GSTIN numbers, shipping addresses, and equipment inquiry specifications submitted through our storefront, quote forms, and support desk.",
        },
        {
          heading: "How We Use Data",
          body: "Your data is used exclusively to process commercial orders, prepare GST tax invoices, coordinate freight logistics, deliver CAD kitchen layouts, and provide warranty support.",
        },
        {
          heading: "Data Security & Sharing",
          body: "We do not sell customer data. Information is shared only with authorized logistics partners, payment gateways, and regional service engineers strictly for order fulfillment.",
        },
        {
          heading: "Contact for Privacy Requests",
          body: "To update or delete your stored business records, email privacy@hindkitchenworld.com or manage details from your Account Portal.",
        },
      ]}
    />
  );
}

