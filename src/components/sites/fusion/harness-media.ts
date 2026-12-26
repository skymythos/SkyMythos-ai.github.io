import type { Locale } from "@/lib/i18n";
import { harnessScreenRoot } from "@/lib/screenshot-roots";

const whitepaperScreens = new Set([
  "autopilot-mcp-approval",
  "employees-skill-upgrade",
  "knowledge-lightrag-citation",
  "skybot-project-workspace",
  "tasks-execution-dag",
]);

export function harnessDemoImage(locale: Locale, name: string) {
  if (whitepaperScreens.has(name)) return `${harnessScreenRoot}/whitepaper/${locale}/${name}.png`;
  if (name === "roles-matrix") return `${harnessScreenRoot}/docs/${locale}/roles-matrix.png`;
  return `${harnessScreenRoot}/product/${locale}/${name}.${name === "automations" ? "png" : "webp"}`;
}

export type ImChannel = "dingtalk" | "feishu" | "lark" | "wecom" | "slack";

export function channelIcon(channel: ImChannel) {
  const icon = channel === "lark" ? "feishu" : channel;
  return `/sites/fusion/brand/im/${icon}.${channel === "slack" ? "svg" : "png"}`;
}
