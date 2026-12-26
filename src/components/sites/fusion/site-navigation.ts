import {
  BookOpen, Bot, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, Cloud, Code2,
  Database, FileText, GitBranch, KeyRound, Laptop, Layers, LayoutGrid,
  Network, ReceiptText, Scale, ShieldCheck, Users, Workflow, type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { lyraRepositoryUrl } from "./products-data";
import type { RoleSlug, RoleSolution } from "./solutions-data";

type MenuKey = "harness" | "ai-gateway" | "solir" | "solutions";

export type NavigationItem = {
  path: string;
  title: string;
  detail?: string;
  icon?: LucideIcon;
  mark?: "harnessMark" | "gatewayMark" | "solirMark";
};

export type NavigationMenu = {
  key: MenuKey;
  id: string;
  title: string;
  overview?: NavigationItem;
  items: NavigationItem[];
  shortcuts: NavigationItem[];
};

export const roleLinks: Record<RoleSlug, [LucideIcon, string, string]> = {
  hr: [Users, "Review transfer paperwork", "按制度核对调岗材料"],
  finance: [ReceiptText, "Reconcile orders and payouts", "核对账单，找出结算差异"],
  sales: [BriefcaseBusiness, "Draft responses to bids", "拆解标书，起草技术应答"],
  legal: [Scale, "Compare contract terms", "对照合同范本，标出条款差异"],
  operations: [ChartNoAxesCombined, "Summarize customer feedback", "汇总客户反馈，整理运营周报"],
  product: [Layers, "Find gaps in requirements", "检查需求遗漏，准备评审清单"],
  engineering: [Code2, "Review changes and test results", "审阅代码改动和验证记录"],
  "it-admin": [KeyRound, "Audit team access", "复查团队权限与工具访问记录"],
};

export function getSiteNavigation(locale: Locale, solutions: RoleSolution[]) {
  const t = (en: string, zh: string) => locale === "zh" ? zh : en;
  const harness: NavigationItem = {
    path: "/harness", title: "Harness", mark: "harnessMark",
    detail: t("Run agents with your team’s rules", "让智能体按企业规范执行任务"),
  };
  const gateway: NavigationItem = {
    path: "/ai-gateway", title: "AI-Gateway", mark: "gatewayMark",
    detail: t("Open-source routing and cost tracking", "用开源网关接入多种模型，追踪费用"),
  };
  const solir: NavigationItem = {
    path: "/solir", title: "Solir", mark: "solirMark",
    detail: t("Run Codex and Claude Code locally", "在本地同时运行 Codex 和 Claude Code"),
  };
  const cloud: NavigationItem = {
    path: "https://apigo.ai", title: t("Enterprise MaaS", "企业版 MaaS"), icon: Cloud,
    detail: t("Managed models on apigo.ai", "通过 apigo.ai 使用云端模型服务"),
  };
  const products = [harness, gateway, solir];
  const roles = solutions.map(({ slug, name }) => {
    const [icon, en, zh] = roleLinks[slug];
    return { path: "/solutions/" + slug, title: name, icon, detail: t(en, zh) };
  });
  const docs = { path: "/docs", title: t("Docs", "使用文档"), icon: BookOpen };
  const architecture = { path: "/docs/architecture", title: t("Architecture", "系统架构"), icon: Network };
  const whitepaper = { path: "/whitepaper", title: t("Whitepaper", "白皮书"), icon: FileText };
  const menus: NavigationMenu[] = [
    {
      key: "harness", id: "fusion-products", title: harness.title,
      overview: { ...harness, title: "SkyMythos Harness", detail: t("Platform overview", "平台总览") },
      items: [
        { path: "/product/skybot", title: "SkyBot", icon: Bot,
          detail: t("Keep chats and files together", "在项目中管理对话与交付物") },
        { path: "/product/employees", title: t("AI employees", "数字员工"), icon: Users,
          detail: t("Share skills across the team", "配置岗位职责，复用团队技能") },
        { path: "/product/flows", title: t("Tasks & flows", "研发任务与流程"), icon: GitBranch,
          detail: t("Track code changes and checks", "跟踪代码变更与验证结果") },
        { path: "/product/automations", title: "Autopilot", icon: Workflow,
          detail: t("Schedule and trigger workflows", "按时间或事件触发工作流") },
        { path: "/product/knowledge", title: t("Knowledge", "企业知识库"), icon: Database,
          detail: t("Find and cite team documents", "按权限检索并引用原文") },
        { path: "/product/environments", title: t("Sandboxes & vault", "云电脑与沙箱"), icon: ShieldCheck,
          detail: t("Isolate tasks and credentials", "隔离任务环境，管理访问凭据") },
      ],
      shortcuts: [
        docs, architecture, { path: "/docs/getting-started", title: t("Quickstart", "快速入门") },
        whitepaper, { path: "/harness#editions", title: t("Editions", "版本对比") },
        { path: "/poc", title: t("Book a demo", "预约演示") },
      ],
    },
    {
      key: "ai-gateway", id: "menu-ai-gateway", title: gateway.title,
      items: [
        gateway,
        { path: "/ai-gateway#gw-routing", title: t("Lyra routing", "Lyra 模型编排"), icon: Network,
          detail: t("Route calls and combine results", "自动选择模型，汇总多路结果") },
        { path: "/ai-gateway#gw-finops", title: t("Usage & budgets", "用量与预算"), icon: ReceiptText,
          detail: t("Track usage and set team budgets", "查看模型用量，设置团队预算") },
        cloud,
      ],
      shortcuts: [
        { ...docs, path: "/docs/lyra" }, { ...whitepaper, path: "/ai-gateway/whitepaper" },
        { path: lyraRepositoryUrl, title: "GitHub" },
      ],
    },
    {
      key: "solir", id: "menu-solir", title: solir.title,
      items: [
        solir,
        { path: "/solir#solir-arch-heading", title: t("Desktop architecture", "桌面端架构"), icon: Laptop,
          detail: t("See how chats and tools run locally", "了解本机会话与工具的运行方式") },
        { path: "/solir#solir-boundary-heading", title: t("Open source & enterprise", "开源与企业版"), icon: GitBranch,
          detail: t("Compare local work with team governance", "对比本地工作台与团队治理能力") },
      ],
      shortcuts: [
        { ...docs, path: "/docs/solir" },
        { path: "https://github.com/skymythos/Solir", title: "GitHub" },
      ],
    },
  ];

  const solutionsMenu: NavigationMenu = {
    key: "solutions", id: "fusion-solutions-menu", title: t("Solutions", "解决方案"),
    items: roles,
    shortcuts: [
      { path: "/solutions", title: t("All solutions", "全部解决方案"), icon: LayoutGrid },
      { path: "/poc?enquiry=enterprise#main-content", title: t("Discuss a pilot", "咨询企业试点"), icon: CalendarDays },
    ],
  };

  return { menus: [...menus, solutionsMenu], products: [...products, cloud], solutionsMenu };
}
