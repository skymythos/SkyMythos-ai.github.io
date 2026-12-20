import { HarnessProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/harness",
  "SkyMythos Harness · 企业级 Agent Harness 平台",
  "Skyloom 社区版支持自行部署，企业版提供私有化部署与定制，增加凭据治理、群组协作、知识同步和成本审计。",
);

export default function Page() {
  return <HarnessProductPage locale="zh" />;
}
