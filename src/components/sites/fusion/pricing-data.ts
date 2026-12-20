import type { Locale } from "@/lib/i18n";
import { lyraRepositoryUrl } from "./products-data";

export type PlanChecklistItem = {
  label: string;
  included: boolean;
};

export type PricingPlanCard = {
  id: "community" | "enterprise";
  name: string;
  availabilityLabel: string;
  modeSubtitle: string;
  featured?: boolean;
  priceLabel: string;
  priceUnit: string;
  tagline: string;
  primaryCta: string;
  primaryHref: string;
  secondaryAction: { label: string; href: string };
  primaryGroupTitle: string;
  primaryItems: PlanChecklistItem[];
};

export type ComparisonCellStatus = "included" | "excluded" | "custom";

export type ComparisonCell = {
  status: ComparisonCellStatus;
  text: string;
};

export type ComparisonRow = {
  feature: string;
  community: ComparisonCell;
  enterprise: ComparisonCell;
};

export type ComparisonGroup = {
  id: "delivery" | "suite" | "connectivity" | "governance";
  title: string;
  rows: ComparisonRow[];
};

export type ComparisonMatrix = {
  title: string;
  subtitle: string;
  featureColLabel: string;
  communityColLabel: string;
  communityColSub: string;
  enterpriseColLabel: string;
  enterpriseColSub: string;
  groups: ComparisonGroup[];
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
  highlights: string[];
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
  enterpriseHeading: string;
  enterpriseSubtitle: string;
  plans: PricingPlanCard[];
  comparison: ComparisonMatrix;
  privateBanner: PrivateArchitectureBanner;
  overview: {
    titleLine1: string;
    titleLine2: string;
    linkLabel: string;
    items: { name: string; basis: string }[];
  };
};

const zhPricing: PricingCopy = {
  title: "选择适合团队的版本",
  subtitle: "在自己的环境中运行 Harness，或单独使用开源的 Solir 和 Lyra 网关。",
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
        highlights: [
          "每次运行配置隔离，不改动本机 CLI 设置",
          "局域网与 P2P 加密直连，无需云端账号",
          "本地员工与技能配置可一键导入 Harness",
        ],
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
        highlights: [
          "一套接口兼容 OpenAI、Anthropic、Gemini 与 Decision",
          "Lyra 支持多模型自动选路与结果合成",
          "Docker Compose 快速部署，开箱可用",
        ],
        primaryLabel: "GitHub 获取源码",
        primaryHref: lyraRepositoryUrl,
        secondaryLabel: "了解 AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  enterpriseHeading: "SkyMythos Harness",
  enterpriseSubtitle: "两个版本都部署在你的基础设施上。模型调用和算力费用由你与供应商结算。",
  plans: [
    {
      id: "community",
      name: "Skyloom 社区版",
      availabilityLabel: "源码可用",
      modeSubtitle: "由团队自行部署和维护",
      priceLabel: "免费自用",
      priceUnit: "限许可允许的用途",
      tagline: "适合从一个代码仓库开始，把需求拆成可复用的研发流程，在隔离沙箱中运行并审查结果。",
      primaryCta: "查看社区版使用范围",
      primaryHref: "/docs/licensing-and-support#editions",
      secondaryAction: { label: "阅读使用指南", href: "/docs" },
      primaryGroupTitle: "社区版包含",
      primaryItems: [
        { label: "研发任务、版本化流程与交付检查", included: true },
        { label: "独立沙箱、执行快照与阶段恢复", included: true },
        { label: "托管智能体、自动化与一对一消息接入", included: true },
        { label: "项目知识、个人记忆、技能与 MCP 连接器", included: true },
      ],
    },
    {
      id: "enterprise",
      name: "Skyloom 企业版",
      availabilityLabel: "商业授权",
      modeSubtitle: "私有化部署与定制开发",
      featured: true,
      priceLabel: "按项目报价",
      priceUnit: "商业授权与定制服务",
      tagline: "适合需要跨团队协作、凭据治理和审计的组织。我们根据内网环境、业务系统和工作流程定制交付。",
      primaryCta: "咨询私有化部署与定制",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryAction: { label: "申请场景试点", href: "/poc" },
      primaryGroupTitle: "包含社区版能力，另提供",
      primaryItems: [
        { label: "KMS 凭据托管与出站域名控制", included: true },
        { label: "多智能体群聊协作与群组调度", included: true },
        { label: "执行链路审计、质量分析与成本归因", included: true },
        { label: "外部知识同步、质量治理与数字员工经验训练", included: true },
      ],
    },
  ],
  comparison: {
    title: "Harness 版本对比",
    subtitle: "从部署、协作和治理需求判断是否需要企业版。",
    featureColLabel: "功能与服务",
    communityColLabel: "社区版",
    communityColSub: "Skyloom Community",
    enterpriseColLabel: "企业版",
    enterpriseColSub: "Skyloom Enterprise",
    groups: [
      {
        id: "delivery",
        title: "授权与部署",
        rows: [
          {
            feature: "许可",
            community: { status: "included", text: "源码可用，适用附加商业条款" },
            enterprise: { status: "included", text: "按约定的团队规模和授权范围报价" },
          },
          {
            feature: "部署与集成",
            community: { status: "included", text: "自行部署、配置和升级" },
            enterprise: { status: "custom", text: "私有化部署，按项目定制内网和业务系统集成" },
          },
        ],
      },
      {
        id: "suite",
        title: "任务与协作",
        rows: [
          {
            feature: "研发流程",
            community: { status: "included", text: "任务、版本化流程、产物与检查" },
            enterprise: { status: "included", text: "包含社区版全部能力" },
          },
          {
            feature: "智能体协作",
            community: { status: "included", text: "一对一消息和自动化任务" },
            enterprise: { status: "included", text: "增加多智能体群聊和群组调度" },
          },
          {
            feature: "知识与经验",
            community: { status: "included", text: "项目知识与个人记忆" },
            enterprise: { status: "included", text: "增加外部同步、知识质量治理与经验训练" },
          },
        ],
      },
      {
        id: "governance",
        title: "安全与治理",
        rows: [
          {
            feature: "执行与凭据",
            community: { status: "included", text: "按任务隔离沙箱" },
            enterprise: { status: "included", text: "增加 Vault 凭据代理、短期租约与出站白名单" },
          },
          {
            feature: "可观测性",
            community: { status: "included", text: "OpenTelemetry 与运行摘要" },
            enterprise: { status: "included", text: "增加内容审计、质量分析与成本归因" },
          },
        ],
      },
    ],
  },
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
  title: "Choose an edition for your team",
  subtitle: "Run Harness on your infrastructure, or use the open-source Solir workbench and Lyra gateway independently.",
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
        highlights: [
          "Isolated per-run config keeps local CLI settings clean",
          "Encrypted LAN and P2P sync without a cloud account",
          "Export local agent and skill setups into Harness",
        ],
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
        highlights: [
          "Unified OpenAI, Anthropic, Gemini, and Decision APIs",
          "Lyra automatic routing and multi-model composition",
          "Ready to self-host with Docker Compose",
        ],
        primaryLabel: "View on GitHub",
        primaryHref: lyraRepositoryUrl,
        secondaryLabel: "Explore AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  enterpriseHeading: "SkyMythos Harness",
  enterpriseSubtitle: "Both editions run on your infrastructure. You pay your providers directly for compute and model usage.",
  plans: [
    {
      id: "community",
      name: "Skyloom Community",
      availabilityLabel: "Source available",
      modeSubtitle: "Deploy and maintain it yourself",
      priceLabel: "Free for internal use",
      priceUnit: "Subject to license terms",
      tagline: "Start with one repository. Turn requirements into repeatable workflows, run tasks in isolated sandboxes and review the changes.",
      primaryCta: "Check the Community license",
      primaryHref: "/docs/licensing-and-support#editions",
      secondaryAction: { label: "Read the guide", href: "/docs" },
      primaryGroupTitle: "Included in Community",
      primaryItems: [
        { label: "Tasks, versioned flows and delivery checks", included: true },
        { label: "Isolated sandboxes, snapshots and stage recovery", included: true },
        { label: "Managed agents, automations and direct messaging", included: true },
        { label: "Project knowledge, personal memory, skills and MCP", included: true },
      ],
    },
    {
      id: "enterprise",
      name: "Skyloom Enterprise",
      availabilityLabel: "Commercial license",
      modeSubtitle: "Private deployment and customization",
      featured: true,
      priceLabel: "Custom quote",
      priceUnit: "Commercial license and services",
      tagline: "For teams that need shared workflows, credential controls and auditing. We tailor deployment to your network, business systems and processes.",
      primaryCta: "Discuss a custom deployment",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryAction: { label: "Request a pilot", href: "/poc" },
      primaryGroupTitle: "Everything in Community, plus",
      primaryItems: [
        { label: "KMS-backed credentials and outbound domain controls", included: true },
        { label: "Multi-agent group chats and group scheduling", included: true },
        { label: "Trace audits, quality analysis and cost attribution", included: true },
        { label: "Knowledge sync, quality controls and employee training", included: true },
      ],
    },
  ],
  comparison: {
    title: "Compare Harness editions",
    subtitle: "See how each edition handles deployment, collaboration and governance.",
    featureColLabel: "Features and services",
    communityColLabel: "Community",
    communityColSub: "Source available",
    enterpriseColLabel: "Enterprise",
    enterpriseColSub: "Commercial license",
    groups: [
      {
        id: "delivery",
        title: "Licensing and deployment",
        rows: [
          {
            feature: "License",
            community: { status: "included", text: "Source available with additional commercial terms" },
            enterprise: { status: "included", text: "Quoted by team size and license scope" },
          },
          {
            feature: "Deployment and integration",
            community: { status: "included", text: "Install, configure and upgrade in-house" },
            enterprise: { status: "custom", text: "Private deployment with custom network and application integrations" },
          },
        ],
      },
      {
        id: "suite",
        title: "Tasks and collaboration",
        rows: [
          {
            feature: "Engineering workflows",
            community: { status: "included", text: "Tasks, versioned flows, artifacts and checks" },
            enterprise: { status: "included", text: "All Community features" },
          },
          {
            feature: "Agent collaboration",
            community: { status: "included", text: "Direct messages and automations" },
            enterprise: { status: "included", text: "Adds multi-agent group chats and group schedules" },
          },
          {
            feature: "Knowledge and experience",
            community: { status: "included", text: "Project knowledge and personal memory" },
            enterprise: { status: "included", text: "Adds external sync, quality controls and experience training" },
          },
        ],
      },
      {
        id: "governance",
        title: "Security and governance",
        rows: [
          {
            feature: "Execution and credentials",
            community: { status: "included", text: "Isolated sandbox per task" },
            enterprise: { status: "included", text: "Adds Vault proxying, short-lived leases and outbound allowlists" },
          },
          {
            feature: "Observability",
            community: { status: "included", text: "OpenTelemetry and run summaries" },
            enterprise: { status: "included", text: "Adds content audits, quality analysis and cost attribution" },
          },
        ],
      },
    ],
  },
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
