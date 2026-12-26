import { SolirProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "en",
  "/solir",
  "Solir · Open-source workspace for coding agents",
  "Connect local agents such as Claude Code and Codex, manage project conversations, review diffs and follow approval requests in Solir.",
);

export default function Page() {
  return <SolirProductPage locale="en" />;
}
