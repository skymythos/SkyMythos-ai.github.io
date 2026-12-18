import type { Locale } from "@/lib/i18n";

export type FlagshipSlug = "solir" | "ai-gateway" | "harness";

export type ProductEditionKind = "opensource" | "enterprise";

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
    shortTagline: "Open-source multi-Agent CLI workbench across desktop, mobile, and Web",
    heroTitle: "Your Agent CLIs,\none workspace",
    heroDescription:
      "Use Claude Code, Codex, Gemini CLI, and Grok together with isolated run configurations and encrypted device sync.",
    portfolioSummary:
      "Open-source multi-Agent CLI workbench uniting Claude Code, Codex, Gemini CLI, and Grok across desktop, mobile, and Web.",
    highlights: [
      "Run Claude Code, Codex, Gemini CLI, and Grok side by side",
      "Per-run config isolation leaves personal CLI settings untouched",
      "Native apps for macOS, Windows, Linux, iOS, Android, and Web",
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
    featuresTitle: "Built for local speed, privacy, and native feel",
    featuresSubtitle:
      "A Go control plane, Rust native storage and P2P crates, and a shared React workspace wrapped in thin native shells.",
    features: [
      {
        title: "Multiple Agent CLIs, One Workspace",
        description:
          "Launch Claude Code, Codex, Gemini CLI, and Grok from the same interface. Ephemeral run directories isolate each execution so your personal ~/.claude, ~/.codex, ~/.gemini, and ~/.grok configs stay clean.",
      },
      {
        title: "Fast Append-Only Session History",
        description:
          "Sessions persist as sharded JSONL logs with a rebuildable bbolt search index, 7-day Zstd archival, and automatic offloading for large file attachments.",
      },
      {
        title: "Native Shells on Five Platforms",
        description:
          "One shared TypeScript client core drives macOS (SwiftUI Liquid Glass), Windows and Linux (Tauri 2), iOS, Android, and Web without duplicating product logic.",
      },
      {
        title: "Encrypted Direct P2P Sync",
        description:
          "Pair your laptop and phone over LAN or Iroh P2P with hybrid post-quantum encryption and no cloud account required. App updates verify dual signatures before install.",
      },
      {
        title: "Server-Signed Approval Prompts & IM Hooks",
        description:
          "Sensitive tool actions pause cleanly for explicit confirmation on a high-contrast native approval sheet, alongside signed webhook support for Feishu, DingTalk, WeCom, and Slack.",
      },
      {
        title: "Export Skills to Your Team",
        description:
          "Track tasks alongside your repo in .solir/tasks.json, and export proven employees and skills into a portable JSON bundle ready for SkyMythos Harness.",
      },
    ],
    architectureTitle: "System Architecture",
    architectureSubtitle:
      "One Go daemon and Rust native core shared across five native client shells and Web.",
    architectureHeaders: {
      layer: "Layer",
      tech: "Technology",
      responsibility: "Role",
    },
    architectureRows: [
      {
        layer: "Control Plane (solird / slr)",
        tech: "Go 1.26+ (zero SQLite / CGO)",
        responsibility:
          "Sharded JSONL event logs, bbolt search index, Zstd cold archive, PQC device pairing, async approval resume, signed IM webhooks, and ephemeral per-run config isolation.",
      },
      {
        layer: "Shared Native Core (crates/)",
        tech: "Rust Workspace (5 crates)",
        responsibility:
          "redb storage, iroh 1.x P2P networking, X25519 + ML-KEM-1024 E2EE, Ed25519 + ML-DSA-87 TUF updates, 4 MiB PTY handover buffer, and filesystem watching.",
      },
      {
        layer: "Client Kernel (packages/)",
        tech: "TypeScript @solir/stave + React 19",
        responsibility:
          "Framework-agnostic intent dispatcher, per-instance store, generated REST SDK, binary stream decoder, and native component registry.",
      },
      {
        layer: "macOS App (apps/macos)",
        tech: "Swift 6.2 + SwiftUI",
        responsibility:
          "Liquid Glass floating sidebar and header, native approval sheet, and full-bleed WKWebView canvas with dynamic safe-area insets.",
      },
      {
        layer: "Windows / Linux (apps/desktop)",
        tech: "Tauri 2 + tauri-specta",
        responsibility:
          "Vibrancy/Mica window styling, system tray, global shortcut, OS Keychain storage, binary IPC, and managed solird sidecar.",
      },
      {
        layer: "Mobile Apps (apps/ios, apps/android)",
        tech: "SwiftUI / Jetpack Compose",
        responsibility:
          "Thin native shells hosting the shared workspace with FaceID / BiometricPrompt approval gates and UniFFI bindings.",
      },
    ],
    quickStartTitle: "Build Solir from source",
    quickStartSubtitle:
      "Requires Go 1.26+, Node.js 22+ with pnpm 9+, and Rust 1.92+ (plus Xcode for macOS).",
    quickStartCommands: [
      {
        label: "1. Install dependencies & verify workspace checks",
        code: "pnpm install\npnpm check:stave",
      },
      {
        label: "2. Build Go binaries (solird, slr, skybot)",
        code: "make build",
      },
      {
        label: "3. Launch macOS, Tauri desktop, or local Web",
        code: "# macOS native app\nmake run-macos-native\n\n# Windows / Linux / macOS Tauri desktop\nmake run-tauri\n\n# Local Web workbench\n./bin/solird --addr 127.0.0.1:18790",
      },
    ],
    boundaryTitle: "Solir vs. SkyMythos Harness",
    boundarySubtitle:
      "Use Solir locally under Apache-2.0, or move to SkyMythos Harness when your organization needs shared cloud sandboxes, SSO, and audit logs.",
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
        ossValue: "Local workstation process (~/.solir)",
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
        ossValue: "Git repo tasks & local session history",
        enterpriseValue: "Permissioned team knowledge base & usage dashboards",
      },
    ],
    upgradeNote: {
      title: "Portable Export to SkyMythos Harness",
      description:
        "Export employees and confirmed skills refined locally in Solir into a credential-free JSON bundle (skybot.bundle/v1) and import them straight into SkyMythos Harness.",
      command: "skybot employee export <employee-id>",
    },
  },
  {
    slug: "ai-gateway",
    name: "AI-Gateway",
    edition: "opensource",
    editionBadge: "Open Source · AGPL-3.0",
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
    githubUrl: "https://github.com/apigo-labs/ai-gateway",
    maasUrl: "https://apigo.ai",
    primaryCta: {
      label: "View on GitHub",
      href: "https://github.com/apigo-labs/ai-gateway",
      external: true,
    },
    secondaryCta: {
      label: "Deployment & Quick Start",
      href: "/docs/lyra",
    },
    tertiaryCta: {
      label: "Read 16-Page Whitepaper",
      href: "/ai-gateway/whitepaper",
    },
    featuresTitle: "Designed for reliable routing and accurate billing",
    featuresSubtitle:
      "The Rust gateway reads routing snapshots from Redis and waits for control-plane usage acknowledgement before marking a request complete.",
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
          "Every member receives a personal API key with configurable USD spending limits. Completed requests confirm usage settlement with bounded retries before returning success.",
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
          "Dedicated Lyra orchestration service running Composition and Auto routing strategies with durable report outbox replay.",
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
          "Five-service Compose stack, Kubernetes deployment docs, and mock-llm-provider for local protocol and settlement testing.",
      },
    ],
    quickStartTitle: "Run Locally with Docker Compose",
    quickStartSubtitle:
      "Binds to loopback by default: Console at 127.0.0.1:18888, Inference Gateway at 127.0.0.1:8080.",
    quickStartCommands: [
      {
        label: "1. Initialize config, build images & run smoke checks",
        code: "make up\nmake smoke",
      },
      {
        label: "2. Send a standard OpenAI or Anthropic request",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"your-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
      {
        label: "3. Call a configured Lyra Composition or Auto model",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"lyra/my-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
    ],
  },
  {
    slug: "harness",
    name: "SkyMythos Harness",
    edition: "enterprise",
    editionBadge: "Enterprise · BYOC / SaaS",
    licenseLabel: "BYOC Software License & Managed SaaS (InComing)",
    shortTagline: "Self-hosted enterprise platform for governed Agent delivery",
    heroTitle: "AI employees\nfor your team",
    heroDescription:
      "Run AI employees in your own cloud with project workspaces, shared knowledge, isolated execution, and reviewable results.",
    portfolioSummary:
      "Commercial enterprise Agent platform for private deployment: SkyBot workspaces, AI Employees, Flows, Autopilot, LightRAG & Vault.",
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
      label: "Pricing (BYOC & SaaS)",
      href: "/pricing",
    },
    tertiaryCta: {
      label: "Read Harness Docs",
      href: "/docs",
    },
    featuresTitle: "Six core modules across collaboration and governance",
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
          "Package role responsibilities, skills, and knowledge for reuse—and import employee bundles exported from Solir.",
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
    architectureTitle: "Control Plane & Sandbox Runtime",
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
    shortTagline: "开源多 Agent CLI 的 ADE，支持桌面、移动与 Web",
    heroTitle: "多个 Agent CLI，\n一个本地工作台",
    heroDescription:
      "在同一工作台使用 Claude Code、Codex、Gemini CLI 和 Grok，运行配置相互隔离，设备间加密同步。",
    portfolioSummary:
      "开源多 Agent CLI 工作台，统一使用 Claude Code、Codex、Gemini CLI 与 Grok，覆盖桌面、移动端与 Web。",
    highlights: [
      "同时使用 Claude Code、Codex、Gemini CLI 与 Grok",
      "每次运行独立隔离配置，不改动本机原有 CLI 环境",
      "原生支持 macOS、Windows、Linux、iOS、Android 与 Web",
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
    featuresTitle: "本地响应快、环境干净、多端原生体验一致",
    featuresSubtitle:
      "底层由 Go 守护进程与 Rust 存储/网络模块驱动，前端通过同一套内核适配五大系统。",
    features: [
      {
        title: "多款 Agent CLI 统一工作台",
        description:
          "在一个界面里直接调用 Claude Code、Codex、Gemini CLI 与 Grok。每次运行的临时目录严格隔离在 ~/.solir/runs/<runId>/ephemeral/，不会污染你原有的 ~/.claude、~/.codex、~/.gemini 或 ~/.grok。",
      },
      {
        title: "轻量持久化会话与全文检索",
        description:
          "会话采用分片 JSONL 追加写入，搭配可重建的 bbolt 索引和 7 天冷数据 Zstd 压缩，大文件附件自动按内容寻址卸载。",
      },
      {
        title: "一套内核覆盖五端原生体验",
        description:
          "共享 TypeScript 内核与 React 19 画布，原生适配 macOS（SwiftUI Liquid Glass）、Windows/Linux（Tauri 2）、iOS、Android 与 Web，不重复造界面逻辑。",
      },
      {
        title: "加密直连协同与双签名更新",
        description:
          "支持局域网 mDNS 与 Iroh P2P 点对点直连，采用后量子混合端到端加密，无需注册云端账号；应用更新严格校验双签名。",
      },
      {
        title: "关键操作人工确认与办公 IM 接入",
        description:
          "涉及高风险命令时自动挂起并在高对比原生审批面板中请求确认，同时支持飞书、钉钉、企业微信与 Slack 签名回调。",
      },
      {
        title: "任务板跟随仓库，技能可导出给团队",
        description:
          "任务记录在仓库 .solir/tasks.json 中协作推进；个人打磨好的数字员工和技能可一键导出为脱敏配置包，直接导入团队版 SkyMythos Harness。",
      },
    ],
    architectureTitle: "系统架构",
    architectureSubtitle:
      "Go 守护进程（无 SQLite / 无 CGO）搭配 Rust 原生模块与跨端客户端内核。",
    architectureHeaders: {
      layer: "模块",
      tech: "技术栈",
      responsibility: "主要职责",
    },
    architectureRows: [
      {
        layer: "控制面（solird / slr）",
        tech: "Go 1.26+（零 SQLite / 零 CGO）",
        responsibility:
          "分片 JSONL 会话日志、bbolt 检索索引、Zstd 归档、设备配对、异步审批恢复、IM 签名回调与每次运行的独立环境隔离。",
      },
      {
        layer: "原生核心（crates/）",
        tech: "Rust Workspace（5 个 Crate）",
        responsibility:
          "redb 本地存储、iroh 1.x 点对点传输、X25519 + ML-KEM-1024 加密、Ed25519 + ML-DSA-87 更新校验、4 MiB 终端缓冲与文件监听。",
      },
      {
        layer: "客户端内核（packages/）",
        tech: "TypeScript @solir/stave + React 19",
        responsibility:
          "跨框架 Intent 分发、多实例状态隔离、OpenAPI REST SDK、二进制事件解码与原生组件桥接。",
      },
      {
        layer: "macOS 应用（apps/macos）",
        tech: "Swift 6.2 + SwiftUI",
        responsibility:
          "原生 Liquid Glass 悬浮侧栏与顶部胶囊栏、Layer 2 原生审批弹窗以及全屏自适应 WKWebView 画布。",
      },
      {
        layer: "Windows / Linux（apps/desktop）",
        tech: "Tauri 2 + tauri-specta",
        responsibility:
          "系统毛玻璃效果、托盘菜单、CmdOrCtrl+Shift+S 全局快捷键、系统钥匙串凭据托管与二进制 IPC。",
      },
      {
        layer: "移动端（apps/ios / apps/android）",
        tech: "SwiftUI / Jetpack Compose",
        responsibility:
          "轻量原生壳承载共享工作台，集成 FaceID / 指纹生物识别审批与系统安全存储。",
      },
    ],
    quickStartTitle: "从源码构建 Solir",
    quickStartSubtitle:
      "需要 Go 1.26+、Node.js 22+（含 pnpm 9+）和 Rust 1.92+（编译 macOS 原生应用需 Xcode）。",
    quickStartCommands: [
      {
        label: "1. 安装依赖并运行校验",
        code: "pnpm install\npnpm check:stave",
      },
      {
        label: "2. 编译 Go 控制面程序（solird, slr, skybot）",
        code: "make build",
      },
      {
        label: "3. 启动桌面端或本地 Web 工作台",
        code: "# 启动 macOS 原生应用\nmake run-macos-native\n\n# 启动 Tauri 2 跨平台桌面端\nmake run-tauri\n\n# 或直接运行本地 Web 版\n./bin/solird --addr 127.0.0.1:18790",
      },
    ],
    boundaryTitle: "Solir 与 SkyMythos Harness 的边界",
    boundarySubtitle:
      "个人与小团队可免费使用开源 Solir；当企业需要共享云端沙箱、统一登录与审计日志时，可平滑升级至 SkyMythos Harness。",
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
        ossValue: "本地开发机进程（~/.solir）",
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
        ossValue: "Git 仓库任务板与本地记录",
        enterpriseValue: "按权隔离的企业知识库（LightRAG）与用量看板",
      },
    ],
    upgradeNote: {
      title: "本地技能一键导出到 SkyMythos Harness",
      description:
        "在 Solir 中配置并验证好用的数字员工和技能，可用一条命令导出为不含个人密钥的 JSON 配置包，直接导入企业版使用。",
      command: "skybot employee export <employee-id>",
    },
  },
  {
    slug: "ai-gateway",
    name: "AI-Gateway",
    edition: "opensource",
    editionBadge: "开源 · AGPL-3.0",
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
    githubUrl: "https://github.com/apigo-labs/ai-gateway",
    maasUrl: "https://apigo.ai",
    primaryCta: {
      label: "查看 GitHub 仓库",
      href: "https://github.com/apigo-labs/ai-gateway",
      external: true,
    },
    secondaryCta: {
      label: "部署与使用文档",
      href: "/docs/lyra",
    },
    tertiaryCta: {
      label: "阅读 16 页产品白皮书",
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
          "每个成员拥有独立个人 Key 和美元预算上限；网关等待控制面结算确认（含有限次重试）后才返回请求成功，避免账目遗漏。",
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
          "独立运行的 Lyra 编排引擎，负责多模型合成与自动路由策略，并通过持久化 Outbox 保障执行记录不丢失。",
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
          "五服务一键 Compose 部署栈、Kubernetes 部署指南与用于协议和结算回归测试的 mock-llm-provider。",
      },
    ],
    quickStartTitle: "使用 Docker Compose 快速启动",
    quickStartSubtitle:
      "默认监听本地回环地址：管理控制台 127.0.0.1:18888，推理网关 127.0.0.1:8080。",
    quickStartCommands: [
      {
        label: "1. 生成配置、构建镜像并验证服务健康",
        code: "make up\nmake smoke",
      },
      {
        label: "2. 调用 OpenAI 或 Anthropic 兼容接口",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"your-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
      {
        label: "3. 调用配置好的 Lyra 组合或自动路由模型",
        code: "curl http://127.0.0.1:8080/v1/chat/completions \\\n  -H \"Authorization: Bearer sk-apg-...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"lyra/my-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
      },
    ],
  },
  {
    slug: "harness",
    name: "SkyMythos Harness",
    edition: "enterprise",
    editionBadge: "企业版 · BYOC / SaaS",
    licenseLabel: "BYOC 私有云软件授权 · SaaS 全托管（InComing）",
    shortTagline: "企业私有化部署的 Agent 协作与工程平台",
    heroTitle: "AI 员工与团队，\n在同一平台协作",
    heroDescription:
      "在企业自己的云环境中运行数字员工，连接项目与知识，在隔离环境中协作并交付可审查的成果。",
    portfolioSummary:
      "面向企业私有化部署的商业 Agent 平台：提供 SkyBot、数字员工、研发流程、Autopilot、企业知识库与隔离沙箱。",
    highlights: [
      "SkyBot 工作空间、岗位数字员工与分阶段研发流程",
      "7×24 Autopilot 托管智能体，接入办公 IM 与 OpenAPI",
      "K8s/E2B 隔离沙箱运行，密钥不出出站 Vault Gateway",
    ],
    route: "/harness",
    docsRoute: "/docs",
    primaryCta: {
      label: "预约演示 / 申请 POC",
      href: "/poc",
    },
    secondaryCta: {
      label: "查看 BYOC 与 SaaS 定价",
      href: "/pricing",
    },
    tertiaryCta: {
      label: "阅读产品文档",
      href: "/docs",
    },
    featuresTitle: "六大核心能力模块",
    featuresSubtitle:
      "从即时的 SkyBot 对话协同，逐步扩展到严格门禁的研发流程与 7×24 托管服务。",
    features: [
      {
        title: "SkyBot 工作空间",
        description:
          "把工作目标、对话过程、授权工具和交付产物放在同一个项目空间里持续推进。",
      },
      {
        title: "数字员工（AI Employee）",
        description:
          "沉淀不同岗位的职责、技能与常用资料，并支持直接导入团队成员从 Solir 导出的配置包。",
      },
      {
        title: "研发任务与流程",
        description:
          "锁定任务规格、模型与知识版本，按明确阶段在隔离环境中完成分析、编码、评审与测试验证。",
      },
      {
        title: "Autopilot 托管服务",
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
    architectureTitle: "控制面与沙箱执行架构",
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
