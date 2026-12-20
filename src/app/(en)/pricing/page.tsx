import { PricingPage } from "@/components/sites/fusion/pricing";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/pricing",
  "Pricing & Delivery Models",
  "Compare Skyloom Community and Enterprise features, licensing, private deployment and customization. Explore Solir and Lyra.",
);

export default function Page() {
  return <PricingPage locale="en" />;
}
