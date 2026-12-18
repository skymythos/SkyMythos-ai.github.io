import type { Locale } from "@/lib/i18n";

export type PlanChecklistItem = {
  label: string;
  included: boolean;
};

export type PricingPlanCard = {
  id: "byoc" | "saas";
  name: string;
  availabilityLabel: string;
  modeSubtitle: string;
  featured?: boolean;
  incoming?: boolean;
  priceLabel: string;
  priceUnit: string;
  tagline: string;
  primaryCta: string;
  primaryHref: string;
  secondaryAction: { label: string; href: string };
  primaryGroupTitle: string;
  primaryItems: PlanChecklistItem[];
};

export type ComparisonCellStatus = "included" | "excluded" | "incoming" | "custom";

export type ComparisonCell = {
  status: ComparisonCellStatus;
  text: string;
};

export type ComparisonRow = {
  feature: string;
  byoc: ComparisonCell;
  saas: ComparisonCell;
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
  byocColLabel: string;
  byocColSub: string;
  saasColLabel: string;
  saasColSub: string;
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
  title: "开源免费自托管，企业版按需授权",
  subtitle:
    "Solir 与 AI-Gateway 永久开源免费；SkyMythos Harness 提供 BYOC 私有云授权与全托管 SaaS。",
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
        primaryHref: "https://github.com/apigo-labs/ai-gateway",
        secondaryLabel: "了解 AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  enterpriseHeading: "SkyMythos Harness 企业版",
  enterpriseSubtitle:
    "提供 7×24 托管智能体、隔离沙箱、企业知识库与统一审计治理。",
  plans: [
    {
      id: "byoc",
      name: "BYOC 模式",
      availabilityLabel: "现已开放",
      modeSubtitle: "客户自有云部署",
      featured: true,
      priceLabel: "年度软件授权",
      priceUnit: "零算力与模型溢价",
      tagline:
        "控制面、知识库与沙箱运行在企业自有云，仅收软件授权费，算力与大模型在自有账户独立结算。",
      primaryCta: "获取 BYOC 授权报价",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryAction: { label: "申请 POC 场景验证", href: "/poc" },
      primaryGroupTitle: "核心交付与边界",
      primaryItems: [
        {
          label: "纯软件年度授权，不捆绑算力与 Token 溢价",
          included: true,
        },
        {
          label: "控制面、存储与沙箱运行于客户自有云 VPC",
          included: true,
        },
        {
          label: "内置 SkyBot、8 大岗位员工与知识库 RAG",
          included: true,
        },
        {
          label: "直连企业内网自部署大模型与私有代码仓",
          included: true,
        },
        {
          label: "OTel 审计日志导出至自有栈与架构师支持",
          included: true,
        },
      ],
    },
    {
      id: "saas",
      name: "SaaS 模式",
      availabilityLabel: "即将推出",
      modeSubtitle: "官方全托管云",
      incoming: true,
      priceLabel: "全托管订阅",
      priceUnit: "含计算与存储资源",
      tagline:
        "开箱即用的云端工作空间，运行集群、隔离沙箱与版本升级均由官方托管运维，免自建基础设施。",
      primaryCta: "登记 SaaS 上线通知",
      primaryHref: "/poc",
      secondaryAction: {
        label: "现阶段咨询 BYOC 交付",
        href: "/poc?enquiry=enterprise",
      },
      primaryGroupTitle: "核心交付与边界",
      primaryItems: [
        {
          label: "平台与底层计算存储资源一体化订阅",
          included: true,
        },
        {
          label: "控制面、存储与沙箱由官方全托管运维",
          included: true,
        },
        {
          label: "内置 SkyBot、8 大岗位员工与知识库 RAG",
          included: true,
        },
        {
          label: "不支持内网自部署模型与私有网络直连",
          included: false,
        },
        {
          label: "仅提供云端审计视图与标准工单支持",
          included: false,
        },
      ],
    },
  ],
  comparison: {
    title: "BYOC 与 SaaS 功能对比",
    subtitle:
      "核心智能体与知识协作能力一致，差异集中在资源托管边界、内网连接与治理支持。",
    featureColLabel: "对比维度",
    byocColLabel: "BYOC 模式",
    byocColSub: "年度软件授权 · 客户自有云",
    saasColLabel: "SaaS 模式",
    saasColSub: "即将推出 · 官方全托管",
    groups: [
      {
        id: "delivery",
        title: "交付架构与资源托管",
        rows: [
          {
            feature: "当前开放状态",
            byoc: { status: "included", text: "现已开放 · 支持 POC 验证" },
            saas: { status: "incoming", text: "即将推出 · 可预约通知" },
          },
          {
            feature: "计费方式",
            byoc: { status: "included", text: "年度软件授权" },
            saas: { status: "incoming", text: "全托管服务订阅" },
          },
          {
            feature: "控制面与数据库",
            byoc: { status: "included", text: "客户自有云 VPC / 本地集群" },
            saas: { status: "included", text: "官方全托管云" },
          },
          {
            feature: "沙箱算力与存储",
            byoc: { status: "included", text: "客户自有云运行并结算" },
            saas: { status: "included", text: "官方托管弹性供给" },
          },
          {
            feature: "运维与版本升级",
            byoc: { status: "custom", text: "客户自主管控 + 升级包指导" },
            saas: { status: "included", text: "官方持续运维与升级" },
          },
        ],
      },
      {
        id: "suite",
        title: "核心智能体与知识套件",
        rows: [
          {
            feature: "SkyBot 项目空间与多轮 Thread",
            byoc: { status: "included", text: "完整支持" },
            saas: { status: "included", text: "完整支持" },
          },
          {
            feature: "8 大岗位数字员工与记忆召回",
            byoc: { status: "included", text: "全部 8 大岗位" },
            saas: { status: "included", text: "全部 8 大岗位" },
          },
          {
            feature: "阶段化 Tasks & Flows（可核查产物）",
            byoc: { status: "included", text: "完整支持" },
            saas: { status: "included", text: "完整支持" },
          },
          {
            feature: "三级知识库、双模检索与 LightRAG",
            byoc: { status: "included", text: "完整支持（数据不出自有云）" },
            saas: { status: "included", text: "完整支持（云端托管存储）" },
          },
          {
            feature: "Autopilot（托管 Agents、Sessions 与 Trace）",
            byoc: { status: "included", text: "完整支持" },
            saas: { status: "included", text: "完整支持" },
          },
          {
            feature: "内部 Skill / MCP / Flow 能力市场",
            byoc: { status: "included", text: "组织级跨部门共享治理" },
            saas: { status: "included", text: "工作空间内共享复用" },
          },
        ],
      },
      {
        id: "connectivity",
        title: "模型接入与内网连接",
        rows: [
          {
            feature: "公网商业大模型 API",
            byoc: { status: "included", text: "自带 API Key（零算力溢价）" },
            saas: { status: "included", text: "托管模型配额或自有 Key" },
          },
          {
            feature: "内网自部署 / 私有大模型直连",
            byoc: { status: "included", text: "原生直连（BYOC 独享）" },
            saas: { status: "excluded", text: "不支持内网模型直连" },
          },
          {
            feature: "飞书 / 企微 / 钉钉 / Slack 协同",
            byoc: { status: "included", text: "自建应用与私有回调" },
            saas: { status: "included", text: "官方托管应用授权" },
          },
          {
            feature: "离线部署与私有 Git / ERP 直连",
            byoc: { status: "included", text: "支持纯内网与离线部署" },
            saas: { status: "excluded", text: "仅限公网 API / Webhook" },
          },
        ],
      },
      {
        id: "governance",
        title: "安全治理与技术支持",
        rows: [
          {
            feature: "云电脑、本机连接器与 E2B 沙箱",
            byoc: { status: "included", text: "客户集群 + Vault Gateway" },
            saas: { status: "included", text: "托管多租户隔离沙箱" },
          },
          {
            feature: "统一身份认证（OIDC / SSO）与权限",
            byoc: { status: "included", text: "内网 IdP 对接与跨部门 RBAC" },
            saas: { status: "included", text: "标准 OIDC / SSO 与空间角色" },
          },
          {
            feature: "OpenTelemetry 审计导出至自有栈",
            byoc: { status: "included", text: "实时导出至自有 SIEM / APM" },
            saas: { status: "excluded", text: "仅提供云端审计视图" },
          },
          {
            feature: "解决方案架构师与 POC 支持",
            byoc: { status: "included", text: "专属架构师拓扑评估与陪跑" },
            saas: { status: "excluded", text: "在线文档与标准工单" },
          },
        ],
      },
    ],
  },
  privateBanner: {
    title: "BYOC 私有云评估与场景试点",
    description:
      "支持围绕 1–2 个真实业务场景开展 POC 验证，解决方案架构师协助核对网络边界、SSO 与资源规划。",
    primaryLabel: "咨询 BYOC 与试点",
    primaryHref: "/poc?enquiry=enterprise",
    secondaryLabel: "私有化部署前置清单",
    secondaryHref: "/docs/private-deployment",
  },
  overview: {
    titleLine1: "开源工具免费自托管",
    titleLine2: "企业平台按需授权",
    linkLabel: "比较部署方式与定价",
    items: [
      {
        name: "Solir 与 AI-Gateway",
        basis: "Apache-2.0 / AGPL-3.0 · 自行部署",
      },
      {
        name: "Harness · 企业自有云",
        basis: "客户自有云部署 · 仅收取软件授权费用",
      },
      {
        name: "Harness · SaaS（筹备中）",
        basis: "由 SkyMythos 托管基础设施和运行环境",
      },
    ],
  },
};

const enPricing: PricingCopy = {
  title: "Free open-source core. Flexible enterprise licensing.",
  subtitle:
    "Self-host Solir and AI-Gateway free forever, or deploy SkyMythos Harness via BYOC licensing or managed SaaS.",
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
        primaryHref: "https://github.com/apigo-labs/ai-gateway",
        secondaryLabel: "Explore AI-Gateway",
        secondaryHref: "/ai-gateway",
        tertiaryLabel: "MaaS (apigo.ai)",
        tertiaryHref: "https://apigo.ai",
      },
    ],
  },
  enterpriseHeading: "SkyMythos Harness Enterprise",
  enterpriseSubtitle:
    "7×24 managed agents, isolated sandboxes, enterprise RAG, and unified audit governance.",
  plans: [
    {
      id: "byoc",
      name: "BYOC Mode",
      availabilityLabel: "Available now",
      modeSubtitle: "Deployed in your cloud",
      featured: true,
      priceLabel: "Annual Software License",
      priceUnit: "Zero compute or token markup",
      tagline:
        "Run the control plane, knowledge base, and sandboxes in your own VPC. Pay only for the software license while settling compute and models directly.",
      primaryCta: "Request BYOC quote",
      primaryHref: "/poc?enquiry=enterprise",
      secondaryAction: { label: "Request a scoped POC", href: "/poc" },
      primaryGroupTitle: "Delivery & boundaries",
      primaryItems: [
        {
          label: "Annual software license with zero compute or token markup",
          included: true,
        },
        {
          label: "Control plane, storage, and sandboxes stay in your VPC",
          included: true,
        },
        {
          label: "Full SkyBot, 8 role AI employees, and enterprise RAG",
          included: true,
        },
        {
          label: "Direct links to intranet self-hosted LLMs and private Git",
          included: true,
        },
        {
          label: "OTel audit export to your SIEM and dedicated architect review",
          included: true,
        },
      ],
    },
    {
      id: "saas",
      name: "SaaS Mode",
      availabilityLabel: "Coming soon",
      modeSubtitle: "Fully managed cloud",
      incoming: true,
      priceLabel: "Managed Subscription",
      priceUnit: "Compute and storage included",
      tagline:
        "Turnkey cloud workspaces where runtime clusters, isolated sandboxes, and upgrades are fully operated by SkyMythos with zero infra to manage.",
      primaryCta: "Join SaaS waitlist",
      primaryHref: "/poc",
      secondaryAction: {
        label: "Deploy now via BYOC",
        href: "/poc?enquiry=enterprise",
      },
      primaryGroupTitle: "Delivery & boundaries",
      primaryItems: [
        {
          label: "Unified subscription covering platform and cloud compute",
          included: true,
        },
        {
          label: "Control plane, storage, and sandboxes operated by us",
          included: true,
        },
        {
          label: "Full SkyBot, 8 role AI employees, and enterprise RAG",
          included: true,
        },
        {
          label: "No direct link to intranet LLMs or private VPC networks",
          included: false,
        },
        {
          label: "Cloud workspace audit views and standard ticket support only",
          included: false,
        },
      ],
    },
  ],
  comparison: {
    title: "BYOC vs. SaaS comparison",
    subtitle:
      "Both models share the core agent and knowledge suite, differing in hosting ownership, intranet connectivity, and governance.",
    featureColLabel: "Capability",
    byocColLabel: "BYOC Mode",
    byocColSub: "Annual license · Your cloud",
    saasColLabel: "SaaS Mode",
    saasColSub: "Coming soon · Managed cloud",
    groups: [
      {
        id: "delivery",
        title: "Delivery & hosting",
        rows: [
          {
            feature: "Availability",
            byoc: { status: "included", text: "Available now · Supports POC" },
            saas: { status: "incoming", text: "Coming soon · Waitlist open" },
          },
          {
            feature: "Billing model",
            byoc: { status: "included", text: "Annual software license" },
            saas: { status: "incoming", text: "Managed subscription" },
          },
          {
            feature: "Control plane & database",
            byoc: { status: "included", text: "Customer VPC or on-prem cluster" },
            saas: { status: "included", text: "Fully hosted by SkyMythos" },
          },
          {
            feature: "Sandbox compute & storage",
            byoc: { status: "included", text: "Runs & billed in your cloud" },
            saas: { status: "included", text: "Managed elastic provisioning" },
          },
          {
            feature: "Operations & upgrades",
            byoc: { status: "custom", text: "Customer-operated + release guide" },
            saas: { status: "included", text: "Managed ops, backup & upgrades" },
          },
        ],
      },
      {
        id: "suite",
        title: "Core agent & knowledge suite",
        rows: [
          {
            feature: "SkyBot workspaces & isolated threads",
            byoc: { status: "included", text: "Full support" },
            saas: { status: "included", text: "Full support" },
          },
          {
            feature: "8 role AI employees & memory recall",
            byoc: { status: "included", text: "All 8 roles" },
            saas: { status: "included", text: "All 8 roles" },
          },
          {
            feature: "Staged Tasks & Flows with reviewable artifacts",
            byoc: { status: "included", text: "Full support" },
            saas: { status: "included", text: "Full support" },
          },
          {
            feature: "3-tier RAG & LightRAG citations",
            byoc: { status: "included", text: "Full support (stays in your cloud)" },
            saas: { status: "included", text: "Full support (hosted storage)" },
          },
          {
            feature: "Autopilot (Managed Agents, Sessions & Trace)",
            byoc: { status: "included", text: "Full support" },
            saas: { status: "included", text: "Full support" },
          },
          {
            feature: "Internal Skill, MCP & Flow marketplace",
            byoc: { status: "included", text: "Org-wide cross-team governance" },
            saas: { status: "included", text: "Workspace-scoped sharing" },
          },
        ],
      },
      {
        id: "connectivity",
        title: "Model & intranet connectivity",
        rows: [
          {
            feature: "Commercial cloud LLM APIs",
            byoc: { status: "included", text: "BYO API key (zero markup)" },
            saas: { status: "included", text: "Hosted quota or BYO API key" },
          },
          {
            feature: "Intranet self-hosted / private LLMs",
            byoc: { status: "included", text: "Native direct link (BYOC only)" },
            saas: { status: "excluded", text: "No intranet model direct link" },
          },
          {
            feature: "Lark, WeCom, DingTalk & Slack",
            byoc: { status: "included", text: "Self-hosted app & private callbacks" },
            saas: { status: "included", text: "Managed OAuth app connection" },
          },
          {
            feature: "Air-gapped & intranet Git / ERP access",
            byoc: { status: "included", text: "Air-gapped & direct intranet link" },
            saas: { status: "excluded", text: "Public HTTPS APIs & webhooks only" },
          },
        ],
      },
      {
        id: "governance",
        title: "Security governance & support",
        rows: [
          {
            feature: "Cloud Computer, connector & E2B sandboxes",
            byoc: { status: "included", text: "Your cluster + Vault Gateway" },
            saas: { status: "included", text: "Managed multi-tenant sandboxes" },
          },
          {
            feature: "Enterprise OIDC / SSO & RBAC",
            byoc: { status: "included", text: "Internal IdP & cross-team RBAC" },
            saas: { status: "included", text: "Standard OIDC / SSO & roles" },
          },
          {
            feature: "OpenTelemetry audit export to SIEM",
            byoc: { status: "included", text: "Real-time export to your SIEM" },
            saas: { status: "excluded", text: "Cloud workspace audit views only" },
          },
          {
            feature: "Solutions architect & POC support",
            byoc: { status: "included", text: "Dedicated topology & POC review" },
            saas: { status: "excluded", text: "Docs & standard ticket support" },
          },
        ],
      },
    ],
  },
  privateBanner: {
    title: "BYOC architecture review & scoped POC",
    description:
      "Validate 1–2 real workflows in your own cloud with our solutions architects covering VPC boundaries, SSO, and sizing.",
    primaryLabel: "Discuss BYOC & POC",
    primaryHref: "/poc?enquiry=enterprise",
    secondaryLabel: "Private deployment checklist",
    secondaryHref: "/docs/private-deployment",
  },
  overview: {
    titleLine1: "Self-host for free",
    titleLine2: "or license Harness",
    linkLabel: "Compare open source, BYOC & SaaS",
    items: [
      {
        name: "Solir and AI-Gateway",
        basis: "Apache-2.0 / AGPL-3.0 · Free to self-host",
      },
      {
        name: "Harness · BYOC",
        basis: "Deployed in your cloud · Software license fee only",
      },
      {
        name: "Harness · SaaS (planned)",
        basis: "Infrastructure managed by SkyMythos",
      },
    ],
  },
};

export function getPricingCopy(locale: Locale = "en"): PricingCopy {
  return locale === "zh" ? zhPricing : enPricing;
}
