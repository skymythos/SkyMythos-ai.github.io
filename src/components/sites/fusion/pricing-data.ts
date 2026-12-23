import type { Locale } from "@/lib/i18n";
import { lyraRepositoryUrl } from "./products-data";

export type PricingPlanCard = {
  id: "community" | "enterprise";
  name: string;
  availabilityLabel: string;
  modeSubtitle: string;
  priceLabel: string;
  priceUnit: string;
  tagline: string;
  primaryCta: string;
  primaryHref: string;
  secondaryAction: { label: string; href: string };
};

type PricingFeature = Record<Locale, string> & {
  href: `/docs/${string}#${string}`;
};

export type PlanFeatureGroup = {
  id: "agents" | "security" | "engineering" | "knowledge" | "delivery";
  title: Record<Locale, string>;
  shared: PricingFeature[];
  enterpriseOnly: PricingFeature[];
};

export type PrivateArchitectureBanner = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type OpenSourceTierCard = {
  id: "solir" | "ai-gateway";
  name: string;
  license: string;
  priceLabel: string;
  priceUnit: string;
  tagline: string;
  highlights: PricingFeature[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  tertiaryLabel?: string;
  tertiaryHref?: string;
};

export type OpenSourcePricingSection = {
  title: string;
  subtitle: string;
  cards: OpenSourceTierCard[];
};

export type PricingCopy = {
  title: string;
  subtitle: string;
  openSource: OpenSourcePricingSection;
  plans: PricingPlanCard[];
  featureGroups: PlanFeatureGroup[];
  privateBanner: PrivateArchitectureBanner;
  overview: {
    titleLine1: string;
    titleLine2: string;
    linkLabel: string;
    items: { name: string; basis: string }[];
  };
};

const featureGroups: PlanFeatureGroup[] = [
  {
    id: "agents",
    title: { zh: "智能体与团队协作", en: "Agents and collaboration" },
    shared: [
      {
        zh: "创建和发布托管智能体",
        en: "Create and publish managed agents",
        href: "/docs/autopilot#two-stage-authoring-and-wizard",
      },
      {
        zh: "一对一对话与多轮会话",
        en: "Direct messages and multi-turn sessions",
        href: "/docs/managed-sessions#what-is-a-managed-session",
      },
      {
        zh: "定时任务与 Webhook 触发",
        en: "Scheduled and webhook-triggered automations",
        href: "/docs/automations#add-a-schedule-or-event",
      },
    ],
    enterpriseOnly: [
      {
        zh: "多智能体群聊协作",
        en: "Multi-agent group chats",
        href: "/docs/im-integration#multi-agent-group-chats",
      },
      {
        zh: "群内定时任务与报告推送",
        en: "Schedule tasks and reports for a group",
        href: "/docs/im-integration#group-schedules",
      },
      {
        zh: "群组共享的协作沙箱",
        en: "Dedicated sandboxes for group collaboration",
        href: "/docs/im-integration#group-sandbox",
      },
    ],
  },
  {
    id: "security",
    title: { zh: "安全与审计", en: "Security and auditing" },
    shared: [
      {
        zh: "平台与工作空间内置角色",
        en: "Built-in platform and workspace roles",
        href: "/docs/roles-permissions#built-in-roles",
      },
      {
        zh: "每个任务独享隔离沙箱",
        en: "An isolated sandbox for each engineering task",
        href: "/docs/dev-environments#three-execution-environments",
      },
      {
        zh: "运行摘要与 OpenTelemetry 接入",
        en: "Run summaries and OpenTelemetry data",
        href: "/docs/observability#four-observability-views",
      },
      {
        zh: "Token 用量与模型费用估算",
        en: "Token usage and estimated model costs",
        href: "/docs/managed-sessions#unified-autopilot-usage",
      },
    ],
    enterpriseOnly: [
      {
        zh: "自定义角色与细粒度权限矩阵",
        en: "Custom roles and a granular permission matrix",
        href: "/docs/roles-permissions#custom-roles",
      },
      {
        zh: "身份组映射与权限变更审计",
        en: "IdP group mappings and permission change logs",
        href: "/docs/roles-permissions#idp-mappings",
      },
      {
        zh: "网关代理密钥，沙箱仅使用临时凭据",
        en: "Gateway-managed secrets and temporary sandbox credentials",
        href: "/docs/security-sandbox#four-platform-security-layers",
      },
      {
        zh: "按密钥限制可访问的域名",
        en: "Restrict each managed credential to approved domains",
        href: "/docs/security-sandbox#four-platform-security-layers",
      },
      {
        zh: "会话瀑布图，追踪模型与工具调用耗时",
        en: "Trace model and tool call timings in a session waterfall",
        href: "/docs/managed-sessions#session-detail-approvals-and-trace",
      },
      {
        zh: "按角色审计已采集的执行内容",
        en: "Audit collected execution content by role",
        href: "/docs/observability#drill-down-from-business-objects",
      },
    ],
  },
  {
    id: "engineering",
    title: { zh: "研发与交付", en: "Engineering and delivery" },
    shared: [
      {
        zh: "版本化研发流程与多阶段任务",
        en: "Versioned workflows and multi-stage tasks",
        href: "/docs/flows-worknodes#core-orchestration-concepts",
      },
      {
        zh: "执行快照与阶段恢复",
        en: "Execution snapshots and stage recovery",
        href: "/docs/tasks#failure-recovery-and-recreating-a-task",
      },
      {
        zh: "产物管理与交付检查",
        en: "Artifact management and delivery checks",
        href: "/docs/tasks#track-execution-and-review-delivery",
      },
      {
        zh: "技能库与 MCP 工具接入",
        en: "Skill library and MCP tools",
        href: "/docs/marketplace-connectors#four-marketplace-asset-types",
      },
    ],
    enterpriseOnly: [],
  },
  {
    id: "knowledge",
    title: { zh: "知识库与数字员工", en: "Knowledge and digital employees" },
    shared: [
      {
        zh: "项目知识库与文档检索",
        en: "Project knowledge and document search",
        href: "/docs/knowledge#retrieval-testing-and-provenance",
      },
      {
        zh: "个人记忆与个人数字员工训练",
        en: "Personal memory and digital employee training",
        href: "/docs/employees#train-existing-employees-and-boundaries",
      },
    ],
    enterpriseOnly: [
      {
        zh: "同步指定的飞书或 Lark 文档",
        en: "Sync selected Feishu or Lark documents",
        href: "/docs/knowledge-sync#lark-doc-sync-and-jobs",
      },
      {
        zh: "知识质量评估与过期文档排查",
        en: "Assess knowledge quality and flag potentially stale documents",
        href: "/docs/knowledge-sync#quality-analytics-and-lifecycle",
      },
      {
        zh: "从资产页发起数字员工经验训练",
        en: "Start training from the digital employee asset page",
        href: "/docs/employees#asset-training",
      },
    ],
  },
  {
    id: "delivery",
    title: { zh: "部署与支持", en: "Deployment and support" },
    shared: [
      {
        zh: "在自有基础设施上运行",
        en: "Run on your own infrastructure",
        href: "/docs/licensing-and-support#community-self-hosting",
      },
      {
        zh: "接入自选模型与模型网关",
        en: "Connect your preferred models and gateways",
        href: "/docs/models-tools#configure-the-llm-gateway-and-model-catalog",
      },
    ],
    enterpriseOnly: [
      {
        zh: "由交付团队实施私有化部署",
        en: "Private deployment by our implementation team",
        href: "/docs/licensing-and-support#commercial-model-and-engagement-paths",
      },
      {
        zh: "定制对接企业身份系统与内网应用",
        en: "Custom integrations with identity providers and internal apps",
        href: "/docs/private-deployment#identify-participants-and-resource-ownership",
      },
      {
        zh: "按商业协议提供技术支持",
        en: "Technical support under a commercial agreement",
        href: "/docs/licensing-and-support#contact-and-enterprise-support",
      },
    ],
  },
];

const solirHighlights: PricingFeature[] = [
  {
    zh: "每次运行配置隔离，不改动本机 CLI 设置",
    en: "Isolated per-run config keeps local CLI settings clean",
    href: "/docs/solir/workspace-and-clis#cli-isolation",
  },
  {
    zh: "局域网与 P2P 加密直连，无需云端账号",
    en: "Encrypted LAN and P2P sync without a cloud account",
    href: "/docs/solir/clients-and-p2p#p2p-sync",
  },
  {
    zh: "本地员工与技能配置可一键导入 Harness",
    en: "Export local agent and skill setups into Harness",
    href: "/docs/solir/open-core#upgrade-path",
  },
];

const gatewayHighlights: PricingFeature[] = [
  {
    zh: "一套接口兼容 OpenAI、Anthropic、Gemini 与 Decision",
    en: "Unified OpenAI, Anthropic, Gemini, and Decision APIs",
    href: "/docs/lyra/quick-start#client-apis",
  },
  {
    zh: "Lyra 支持多模型自动选路与结果合成",
    en: "Lyra automatic routing and multi-model composition",
    href: "/docs/lyra/lyra-models#setup",
  },
  {
    zh: "Docker Compose 快速部署，开箱可用",
    en: "Ready to self-host with Docker Compose",
    href: "/docs/lyra/quick-start#first-use",
  },
];

const zhPricing: PricingCopy = {
  title: "Harness 版本对比",
  subtitle: "两个版本都部署在你的环境中。企业版包含社区版全部功能，并提供安全管控、团队协作与定制服务。",
  openSource: {
    title: "开源产品",
    subtitle: "无席位与节点限制，直接从 GitHub 获取完整源码自托管运行。",
    cards: [
      {
        id: "solir",
        name: "Solir",
        license: "Apache-2.0",
        priceLabel: "¥0",
        priceUnit: "永久免费 · 本地多端工作台",
        tagline:
          "多 Agent CLI 工作台，支持 Claude Code、Codex、Gemini CLI 等，覆盖桌面、移动与 Web。",
        highlights: solirHighlights,
        primaryLabel: "GitHub 获取源码",
        primaryHref: "https://github.com/SkyMythos-ai/skybot",
        secondaryLabel: "了解 Solir",
        secondaryHref: "/solir",
      },
      {
        id: "ai-gateway",
        name: "AI-Gateway",
        license: "AGPL-3.0-only",
        priceLabel: "¥0",
        priceUnit: "永久免费 · Rust 网关 + 控制台",
        tagline:
          "集成 Rust 推理代理、Lyra 多模型编排引擎与 Go/React 控制台的开源网关。",
        highlights: gatewayHighlights,
        primaryLabel: "GitHub 获取源码",
        primaryHref: lyraRepositoryUrl,
        secondaryLabel: "了解 AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  plans: [
    {
      id: "community",
      name: "Skyloom 社区版",
      availabilityLabel: "源码可用",
      modeSubtitle: "由团队自行部署和维护",
      priceLabel: "免费自用",
      priceUnit: "限许可允许的用途",
      tagline: "适合自行部署，用智能体写代码、跑测试并检查交付结果的团队。",
      primaryCta: "查看社区版使用范围",
      primaryHref: "/docs/licensing-and-support#editions",
      secondaryAction: { label: "阅读使用指南", href: "/docs" },
    },
    {
      id: "enterprise",
      name: "Skyloom 企业版",
      availabilityLabel: "商业授权",
      modeSubtitle: "私有化部署与定制开发",
      priceLabel: "按项目报价",
      priceUnit: "商业授权与定制服务",
      tagline: "适合需要统一管理密钥、审计智能体操作、对接内部系统的团队。",
      primaryCta: "咨询私有化部署与定制",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryAction: { label: "申请场景试点", href: "/poc" },
    },
  ],
  featureGroups,
  privateBanner: {
    title: "规划私有化部署与定制",
    description: "带上一项真实任务，一起评估网络、身份系统和业务流程，确定试点范围与交付报价。",
    primaryLabel: "咨询部署方案",
    primaryHref: "/poc?enquiry=enterprise",
    secondaryLabel: "查看安全合规",
    secondaryHref: "/security",
  },
  overview: {
    titleLine1: "在自有环境中",
    titleLine2: "运行 Harness",
    linkLabel: "对比版本与授权",
    items: [
      { name: "Solir 与 Lyra", basis: "开源，自行部署" },
      { name: "Skyloom 社区版", basis: "源码可用，按许可自行部署" },
      { name: "Skyloom 企业版", basis: "私有化部署与定制开发" },
    ],
  },
};

const enPricing: PricingCopy = {
  title: "Compare Harness editions",
  subtitle: "Both editions run on your infrastructure. Enterprise includes all Community features plus security controls, group collaboration and custom integrations.",
  openSource: {
    title: "Open-source products",
    subtitle:
      "Zero seat or node limits. Deploy directly from GitHub on your own infrastructure.",
    cards: [
      {
        id: "solir",
        name: "Solir",
        license: "Apache-2.0",
        priceLabel: "$0",
        priceUnit: "Free forever · Local multi-agent workbench",
        tagline:
          "Run Claude Code, Codex, Gemini CLI, and Grok across desktop, mobile, and web.",
        highlights: solirHighlights,
        primaryLabel: "View on GitHub",
        primaryHref: "https://github.com/SkyMythos-ai/skybot",
        secondaryLabel: "Explore Solir",
        secondaryHref: "/solir",
      },
      {
        id: "ai-gateway",
        name: "AI-Gateway",
        license: "AGPL-3.0-only",
        priceLabel: "$0",
        priceUnit: "Free forever · Rust proxy + console",
        tagline:
          "Open-source Rust LLM proxy, Lyra multi-model router, and Go/React admin console.",
        highlights: gatewayHighlights,
        primaryLabel: "View on GitHub",
        primaryHref: lyraRepositoryUrl,
        secondaryLabel: "Explore AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  plans: [
    {
      id: "community",
      name: "Skyloom Community",
      availabilityLabel: "Source available",
      modeSubtitle: "Deploy and maintain it yourself",
      priceLabel: "Free for internal use",
      priceUnit: "Subject to license terms",
      tagline: "For teams that manage their own setup and use agents to write code, run tests and review changes.",
      primaryCta: "Review license terms",
      primaryHref: "/docs/licensing-and-support#editions",
      secondaryAction: { label: "Read the guide", href: "/docs" },
    },
    {
      id: "enterprise",
      name: "Skyloom Enterprise",
      availabilityLabel: "Commercial license",
      modeSubtitle: "Private deployment and customization",
      priceLabel: "Custom quote",
      priceUnit: "Commercial license and services",
      tagline: "For teams that need managed credentials, agent activity audits and integration with internal systems.",
      primaryCta: "Discuss deployment",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryAction: { label: "Request a pilot", href: "/poc" },
    },
  ],
  featureGroups,
  privateBanner: {
    title: "Plan a private deployment",
    description: "Bring a real task. We’ll review your network, identity provider and workflows to scope a pilot and estimate customization costs.",
    primaryLabel: "Discuss deployment",
    primaryHref: "/poc?enquiry=enterprise",
    secondaryLabel: "Explore security",
    secondaryHref: "/security",
  },
  overview: {
    titleLine1: "Run Harness",
    titleLine2: "on your infrastructure",
    linkLabel: "Compare editions and licensing",
    items: [
      { name: "Solir and Lyra", basis: "Open source and self-hosted" },
      { name: "Skyloom Community", basis: "Self-hosted under the source-available license" },
      { name: "Skyloom Enterprise", basis: "Private deployment and customization" },
    ],
  },
};

export function getPricingCopy(locale: Locale = "en"): PricingCopy {
  return locale === "zh" ? zhPricing : enPricing;
}
