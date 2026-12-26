import type { Locale } from "@/lib/i18n";

export const lyraRepositoryUrl = "https://github.com/skymythos/lyra";

export type FlagshipSlug = "solir" | "ai-gateway" | "harness";

export type ProductEditionKind = "opensource" | "community-and-enterprise";

export type ProductLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProductFeature = {
  title: string;
  description: string;
  tag?: string;
};

export type ArchitectureRow = {
  layer: string;
  tech: string;
  responsibility: string;
};

export type QuickStartCommand = {
  label: string;
  code: string;
};

export type BoundaryRow = {
  dimension: string;
  ossValue: string;
  enterpriseValue: string;
};

export type FlagshipProduct = {
  slug: FlagshipSlug;
  name: string;
  edition: ProductEditionKind;
  editionBadge: string;
  licenseLabel: string;
  shortTagline: string;
  heroTitle: string;
  heroDescription: string;
  portfolioSummary: string;
  highlights: string[];
  route: string;
  docsRoute: string;
  githubUrl?: string;
  maasUrl?: string;
  primaryCta: ProductLink | "download-solir";
  secondaryCta: ProductLink;
  tertiaryCta?: ProductLink;
  featuresTitle: string;
  featuresSubtitle: string;
  features: ProductFeature[];
  architectureTitle: string;
  architectureSubtitle: string;
  architectureHeaders: { layer: string; tech: string; responsibility: string };
  architectureRows: ArchitectureRow[];
  quickStartTitle: string;
  quickStartSubtitle: string;
  quickStartCommands: QuickStartCommand[];
  boundaryTitle?: string;
  boundarySubtitle?: string;
  boundaryHeaders?: { dimension: string; oss: string; enterprise: string };
  boundaryRows?: BoundaryRow[];
  upgradeNote?: {
    title: string;
    description: string;
    command: string;
  };
};

const enProducts: FlagshipProduct[] = [
  {
    slug: "solir",
    name: "Solir",
    edition: "opensource",
    editionBadge: "Open Source · Apache-2.0",
    licenseLabel: "Apache-2.0",
    shortTagline: "A local workspace for coding agents, projects and code review",
    heroTitle: "Your coding agents,\none workspace",
    heroDescription:
      "Run Claude Code and Codex in separate threads on the same project. Open Tasks Overview to track progress, change counts and pending approvals.",
    portfolioSummary:
      "Work with local coding agents and track each thread’s branch, changes and approval requests.",
    highlights: [
      "Choose from installed agents and available models",
      "Review files, terminals and diffs alongside your conversation",
      "Follow parallel threads and approvals in Tasks Overview",
    ],
    route: "/solir",
    docsRoute: "/docs/solir",
    githubUrl: "https://github.com/skymythos/Solir",
    primaryCta: "download-solir",
    secondaryCta: {
      label: "Read the docs",
      href: "/docs/solir",
    },
    tertiaryCta: {
      label: "Compare editions",
      href: "/pricing",
    },
    featuresTitle: "From opening a project to reviewing changes",
    featuresSubtitle:
      "Check which directory your agents can access, then split investigation, implementation and tests across threads.",
    features: [
      {
        title: "Check project access",
        description:
          "Choose a local repository, verify its root and branch, and select a coordinator. You can also start a standalone conversation without a project.",
      },
      {
        title: "Choose an agent and model",
        description:
          "Connect an installed CLI and select the agent at the top of the chat. The composer shows the models and reasoning levels available for that session.",
      },
      {
        title: "Separate research from edits",
        description:
          "Use the main chat to investigate or delegate work. For edits, open a writable thread and review the starting point and files for its separate working copy.",
      },
      {
        title: "Inspect files alongside chat",
        description:
          "Open Summary to see project conversations and change counts. View files, review diffs or run a terminal in a split pane while keeping your chat open.",
      },
      {
        title: "Track parallel work",
        description:
          "Open Tasks Overview from the project row. Switch between Kanban and Grouped List, then select a thread to check its branch, change counts and approval requests.",
      },
      {
        title: "Edit a suggested follow-up",
        description:
          "Supported agents can suggest a next message after a reply. Press Tab to put it in your draft, edit it and send when ready. Press Esc to dismiss the suggestion.",
      },
    ],
    architectureTitle: "How the local workspace runs",
    architectureSubtitle:
      "The desktop app starts a private daemon. History stays on your computer. Your agent may send messages, files and code to its provider.",
    architectureHeaders: {
      layer: "Layer",
      tech: "Technology",
      responsibility: "Role",
    },
    architectureRows: [
      {
        layer: "Local daemon and CLI",
        tech: "Go · solird / slr",
        responsibility: "solird manages projects, sessions, agent processes and approvals. The slr CLI connects to a standalone daemon.",
      },
      {
        layer: "Client transport",
        tech: "Clef · Protobuf",
        responsibility: "Carries requests, events and terminal data over a local Unix socket.",
      },
      {
        layer: "Chat and workbench",
        tech: "Stave · TypeScript · React",
        responsibility: "Keeps drafts, tool tabs and panel layouts separate by session and location. Supports split and full views.",
      },
      {
        layer: "Desktop host",
        tech: "Tauri · Rust",
        responsibility: "Loads the shared interface and manages native windows, secure storage, directory selection and browser views.",
      },
    ],
    quickStartTitle: "Build the macOS app from source",
    quickStartSubtitle:
      "Run these commands from the Solir repository root with Go 1.26, Node.js 22+, pnpm 9, Rust, Xcode and the macOS 26 SDK or later.",
    quickStartCommands: [
      {
        label: "1. Install dependencies",
        code: "pnpm install --frozen-lockfile",
      },
      {
        label: "2. Build the desktop app",
        code: "make build-macos",
      },
      {
        label: "3. Launch Solir",
        code: "open dist/Solir.app",
      },
    ],
    boundaryTitle: "Solir and Harness Enterprise",
    boundarySubtitle:
      "Use Solir locally under Apache-2.0. Harness offers self-hosted Community and Enterprise editions. The comparison below covers Enterprise.",
    boundaryHeaders: {
      dimension: "Dimension",
      oss: "Solir (Apache-2.0)",
      enterprise: "SkyMythos Harness (Commercial)",
    },
    boundaryRows: [
      {
        dimension: "Designed For",
        ossValue: "Individual developers & small tech teams",
        enterpriseValue: "Engineering & business teams (50–5,000+ seats)",
      },
      {
        dimension: "Execution Environment",
        ossValue: "Local project directory or Git worktree",
        enterpriseValue: "Isolated Kubernetes / gVisor / E2B cloud sandboxes",
      },
      {
        dimension: "Credential Handling",
        ossValue: "Local environment variables & OS Keychain",
        enterpriseValue: "Zero-Plaintext Vault Gateway; secrets stay outside sandboxes",
      },
      {
        dimension: "Availability",
        ossValue: "Runs while your workstation is active",
        enterpriseValue: "24/7 unattended execution across sleep and pod restarts",
      },
      {
        dimension: "Identity & Governance",
        ossValue: "Local owner token & paired devices",
        enterpriseValue: "Enterprise OIDC/SSO, multi-workspace RBAC & audit trail",
      },
      {
        dimension: "Knowledge & Reporting",
        ossValue: "Project memory and local conversation history",
        enterpriseValue: "Permissioned team knowledge base & usage dashboards",
      },
    ],
    upgradeNote: {
      title: "Share an agent profile",
      description:
        "With the standalone daemon running, run ./bin/slr agent list from the repository root. Replace AGENT_ID with a listed ID to export one profile as JSON. Check the instructions for sensitive information before sharing.",
      command: "./bin/slr agent export AGENT_ID",
    },
  },
  {
    slug: "ai-gateway",
    name: "AI-Gateway",
    edition: "opensource",
    editionBadge: "Open Source · AGPL-3.0-only",
    licenseLabel: "AGPL-3.0-only",
    shortTagline: "Open-source Rust LLM gateway, Lyra routing engine & FinOps console",
    heroTitle: "One gateway for\nmodels and spend",
    heroDescription:
      "Connect model providers through one open-source gateway. Route with Lyra and manage usage and budgets in one console.",
    portfolioSummary:
      "Open-source Rust LLM gateway, Lyra multi-model routing engine, and Go console with spending limits and synchronous usage settlement.",
    highlights: [
      "Unified proxy for OpenAI, Anthropic, Gemini & Decision",
      "Lyra multi-model Composition & Auto routing",
      "Member USD caps, balance gates & sync settlement",
    ],
    route: "/ai-gateway",
    docsRoute: "/docs/lyra",
    githubUrl: lyraRepositoryUrl,
    maasUrl: "https://apigo.ai",
    primaryCta: {
      label: "View on GitHub",
      href: lyraRepositoryUrl,
      external: true,
    },
    secondaryCta: {
      label: "Deployment & Quick Start",
      href: "/docs/lyra",
    },
    tertiaryCta: {
      label: "Read Product Whitepaper",
      href: "/ai-gateway/whitepaper",
    },
    featuresTitle: "Designed for reliable routing and accurate billing",
    featuresSubtitle:
      "The Rust gateway reads routing snapshots from Redis and reports usage to the control plane synchronously.",
    features: [
      {
        title: "One Endpoint Across Model Protocols",
        description:
          "Serve OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, Gemini-compatible traffic, and Decision routing, with built-in cross-protocol streaming conversion.",
      },
      {
        title: "Lyra Multi-Model Orchestration",
        description:
          "Combine up to four candidate models with a synthesizer or configure Auto routing directly in the console. Underlying calls settle normally with zero double-charging.",
      },
      {
        title: "Synchronous Usage Settlement",
        description:
          "Set spending limits on members and API keys. The gateway reports usage synchronously. Incomplete usage evidence can leave charges pending review.",
      },
      {
        title: "Provider Presets & Balance Gating",
        description:
          "Start from preset templates for OpenAI, Anthropic, Gemini, DeepSeek, Kimi, GLM, StepFun, SiliconFlow, OpenRouter, or custom URLs—routing only active providers with positive balance.",
      },
      {
        title: "Embedded Management Console",
        description:
          "Manage team members, import upstream model catalogs, bind procurement pricing, inspect daily/monthly usage, and test prompts in Chat from a single binary.",
      },
      {
        title: "Managed Web Search & Telemetry",
        description:
          "Enable managed web search per API key snapshot across protocols, export OpenTelemetry traces, and expose Prometheus metrics on an isolated listener.",
      },
    ],
    architectureTitle: "Repository Components",
    architectureSubtitle:
      "Clear boundaries between the Rust inference proxy, Lyra engine, and Go control plane.",
    architectureHeaders: {
      layer: "Component",
      tech: "Stack",
      responsibility: "Role",
    },
    architectureRows: [
      {
        layer: "gateway/ (tclaw-gateway)",
        tech: "Rust 1.94",
        responsibility:
          "HTTP inference proxy, Redis identity and routing projection reader, cross-protocol stream conversion, USD limit enforcement, and synchronous usage reporting.",
      },
      {
        layer: "crates/lyra-engine/",
        tech: "Rust Workspace",
        responsibility:
          "Runs Composition and Auto in the gateway by default, or in a separate process with the split layout.",
      },
      {
        layer: "control-plane/",
        tech: "Go 1.26",
        responsibility:
          "Manages PostgreSQL schema, member accounts, personal API keys, provider balances, usage_records settlement, and Redis snapshot updates.",
      },
      {
        layer: "control-plane/console/",
        tech: "React + Vite",
        responsibility:
          "Embedded management UI for bootstrapping admins, importing model catalogs, configuring Lyra models, and reviewing usage.",
      },
      {
        layer: "deploy/ & tools/",
        tech: "Docker Compose / K8s",
        responsibility:
          "Compose release bundles, Kubernetes deployment docs, and mock-llm-provider for local protocol and settlement testing.",
      },
    ],
    quickStartTitle: "Run Locally with Docker Compose",
    quickStartSubtitle:
      "Binds to loopback by default: Console at 127.0.0.1:18888, Inference Gateway at 127.0.0.1:8080.",
    quickStartCommands: [
      {
        label: "1. Verify the Compose release archive before a fresh install",
        code: "tar -xzf lyra-compose.tar.gz\ncd lyra-compose\ndocker compose up -d\ndocker compose ps",
      },
      {
        label: "2. Send a Chat Completions request",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer YOUR_LYRA_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"your-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
      {
        label: "3. Call a configured Lyra Composition or Auto model",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer YOUR_LYRA_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"lyra/my-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
    ],
  },
  {
    slug: "harness",
    name: "SkyMythos Harness",
    edition: "community-and-enterprise",
    editionBadge: "Community & Enterprise",
    licenseLabel: "Source-available Community and commercial Enterprise",
    shortTagline: "Self-hosted agent workflows for teams",
    heroTitle: "AI employees\nfor your team",
    heroDescription:
      "Run agents on your infrastructure and review their work. Self-host Skyloom Community or customize a private deployment with Skyloom Enterprise.",
    portfolioSummary:
      "Self-host Skyloom Community for agent workflows or customize a private Skyloom Enterprise deployment.",
    highlights: [
      "SkyBot workspaces, role-based AI Employees & staged Flows",
      "24/7 Autopilot Managed Agents with IM & OpenAPI intake",
      "Isolated K8s/E2B sandboxes with Zero-Plaintext Vault egress",
    ],
    route: "/harness",
    docsRoute: "/docs",
    primaryCta: {
      label: "Book a Demo / POC",
      href: "/poc",
    },
    secondaryCta: {
      label: "Compare editions",
      href: "/harness#editions",
    },
    tertiaryCta: {
      label: "Read Harness Docs",
      href: "/docs",
    },
    featuresTitle: "Collaboration and governance in Enterprise",
    featuresSubtitle:
      "Start with conversational project work in SkyBot and scale up to deterministic Flows and 24/7 Managed Agents.",
    features: [
      {
        title: "SkyBot Workspace",
        description:
          "Keep goals, conversations, authorized tools, and deliverables together in a shared project space.",
      },
      {
        title: "AI Employees",
        description:
          "Define reusable roles, skills and knowledge for your team using instructions you have tested in Solir.",
      },
      {
        title: "Tasks & Flows",
        description:
          "Freeze task specs, models, and knowledge versions, then progress through reviewable stages to deliver tested diffs.",
      },
      {
        title: "Autopilot & Managed Agents",
        description:
          "Run persistent multi-turn agent sessions and scheduled flows connected to Feishu, Lark, Slack, WeCom, DingTalk, and OpenAPI.",
      },
      {
        title: "Enterprise Knowledge",
        description:
          "Maintain permissioned team knowledge bases where every retrieved answer links directly back to its source document.",
      },
      {
        title: "Cloud Computer & Vault",
        description:
          "Give developers persistent cloud machines alongside stateless sandboxes where upstream secrets stay behind an egress Vault.",
      },
    ],
    architectureTitle: "Enterprise control plane and sandbox runtime",
    architectureSubtitle:
      "Identity, versioned task specs, and credential vaults live in the control plane; agent sessions run inside isolated sandboxes.",
    architectureHeaders: {
      layer: "Subsystem",
      tech: "Implementation",
      responsibility: "Role",
    },
    architectureRows: [
      {
        layer: "Control Plane & Console",
        tech: "Go + Protobuf / Connect + React",
        responsibility:
          "Handles enterprise OIDC/SSO, workspace RBAC, frozen task specs, skill marketplace, and web workbench.",
      },
      {
        layer: "Sandbox Supervisor & DAG Runtime",
        tech: "Kubernetes Agent Sandbox + gVisor / E2B",
        responsibility:
          "Runs multi-stage agent sessions per task with artifact contracts, Unit Gates, and snapshot resume.",
      },
      {
        layer: "Model & Credential Boundary",
        tech: "AI-Gateway + Zero-Plaintext Vault Gateway",
        responsibility:
          "Connects self-hosted AI-Gateway endpoints while injecting proxied egress credentials restricted by allowedHosts.",
      },
      {
        layer: "Knowledge & Memory",
        tech: "Native Go Agent Memory + LightRAG",
        responsibility:
          "Freezes user memory per task and recalls versioned repository and project knowledge with citations.",
      },
      {
        layer: "Autopilot & IM Connectors",
        tech: "RunJournal v2 + Signed IM Webhooks",
        responsibility:
          "Hosts 24/7 Managed Agents with isolated per-caller sessions, MCP tool approvals, and scheduled workflows.",
      },
    ],
    quickStartTitle: "Evaluate in Your Own Environment",
    quickStartSubtitle:
      "Validate locally with OrbStack or deploy via Helm onto your Kubernetes cluster.",
    quickStartCommands: [
      {
        label: "Run local task runtime evaluation",
        code: "make run-local\n# Open http://127.0.0.1:8080 -> Settings -> LLM Gateways (connect AI-Gateway)",
      },
      {
        label: "Deploy to Kubernetes via Helm",
        code: "deploy/helm/deploy-local.sh \"$HOME/.config/fusion/helm-private.yaml\" \\\n  -f \"$HOME/.config/fusion/site.yaml\" \\\n  -f \"$HOME/.config/fusion/images.yaml\"",
      },
    ],
  },
];

const zhProducts: FlagshipProduct[] = [
  {
    slug: "solir",
    name: "Solir",
    edition: "opensource",
    editionBadge: "开源 · Apache-2.0",
    licenseLabel: "Apache-2.0",
    shortTagline: "管理本地项目、编程助手和代码变更",
    heroTitle: "多个编程助手，\n一个本地工作台",
    heroDescription:
      "让 Claude Code 和 Codex 在同一项目中分头工作。打开任务总览，查看各线程的进度、变更统计和待审批操作。",
    portfolioSummary:
      "在本地项目中使用多款编程助手，按线程查看分支、变更和待审批操作。",
    highlights: [
      "从本机已安装的助手中选择工具和模型",
      "对照会话查看文件、终端和代码差异",
      "在任务总览中跟进并行工作和审批",
    ],
    route: "/solir",
    docsRoute: "/docs/solir",
    githubUrl: "https://github.com/skymythos/Solir",
    primaryCta: "download-solir",
    secondaryCta: {
      label: "使用文档",
      href: "/docs/solir",
    },
    tertiaryCta: {
      label: "对比开源版与企业版",
      href: "/pricing",
    },
    featuresTitle: "从打开项目到审查改动",
    featuresSubtitle:
      "先核对助手可以访问的目录，再把排查、修改和测试分到不同线程。",
    features: [
      {
        title: "确认项目范围",
        description:
          "选择本地仓库，查看实际根目录和分支，再指定协调者。只想讨论一个问题时，也可以打开独立对话。",
      },
      {
        title: "选择助手和模型",
        description:
          "连接本机安装的 CLI，在会话顶部选择助手。输入区会列出可用的模型和推理强度，选项随助手和会话而变化。",
      },
      {
        title: "分开阅读和编辑",
        description:
          "在主会话中梳理问题或分派工作。需要改代码时，打开可编辑的线程，核对独立工作区的起点和要带入的文件。",
      },
      {
        title: "边聊边核对文件",
        description:
          "打开摘要查看项目对话和变更统计。在工作台分屏查看文件、审查代码差异或运行终端，保留当前会话。",
      },
      {
        title: "跟进并行任务",
        description:
          "从项目行打开任务总览，在看板与分组列表之间切换。选择线程查看分支、变更统计和待审批请求，再决定是否继续。",
      },
      {
        title: "编辑下一条消息",
        description:
          "支持预测的助手可在回复结束后建议下一步。按 Tab 将建议填入草稿，确认或修改后再发送，按 Esc 可以忽略建议。",
      },
    ],
    architectureTitle: "本地工作台的系统架构",
    architectureSubtitle:
      "桌面应用启动专用的本地守护进程。会话历史保存在本机，所选助手可能将消息、文件和代码发送给服务商。",
    architectureHeaders: {
      layer: "模块",
      tech: "技术栈",
      responsibility: "主要职责",
    },
    architectureRows: [
      {
        layer: "本地守护进程与命令行",
        tech: "Go · solird / slr",
        responsibility: "solird 管理项目、会话、助手进程和审批。slr 可连接独立运行的守护进程。",
      },
      {
        layer: "客户端通信",
        tech: "Clef · Protobuf",
        responsibility: "通过本地 Unix 套接字传递请求、同步事件和终端数据。",
      },
      {
        layer: "会话与工作台",
        tech: "Stave · TypeScript · React",
        responsibility: "按会话和工作位置保留草稿、工具标签页和面板布局，支持分屏和完整视图。",
      },
      {
        layer: "桌面宿主",
        tech: "Tauri · Rust",
        responsibility: "加载共享界面，管理原生窗口、安全存储、项目目录选择和浏览器视图。",
      },
    ],
    quickStartTitle: "从源码构建 macOS 客户端",
    quickStartSubtitle:
      "在 Solir 源码根目录执行。需要 Go 1.26、Node.js 22+、pnpm 9、Rust、Xcode 和 macOS 26 或更高版本的 SDK。",
    quickStartCommands: [
      {
        label: "1. 安装依赖",
        code: "pnpm install --frozen-lockfile",
      },
      {
        label: "2. 构建桌面应用",
        code: "make build-macos",
      },
      {
        label: "3. 启动 Solir",
        code: "open dist/Solir.app",
      },
    ],
    boundaryTitle: "Solir 与 Harness 企业版",
    boundarySubtitle:
      "Solir 是开源的本地工作台。Harness 提供可自行部署的社区版和支持定制的企业版。下表以企业版为例。",
    boundaryHeaders: {
      dimension: "对比维度",
      oss: "Solir（Apache-2.0 开源）",
      enterprise: "SkyMythos Harness（企业版）",
    },
    boundaryRows: [
      {
        dimension: "适用对象",
        ossValue: "个人开发者与小型技术团队",
        enterpriseValue: "50–5,000+ 规模的企业产研与业务组织",
      },
      {
        dimension: "运行位置",
        ossValue: "本地项目目录或独立 Git 工作区",
        enterpriseValue: "企业集群内的隔离云沙箱（K8s / gVisor / E2B）",
      },
      {
        dimension: "密钥安全",
        ossValue: "本地环境变量与系统钥匙串",
        enterpriseValue: "出站 Vault Gateway 统一托管，沙箱内无明文密钥",
      },
      {
        dimension: "运行时长",
        ossValue: "随本机开机运行",
        enterpriseValue: "7×24 云端无人值守运行，支持休眠恢复",
      },
      {
        dimension: "身份与审计",
        ossValue: "本机访问令牌与已配对设备",
        enterpriseValue: "企业 OIDC/SSO、分级权限管控与全链路审计日志",
      },
      {
        dimension: "知识与统计",
        ossValue: "项目记忆与本地会话历史",
        enterpriseValue: "按权隔离的企业知识库（LightRAG）与用量看板",
      },
    ],
    upgradeNote: {
      title: "分享本地助手配置",
      description:
        "启动独立守护进程后，在源码根目录运行 ./bin/slr agent list。用列表中的 ID 替换 AGENT_ID，导出单个助手的 JSON 配置。分享前请检查指令中的敏感信息。",
      command: "./bin/slr agent export AGENT_ID",
    },
  },
  {
    slug: "ai-gateway",
    name: "AI-Gateway",
    edition: "opensource",
    editionBadge: "开源 · AGPL-3.0-only",
    licenseLabel: "AGPL-3.0-only",
    shortTagline: "开源 Rust 大模型推理网关，自带 Lyra 编排与结算控制台",
    heroTitle: "统一模型接入，\n管理路由与用量",
    heroDescription:
      "通过开源网关接入多家模型，用 Lyra 编排请求，在控制台管理预算与用量。",
    portfolioSummary:
      "开源 Rust 模型网关、Lyra 编排引擎与 Go 管理后台，统一代理多协议模型并实时核算额度与账单。",
    highlights: [
      "一套网关兼容 OpenAI、Anthropic、Gemini 与 Decision",
      "Lyra 多模型自动选路与结果合成，单一接口调用",
      "内置成员 Key、预算限额、余额门控与同步结算",
    ],
    route: "/ai-gateway",
    docsRoute: "/docs/lyra",
    githubUrl: lyraRepositoryUrl,
    maasUrl: "https://apigo.ai",
    primaryCta: {
      label: "查看 GitHub 仓库",
      href: lyraRepositoryUrl,
      external: true,
    },
    secondaryCta: {
      label: "部署与使用文档",
      href: "/docs/lyra",
    },
    tertiaryCta: {
      label: "阅读产品白皮书",
      href: "/ai-gateway/whitepaper",
    },
    featuresTitle: "为生产级模型路由与准确计费而设计",
    featuresSubtitle:
      "PostgreSQL 由 Go 控制面统一管理，Rust 网关从 Redis 读取路由快照并同步回报用量。",
    features: [
      {
        title: "一个地址接入主流大模型协议",
        description:
          "原生处理 OpenAI Chat Completions、Responses、Anthropic Messages、Gemini 兼容接口与 Decision 协议，并在不同协议间自动完成流式文本转换。",
      },
      {
        title: "Lyra 多模型编排与自动选路",
        description:
          "在控制台即可组合多个候选模型做结果合成，或配置 Auto 自动路由；每次底层调用正常扣费核算，不会重复计费。",
      },
      {
        title: "同步幂等的用量结算",
        description:
          "设置成员和 API Key 的美元消费上限。网关同步上报用量，用量证据不完整时费用可能待核。",
      },
      {
        title: "预置供应商模板与余额控制",
        description:
          "内置 OpenAI、Anthropic、Gemini、DeepSeek、Kimi、GLM、StepFun、SiliconFlow、OpenRouter 与自定义地址模板；仅余额充足的供给参与选路。",
      },
      {
        title: "单程序内嵌管理控制台",
        description:
          "开箱即用提供成员管理、上游模型目录拉取、采购报价绑定、日月账单查看和在线 Chat 调试页面。",
      },
      {
        title: "托管联网检索与可观测性",
        description:
          "支持按 Key 权限开启三协议托管 Web Search，内置 OpenTelemetry 链路追踪，并在独立端口暴露 Prometheus 监控指标。",
      },
    ],
    architectureTitle: "仓库组件划分",
    architectureSubtitle:
      "Rust 推理转发面、Lyra 编排服务与 Go 控制面各司其职。",
    architectureHeaders: {
      layer: "目录 / 组件",
      tech: "技术栈",
      responsibility: "核心职责",
    },
    architectureRows: [
      {
        layer: "gateway/ (tclaw-gateway)",
        tech: "Rust 1.94",
        responsibility:
          "高并发请求转发、读取 Redis 身份与路由快照、跨协议流式转换、预算拦截与同步用量回报。",
      },
      {
        layer: "crates/lyra-engine/",
        tech: "Rust Workspace",
        responsibility:
          "负责多模型合成与自动路由。默认与网关共用进程，split 布局下独立运行。",
      },
      {
        layer: "control-plane/",
        tech: "Go 1.26",
        responsibility:
          "托管 PostgreSQL 数据库、成员与个人 Key、供应商采购资金、usage_records 结算与 Redis 快照刷新。",
      },
      {
        layer: "control-plane/console/",
        tech: "React + Vite",
        responsibility:
          "内嵌进 Go 服务端的管理控制台，覆盖管理员初始化、模型导入、Lyra 编排配置、账单审计与在线测试。",
      },
      {
        layer: "deploy/ & tools/",
        tech: "Docker Compose / K8s",
        responsibility:
          "Compose 发布包、Kubernetes 部署指南与用于协议和结算回归测试的 mock-llm-provider。",
      },
    ],
    quickStartTitle: "使用 Docker Compose 快速启动",
    quickStartSubtitle:
      "默认监听本地回环地址：管理控制台 127.0.0.1:18888，推理网关 127.0.0.1:8080。",
    quickStartCommands: [
      {
        label: "1. 新装前先校验 Compose 发布包",
        code: "tar -xzf lyra-compose.tar.gz\ncd lyra-compose\ndocker compose up -d\ndocker compose ps",
      },
      {
        label: "2. 调用 Chat Completions 接口",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer YOUR_LYRA_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"your-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
      {
        label: "3. 调用配置好的 Lyra 组合或自动路由模型",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer YOUR_LYRA_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"lyra/my-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
    ],
  },
  {
    slug: "harness",
    name: "SkyMythos Harness",
    edition: "community-and-enterprise",
    editionBadge: "社区版与企业版",
    licenseLabel: "社区版源码可用 · 企业版私有化部署与定制",
    shortTagline: "可自行部署的智能体协作与研发平台",
    heroTitle: "AI 员工与团队，\n在同一平台协作",
    heroDescription:
      "在自有环境中运行智能体，让团队审查每一次交付。Skyloom 社区版可自行部署，企业版支持私有化部署与业务定制。",
    portfolioSummary:
      "Skyloom 社区版支持自行部署，企业版提供私有化部署、凭据治理和业务定制。",
    highlights: [
      "SkyBot 工作空间、岗位数字员工与分阶段研发流程",
      "7×24 Autopilot 托管智能体，接入办公 IM 与 OpenAPI",
      "K8s/E2B 隔离沙箱运行，企业版提供 Vault 凭据代理",
    ],
    route: "/harness",
    docsRoute: "/docs",
    primaryCta: {
      label: "预约演示 / 申请 POC",
      href: "/poc",
    },
    secondaryCta: {
      label: "对比社区版与企业版",
      href: "/harness#editions",
    },
    tertiaryCta: {
      label: "阅读产品文档",
      href: "/docs",
    },
    featuresTitle: "企业版的协作与治理能力",
    featuresSubtitle:
      "在 SkyBot 中协作，通过分阶段研发流程交付代码，或在自己的集群内持续运行智能体。",
    features: [
      {
        title: "SkyBot 工作空间",
        description:
          "把工作目标、对话过程、授权工具和交付产物放在同一个项目空间里持续推进。",
      },
      {
        title: "数字员工（AI Employee）",
        description:
          "参考团队成员在 Solir 中验证过的指令，配置不同岗位的职责、技能和常用资料。",
      },
      {
        title: "研发任务与流程",
        description:
          "锁定任务规格、模型与知识版本，按明确阶段在隔离环境中完成分析、编码、评审与测试验证。",
      },
      {
        title: "Autopilot 托管智能体",
        description:
          "7×24 运行有状态多轮智能体和定时事件流，支持飞书、Lark、Slack、企业微信、钉钉及标准 OpenAPI。",
      },
      {
        title: "企业知识库",
        description:
          "按团队权限管理知识版本，检索结果附带原文段落来源，避免模型凭空发挥。",
      },
      {
        title: "云电脑与安全沙箱",
        description:
          "为开发者提供持久化云电脑，同时让自动化任务在无状态隔离沙箱中运行，凭据由 Vault 统一代理注入。",
      },
    ],
    architectureTitle: "企业版控制面与沙箱执行架构",
    architectureSubtitle:
      "身份、任务规格与凭据边界集中在控制面，具体执行全部隔离在独立沙箱内。",
    architectureHeaders: {
      layer: "子系统",
      tech: "核心实现",
      responsibility: "主要职责",
    },
    architectureRows: [
      {
        layer: "控制面与 Web 控制台",
        tech: "Go + Protobuf / Connect + React",
        responsibility:
          "企业 OIDC/SSO 登录、多空间权限管控、冻结任务规格、能力市场与工作台界面。",
      },
      {
        layer: "沙箱调度与流程运行时",
        tech: "Kubernetes Agent Sandbox + gVisor / E2B",
        responsibility:
          "按任务拉起独立隔离沙箱，执行多阶段 Agent 会话、产物校验、单测门禁与断点恢复。",
      },
      {
        layer: "模型与出站凭据边界",
        tech: "AI-Gateway + Vault Gateway",
        responsibility:
          "统一对接企业内部或开源 AI-Gateway 模型服务，并在出站网关按域名白名单代理注入鉴权密钥。",
      },
      {
        layer: "知识库与工作记忆",
        tech: "原生 Go Agent Memory + LightRAG",
        responsibility:
          "任务创建时冻结个人工作偏好，并以只读引用方式召回经过审阅的企业与项目知识。",
      },
      {
        layer: "Autopilot 与企业 IM 接入",
        tech: "RunJournal v2 + 签名连接器",
        responsibility:
          "运行 7×24 托管智能体，支持按调用方隔离上下文、人工审批挂起以及定时和事件触发。",
      },
    ],
    quickStartTitle: "在自有环境中评估验证",
    quickStartSubtitle:
      "支持本地 OrbStack 快速体验或通过 Helm 部署到企业 Kubernetes 集群。",
    quickStartCommands: [
      {
        label: "本地运行完整任务运行时验证",
        code: "make run-local\n# 打开 http://127.0.0.1:8080 -> Settings -> LLM Gateways（配置 AI-Gateway 地址）",
      },
      {
        label: "通过 Helm 部署到私有 Kubernetes 集群",
        code: "deploy/helm/deploy-local.sh \"$HOME/.config/fusion/helm-private.yaml\" \\\n  -f \"$HOME/.config/fusion/site.yaml\" \\\n  -f \"$HOME/.config/fusion/images.yaml\"",
      },
    ],
  },
];

export function getFlagshipProducts(locale: Locale = "en"): FlagshipProduct[] {
  return locale === "zh" ? zhProducts : enProducts;
}

export function getFlagshipProduct(slug: FlagshipSlug, locale: Locale = "en"): FlagshipProduct {
  const list = getFlagshipProducts(locale);
  return list.find((item) => item.slug === slug) ?? list[0];
}
