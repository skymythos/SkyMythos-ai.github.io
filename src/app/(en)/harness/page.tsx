import { HarnessProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/harness",
  "SkyMythos Harness · Enterprise Agent Control Plane",
  "Self-host Skyloom Community or customize a private Enterprise deployment with credential controls, group collaboration, knowledge sync and cost audits.",
);

export default function Page() {
  return <HarnessProductPage locale="en" />;
}
