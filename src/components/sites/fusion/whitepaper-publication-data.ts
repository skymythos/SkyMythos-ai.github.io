import type { Locale } from "@/lib/i18n";
import { enEnterprisePages } from "./whitepaper-publication-en";
import { zhEnterprisePages } from "./whitepaper-publication-zh";
import { enLyraPages } from "./lyra-whitepaper-en";
import { zhLyraPages } from "./lyra-whitepaper-zh";

export type Paper = "enterprise" | "gateway";

const publications = {
  enterprise: {
    zh: {
      title: "企业 AI 落地白皮书",
      subject: "SkyMythos Harness",
      summary: "从一项真实工作开始，判断哪些环节可以交给 AI，哪些决定需要人来做，以及如何衡量团队节省的时间和交付质量。",
      audience: "业务负责人、研发主管、IT 与安全团队",
      pages: zhEnterprisePages,
    },
    en: {
      title: "Enterprise AI in Practice",
      subject: "SkyMythos Harness",
      summary: "Start with one recurring task. Decide what AI can handle, where people need to make a decision, and how to measure time saved and quality of work.",
      audience: "Business leads, engineering managers, IT and security teams",
      pages: enEnterprisePages,
    },
  },
  gateway: {
    zh: {
      title: "企业模型网关白皮书",
      subject: "Lyra Gateway",
      summary: "多个团队共用模型时，如何管理访问权限、选择合适的模型，并把每笔费用核对到具体的项目和调用？",
      audience: "AI 应用负责人、平台团队、财务与安全团队",
      pages: zhLyraPages,
    },
    en: {
      title: "A Guide to Model Gateways",
      subject: "Lyra Gateway",
      summary: "When teams share models, who gets access, which model fits each request, and how can finance trace a charge to the project that incurred it?",
      audience: "AI product leads, platform teams, finance and security teams",
      pages: enLyraPages,
    },
  },
};

export function getPublication(paper: Paper, locale: Locale) {
  return publications[paper][locale];
}
