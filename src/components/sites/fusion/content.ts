import type { Locale } from "@/lib/i18n";

export type CapabilityDocLink = {
  href: string;
  label: string;
};

export type Capability = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  description: string;
  points: { title: string; text: string }[];
  docLinks?: CapabilityDocLink[];
};

export const capabilities: Capability[] = [
  {
    slug: "skybot",
    name: "SkyBot",
    title: "项目资料与对话，\n随任务一起交接",
    summary: "在项目里组织目标、对话、工具与工作成果。",
    description:
      "从一个明确的目标开始，在项目工作空间中补充上下文、组织对话和任务。工作过程与交付物留在同一个地方，团队可以接着推进。",
    points: [
      {
        title: "从目标开始",
        text: "提供背景、期望结果和判断完成的标准，让每一步工作有共同的方向。",
      },
      {
        title: "连接工作上下文",
        text: "按当前授权使用项目资料、知识和工具，保留相关过程与结果。",
      },
      {
        title: "让结果可检查",
        text: "查看工具记录、工作产物与需要人确认的事项，分别判断执行与业务验收。",
      },
    ],
    docLinks: [
      { href: "/docs/projects", label: "对话与项目（SkyBot）" },
      { href: "/docs/getting-started", label: "开启你的第一个任务" },
    ],
  },
  {
    slug: "employees",
    name: "AI Employee",
    title: "把工作经验变成\n数字员工的技能",
    summary: "为数字员工组织职责、技能、知识与工具。",
    description:
      "数字员工承载可复用的工作配置。将一次工作的经验整理成待确认的改进方案，再由人决定是否纳入员工的技能与工作方法。",
    points: [
      {
        title: "明确员工职责",
        text: "按工作目标配置数字员工的职责与能力，而不是为每次工作重新组织全部上下文。",
      },
      {
        title: "整理工作经验",
        text: "从具体工作中发现有效方法，保留经验的来源和适用范围。",
      },
      {
        title: "由人确认改进",
        text: "经验分析形成待确认方案。方案形成、能力更新与后续实际采用是不同步骤。",
      },
    ],
    docLinks: [
      { href: "/docs/employees", label: "数字员工文档" },
      { href: "/docs/practice-self-evolution", label: "案例：沉淀数字员工与技能" },
    ],
  },
  {
    slug: "flows",
    name: "研发任务与流程",
    title: "从需求到交付，\n跟踪每次代码变更",
    summary: "用 Tasks 和 Flows 组织分析、实现、评审与验证。",
    description:
      "把需求与代码仓库组织成研发任务，通过可复用的阶段和流程推进工作。在隔离环境中执行，以变更、产物和检查结果交接。",
    points: [
      {
        title: "复用研发流程",
        text: "将分析、实现、评审和交付组织成明确阶段，为任务选择适用的流程。",
      },
      {
        title: "保留交付证据",
        text: "查看阶段状态、代码变更、工作产物与检查结果，避免只依赖一句完成声明。",
      },
      {
        title: "在边界内恢复",
        text: "在明确的运行和阶段边界内继续工作；检查通过不等于已合并或已发布。",
      },
    ],
    docLinks: [
      { href: "/docs/tasks", label: "研发任务文档" },
      { href: "/docs/flows-worknodes", label: "流程与工作节点" },
      { href: "/docs/practice-git-delivery", label: "案例：Git 仓库需求交付" },
    ],
  },
  {
    slug: "automations",
    name: "Autopilot",
    title: "按计划运行任务，\n按事件触发流程",
    summary: "在 Autopilot 统一运行 Managed Agents（多轮有状态 Sessions）与定时/事件 Flows。",
    description:
      "用 Autopilot 在自己的环境中运行智能体。会话可以从上次进度继续，遇到需要审批的操作就停下来等你确认。你可以随时查看执行记录和用量。",
    points: [
      {
        title: "Managed Agents 与多渠道接入",
        text: "通过独立定义或绑定已有数字员工快速创建托管服务，发布不可变版本（follow_latest 或 pinned 固定版本），对接飞书、Lark、Slack、企业微信、钉钉及原生 / OpenAI / Anthropic 兼容 OpenAPI。",
      },
      {
        title: "有状态 Sessions 与 MCP 门禁",
        text: "每个调用方（callerId）分配独立 DomainSession，默认隔离个人历史（keepPerUserHistory），支持 idle_warm/idle_cold 休眠续接，以及 Workspace/OBO 凭据与 Allow/Ask/Deny 工具审批门禁。",
      },
      {
        title: "事件自动化与内联试运行工作台",
        text: "在编辑器内先完成单步试跑、上游输出 Mock 注入与 AI 调优提示词，再启用 Cron、Webhook 与连接器事件，配合 RunJournal v2 安全挂起恢复。",
      },
      {
        title: "统一用量观测与镜像锁定",
        text: "在 Autopilot 用量工作台统览总 Tokens、估算模型成本与高消耗会话 Trace，并由显式绑定 runtimeImageId 的共享环境与工作空间 OpenAPI Keys 统一约束。",
      },
    ],
    docLinks: [
      { href: "/docs/autopilot", label: "Managed Agents 托管智能体" },
      { href: "/docs/managed-sessions", label: "Sessions 会话与用量" },
      { href: "/docs/practice-managed-agents-im", label: "最佳实践：企业 IM 值守助手" },
      { href: "/docs/practice-managed-agents-openapi", label: "最佳实践：OpenAPI 与兼容协议集成" },
    ],
  },
  {
    slug: "knowledge",
    name: "企业知识",
    title: "每一处引用，\n都能找到原文",
    summary: "将分散资料组织成有来源、可维护的企业知识。",
    description:
      "把项目事实、决策与工作资料组织成知识。在检索结果中查看匹配内容与原文，按访问范围共享，持续维护长期有效的内容。",
    points: [
      {
        title: "按问题检索",
        text: "围绕当前工作查找相关资料，通过匹配内容判断是否适用。",
      },
      {
        title: "回到来源原文",
        text: "将检索结果与同一知识库、文档和版本的内容关联起来，避免失去上下文。",
      },
      {
        title: "持续维护知识",
        text: "区分工作记录与已确认知识，按来源、权限和维护责任积累团队能力。",
      },
    ],
    docLinks: [
      { href: "/docs/knowledge", label: "企业知识库文档" },
      { href: "/docs/knowledge-sync", label: "外部文档同步" },
      { href: "/docs/practice-lark-knowledge", label: "案例：接入飞书 / Lark 维护知识库" },
    ],
  },
  {
    slug: "environments",
    name: "云电脑、沙箱与治理",
    title: "隔离任务环境，\n管好访问凭据",
    summary: "统一管理云电脑、本机连接器、无状态云沙箱与零明文 Vault 治理。",
    description:
      "在个人云电脑或隔离沙箱中运行任务。通过 Vault Gateway 管理凭据，按身份限定可访问的主机和应用，并保留操作记录。",
    points: [
      {
        title: "云电脑与本机连接协同",
        text: "个人云电脑支持 PVC 与共享云盘、闲置休眠与冷唤醒；本机连接器安全对接桌面 VS Code、浏览器与带红线保护的桌面动作。",
      },
      {
        title: "零明文 Vault 与统一 OpenAPI",
        text: "密钥托管在出站 Vault Gateway 后方不在沙箱落地明文，并通过工作空间级统一 OpenAPI Keys 管控 API 访问范围。",
      },
      {
        title: "核对真实边界",
        text: "私有部署不等于零外发。接入前逐项核对模型网关、代码托管与允许外联域名（allowedHosts）策略。",
      },
    ],
    docLinks: [
      { href: "/docs/dev-environments", label: "云电脑与本机连接器" },
      { href: "/docs/security-sandbox", label: "权限与安全沙箱" },
      { href: "/docs/openapi-keys", label: "OpenAPI 密钥" },
    ],
  },
];

export const questions = [
  {
    question: "SkyMythos 是聊天工具，还是工作平台？",
    answer:
      "对话是开始工作的入口之一。SkyMythos 将目标、数字员工、项目、研发任务、Autopilot（托管智能体、有状态 Sessions 与自动化 Flows）、知识和执行环境组织起来，关注工作如何推进、如何检查结果，以及哪些经验值得复用。",
  },
  {
    question: "数字员工的“训练”意味着什么？",
    answer:
      "这里强调从实际工作中整理经验，形成待确认的能力改进方案。知识、技能与工作方法的改进不等同于训练或修改底层模型参数。",
  },
  {
    question: "自动执行以后，还需要人做什么？",
    answer:
      "人负责定义目标、提供授权并验收结果。涉及高风险操作、对外发布、代码合并或生产部署时，按照实际配置保留必要的决策关口。",
  },
  {
    question: "私有部署是否意味着完全不向外发送数据？",
    answer:
      "需要逐项核对。私有部署与外部模型、代码仓库、工具连接的数据流是不同问题，接入时应明确每种连接的访问和数据范围。",
  },
  {
    question: "如何评估 SkyMythos 是否适合我们的企业？",
    answer:
      "提交 POC 申请，说明公司、关注场景和希望验证的目标。团队会围绕工作环境、连接授权与验收标准和你沟通。页面中的产品场景仅用于说明机制，不直接创建真实任务。",
  },
];

const englishCapabilities: Capability[] = [
  {
    slug: "skybot",
    name: "SkyBot",
    title: "Keep project files and conversations together",
    summary: "Bring goals, conversations, tools and deliverables together in a project.",
    description:
      "Start with a clear goal. Add context, conversations and tasks in a project workspace. Keep the process and its deliverables together so your team can carry the work forward.",
    points: [
      { title: "Start with the goal", text: "Define the context, expected result and completion criteria so every step shares a clear direction." },
      { title: "Connect the context", text: "Use project materials, knowledge and tools within their authorized scope, keeping the relevant process and results." },
      { title: "Inspect the result", text: "Review tool records, deliverables and decisions awaiting confirmation. Assess execution and business acceptance separately." },
    ],
    docLinks: [
      { href: "/docs/projects", label: "SkyBot Chats & Projects" },
      { href: "/docs/getting-started", label: "Start Your First Task" },
    ],
  },
  {
    slug: "employees",
    name: "AI Employee",
    title: "Turn team experience into reusable skills",
    summary: "Define responsibilities, skills, knowledge and tools for your AI employees.",
    description:
      "AI employees hold reusable work configurations. Organize experience from a task into a proposed improvement, then decide whether to incorporate it into an employee’s skills and working methods.",
    points: [
      { title: "Define responsibilities", text: "Configure an AI employee’s role and capabilities around the work, rather than assembling all the context again for every task." },
      { title: "Capture useful experience", text: "Identify effective methods in real work, preserving their sources and the conditions where they apply." },
      { title: "Review improvements", text: "Experience analysis produces a proposal for review. A proposal, a capability update and its subsequent use are separate steps." },
    ],
    docLinks: [
      { href: "/docs/employees", label: "AI Employees Docs" },
      { href: "/docs/practice-self-evolution", label: "Case: Turning Past Work into Employees & Skills" },
    ],
  },
  {
    slug: "flows",
    name: "Tasks & Flows",
    title: "Track changes from brief to delivery",
    summary: "Organize analysis, implementation, review and validation with Tasks and Flows.",
    description:
      "Bring requirements and repositories into an engineering task, then work through reusable stages and flows. Execute in an isolated environment and hand over changes, artifacts and check results.",
    points: [
      { title: "Reuse engineering workflows", text: "Organize analysis, implementation, review and delivery into explicit stages, choosing a suitable flow for each task." },
      { title: "Keep delivery evidence", text: "Inspect stage status, code changes, artifacts and check results instead of relying on a completion message alone." },
      { title: "Resume within clear boundaries", text: "Continue work within defined run and stage boundaries. Passing checks does not mean a change has been merged or deployed." },
    ],
    docLinks: [
      { href: "/docs/tasks", label: "Engineering Tasks" },
      { href: "/docs/flows-worknodes", label: "Flows & WorkNodes" },
      { href: "/docs/practice-git-delivery", label: "Case: Delivering Features Against a Git Repo" },
    ],
  },
  {
    slug: "automations",
    name: "Autopilot",
    title: "Run workflows on a schedule or an event",
    summary: "Run stateful Managed Agent Sessions and scheduled or event Flows from one Autopilot console.",
    description:
      "Run agents on your own infrastructure with Autopilot. Sessions resume where they left off and pause for required approvals. Review usage and execution traces in one place.",
    points: [
      { title: "Managed Agents & Multi-Channel Intake", text: "Author direct agents or bind existing AI Employees, publish immutable versions (follow_latest or pinned), and connect Feishu, Lark, Slack, WeCom, DingTalk, plus Native/OpenAI/Anthropic compat endpoints." },
      { title: "Stateful Sessions & MCP Tool Gates", text: "Give each callerId an isolated DomainSession with keepPerUserHistory, idle_warm/idle_cold snapshot resume, Workspace/OBO credentials, and per-tool Allow/Ask/Deny approval gates." },
      { title: "Automation Flows & Inline Trials", text: "Validate single steps with mocked upstream outputs and AI Tune inside the editor before enabling Cron schedules, webhooks, or connector events." },
      { title: "Unified Usage, Trace & Image Pinning", text: "Track total tokens, estimated spend, and per-session OpenTelemetry Trace waterfalls from one dashboard backed by pinned runtimeImageId environments and OpenAPI Keys." },
    ],
    docLinks: [
      { href: "/docs/autopilot", label: "Managed Agents" },
      { href: "/docs/managed-sessions", label: "Sessions & Usage" },
      { href: "/docs/practice-managed-agents-im", label: "Best Practice: 7×24 Enterprise IM Ops Agent" },
      { href: "/docs/practice-managed-agents-openapi", label: "Best Practice: OpenAPI & Compat Integration" },
    ],
  },
  {
    slug: "knowledge",
    name: "Knowledge",
    title: "Trace every citation to its source",
    summary: "Organize scattered materials into maintainable enterprise knowledge with sources.",
    description:
      "Bring project facts, decisions and working materials into knowledge. Inspect matching passages and source text, share within access boundaries and maintain content that stays useful over time.",
    points: [
      { title: "Search around the work", text: "Find relevant materials for the task at hand and use matching passages to assess their relevance." },
      { title: "Return to the source", text: "Connect search results to the same knowledge base, document and version so their context stays intact." },
      { title: "Maintain knowledge over time", text: "Distinguish working records from confirmed knowledge. Build team capability with clear sources, permissions and maintenance ownership." },
    ],
    docLinks: [
      { href: "/docs/knowledge", label: "Enterprise Knowledge" },
      { href: "/docs/knowledge-sync", label: "External Doc Sync" },
      { href: "/docs/practice-lark-knowledge", label: "Case: Syncing Feishu / Lark Docs into Knowledge" },
    ],
  },
  {
    slug: "environments",
    name: "Cloud Computer & Governance",
    title: "Isolate tasks and control access",
    summary: "Govern Cloud Computers, Local Connector, stateless cloud sandboxes, and zero-plaintext Vault egress.",
    description:
      "Operate persistent Cloud Computers, macOS/Windows Local Connectors, and OpenKruise stateless E2B sandboxes behind a Zero-Plaintext Vault Gateway. Bound every call with allowedHosts allowlists, unified OpenAPI Keys, and explicit human decisions.",
    points: [
      { title: "Cloud Computer & Local Connector", text: "Combine PVC/NFS-backed Cloud Computers with hibernation and cold-wake alongside consented local VS Code, browser, and guarded desktop actions." },
      { title: "Zero-plaintext Vault & OpenAPI", text: "Sandboxes hold zero raw credentials while the egress Vault Gateway injects proxied auth; govern API calls via workspace OpenAPI Keys." },
      { title: "Verify actual boundaries", text: "Private deployment does not mean zero external data transfer. Audit gateway endpoints, code hosts, and allowedHosts before rollout." },
    ],
    docLinks: [
      { href: "/docs/dev-environments", label: "Cloud Computer & Local Connector" },
      { href: "/docs/security-sandbox", label: "Permissions & Sandboxes" },
      { href: "/docs/openapi-keys", label: "OpenAPI Keys" },
    ],
  },
];

const englishQuestions: typeof questions = [
  {
    question: "Is SkyMythos a chat tool or a work platform?",
    answer: "Conversation is one way to start work. SkyMythos brings together goals, AI employees, projects, engineering tasks, Autopilot (Managed Agents, Sessions, and Flows), knowledge and execution environments, focusing on how work progresses, how results are checked and which experience is worth reusing.",
  },
  {
    question: "What does AI employee training mean?",
    answer: "It means organizing experience from real work into proposed capability improvements for review. Improving knowledge, skills and working methods does not mean training or changing the underlying model’s parameters.",
  },
  {
    question: "What do people do when work runs autonomously?",
    answer: "People define goals, authorize access and accept results. High-risk operations, external publishing, code merges and production deployments retain the decision points required by the actual configuration.",
  },
  {
    question: "Does private deployment mean no data leaves the environment?",
    answer: "Each connection needs review. Private deployment and data flows to external models, repositories and tools are separate questions. Define the access and data scope of every connection during setup.",
  },
  {
    question: "How can we assess whether SkyMythos fits our company?",
    answer: "Request a POC and describe your company, use case and validation goal. The team can discuss the environment, connection permissions and acceptance criteria with you. Product scenes on this website explain the workflow; they do not create real tasks.",
  },
];

export function getCapabilities(locale: Locale = "en"): Capability[] {
  return locale === "zh" ? capabilities : englishCapabilities;
}

export function getQuestions(locale: Locale = "en"): typeof questions {
  return locale === "zh" ? questions : englishQuestions;
}
