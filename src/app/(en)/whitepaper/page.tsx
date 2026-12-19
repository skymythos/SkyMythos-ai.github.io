import { WhitepaperPage } from "@/components/sites/fusion/whitepaper-page";
import { getPublication } from "@/components/sites/fusion/whitepaper-publication-data";
import { localizedMetadata } from "@/lib/i18n";

const publication = getPublication("enterprise", "en");

export const metadata = localizedMetadata(
  "en",
  "/whitepaper",
  `${publication.subject} · ${publication.title}`,
  publication.summary,
);

export default function Page() {
  return <WhitepaperPage locale="en" paper="enterprise" />;
}
