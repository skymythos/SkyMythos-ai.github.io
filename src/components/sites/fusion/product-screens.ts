import { harnessScreenRoot, lyraScreenRoot, solirScreenRoot } from "@/lib/screenshot-roots";
import type { Locale } from "@/lib/i18n";
import type { FlagshipSlug } from "./products-data";

export function productScreen(slug: FlagshipSlug, locale: Locale) {
  const zh = locale === "zh";
  const images = {
    "ai-gateway": {
      light: `${lyraScreenRoot}/lyra-whitepaper/${locale}/lyra-orchestration-detail.png`,
      dark: `${lyraScreenRoot}/home/lyra/${locale}-dark.webp`,
      label: zh ? "Lyra 编排执行详情" : "Lyra orchestration details",
    },
    harness: {
      light: `${harnessScreenRoot}/whitepaper/${locale}/skybot-project-workspace.png`,
      dark: `${harnessScreenRoot}/home/harness/${locale}-dark.webp`,
      label: zh ? "SkyBot 项目工作区" : "SkyBot project workspace",
    },
    solir: {
      light: `${solirScreenRoot}/home/solir/${locale}/tasks-window.png`,
      dark: `${solirScreenRoot}/home/solir/${locale}/tasks-window-dark.webp`,
      label: zh ? "Solir 任务看板" : "Solir task board",
    },
  };
  return images[slug];
}
