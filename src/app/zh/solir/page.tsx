import { SolirProductPage } from "@/components/sites/fusion/flagship-product-page";
import { localizedMetadata } from "@/lib/i18n";

export const metadata = localizedMetadata(
  "zh",
  "/solir",
  "Solir · 开源本地编程助手工作台",
  "在 Solir 中连接 Claude Code、Codex 等编程助手，按项目管理会话和并行线程，审查文件变更并处理审批请求。",
);

export default function Page() {
  return <SolirProductPage locale="zh" />;
}
