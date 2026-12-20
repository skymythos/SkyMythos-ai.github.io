import { PricingPage } from "@/components/sites/fusion/pricing";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/pricing",
  "定价与交付模式",
  "对比 Skyloom 社区版与企业版的功能、授权、私有化部署和定制服务，了解 Solir 和 Lyra 网关。",
);

export default function Page() {
  return <PricingPage locale="zh" />;
}
