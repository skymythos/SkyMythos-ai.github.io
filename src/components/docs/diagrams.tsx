import {
  ArrowDown,
  BookOpen,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  MessageSquare,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import styles from "./diagrams.module.css";

type DiagramProps = {
  locale: Locale;
};

type StepItem = {
  code: string;
  title: string;
  desc: string;
  tags: string[];
  tone?: "accent" | "positive";
};

export function HarnessClosedLoopDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  const steps: StepItem[] = zh
    ? [
        {
          code: "01 / 意图与上下文",
          title: "目标与冻结输入",
          desc: "定义验收条件，绑定工作区资料、代码仓库、数字员工职责与当前授权。",
          tags: ["Goal", "Knowledge", "Credentials"],
        },
        {
          code: "02 / 受控执行",
          title: "隔离环境推进",
          desc: "在项目工作目录或隔离 Sandbox 中运行任务，按节点与工具权限边界执行。",
          tags: ["SkyBot", "Task Sandbox", "Tools"],
          tone: "accent",
        },
        {
          code: "03 / 交付证据",
          title: "产物与门禁检查",
          desc: "输出可检查的代码变更、文档产物、工具记录与确定性测试门禁结果。",
          tags: ["Artifact", "Diff", "Unit Gate"],
        },
        {
          code: "04 / 人工把关",
          title: "审阅与业务验收",
          desc: "由责任人核对来源原文与改动范围，显式决定接受、定向返工或合并上线。",
          tags: ["Human Review", "Approval"],
          tone: "positive",
        },
        {
          code: "05 / 组织复利",
          title: "沉淀至企业能力",
          desc: "经审阅的经验整理为数字员工方法，经核实的结论发布进团队知识库。",
          tags: ["AI Employee", "Knowledge Release"],
        },
      ]
    : [
        {
          code: "01 / Intent & Context",
          title: "Goal & Frozen Inputs",
          desc: "Define acceptance criteria and bind authorized materials, repositories, and employee roles.",
          tags: ["Goal", "Knowledge", "Credentials"],
        },
        {
          code: "02 / Controlled Run",
          title: "Isolated Execution",
          desc: "Advance work inside a project directory or isolated Sandbox under explicit tool policies.",
          tags: ["SkyBot", "Task Sandbox", "Tools"],
          tone: "accent",
        },
        {
          code: "03 / Delivery Evidence",
          title: "Artifacts & Checks",
          desc: "Produce inspectable code diffs, deliverable files, tool logs, and deterministic Unit Gate checks.",
          tags: ["Artifact", "Diff", "Unit Gate"],
        },
        {
          code: "04 / Human Gate",
          title: "Review & Acceptance",
          desc: "Accountable owners verify cited sources and diffs, then explicitly approve, rework, or merge.",
          tags: ["Human Review", "Approval"],
          tone: "positive",
        },
        {
          code: "05 / Enterprise Compound",
          title: "Reusable Capabilities",
          desc: "Curate reviewed methods into AI employee proposals and publish verified facts to Knowledge.",
          tags: ["AI Employee", "Knowledge Release"],
        },
      ];

  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "WHITEPAPER · VALUE CLOSED LOOP" : "WHITEPAPER · VALUE CLOSED LOOP"}
          </p>
          <p className={styles.title}>
            {zh
              ? "SkyMythos AI-Native Harness 价值闭环"
              : "SkyMythos AI-Native Harness Value Closed Loop"}
          </p>
          <p className={styles.subtitle}>
            {zh
              ? "从目标定义、受控执行、证据交付到人工验收与企业能力沉淀的完整工作链路。"
              : "End-to-end loop from goal specification and governed execution to human acceptance and capability retention."}
          </p>
        </div>
      </div>

      <div className={styles.flowRow}>
        {steps.map((step) => (
          <div
            key={step.code}
            className={`${styles.stepCard} ${
              step.tone === "accent"
                ? styles.stepCardAccent
                : step.tone === "positive"
                  ? styles.stepCardPositive
                  : ""
            }`}
          >
            <span
              className={`${styles.stepBadge} ${
                step.tone === "positive" ? styles.stepBadgePositive : ""
              }`}
            >
              {step.tone === "positive" ? (
                <CheckCircle2 size={13} aria-hidden="true" />
              ) : (
                <Workflow size={13} aria-hidden="true" />
              )}
              {step.code}
            </span>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.desc}</p>
            <div className={styles.stepTags}>
              {step.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.loopBar}>
        <RefreshCw size={15} className={styles.loopIcon} aria-hidden="true" />
        <span>
          {zh
            ? "闭环原则：完成执行不等于业务验收；只有经过人确认的经验与知识，才会进入下一次工作的受控上下文。"
            : "Loop principle: Execution completion is distinct from business acceptance. Only human-reviewed experience and published knowledge enter future runs."}
        </span>
      </div>
    </figure>
  );
}

export function DomainModelDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  const layers = zh
    ? [
        {
          title: "1. 组织与访问边界（Governance Scope）",
          meta: "单一部署边界",
          icon: ShieldCheck,
          highlighted: false,
          cols: "nodeGrid3" as const,
          nodes: [
            {
              title: "Organization",
              desc: "部署级唯一企业边界，集中管理认证、全局模型网关与企业 IM/Git 连接目录。",
            },
            {
              title: "Workspace",
              desc: "承载团队成员授权、项目、任务、知识库与共享资产的逻辑协作空间（含唯一 Public Workspace）。",
            },
            {
              title: "User & IdentityLink",
              desc: "稳定人类账号与外部企业身份绑定；成员权限受角色约束，禁用与删除遵循独立生命周期。",
            },
          ],
        },
        {
          title: "2. 四大工作入口（Execution Surfaces）",
          meta: "面向不同工作形态",
          icon: Layers,
          highlighted: true,
          cols: "nodeGrid4" as const,
          nodes: [
            {
              title: "SkyBot & Turn",
              desc: "即时交互或按 Turn 异步推进工作，适合探索、分析与快速协同。",
            },
            {
              title: "Project",
              desc: "长期目标容器，共享工作目录与带来源的项目记忆，可关联多个代码库。",
            },
            {
              title: "Task & TaskSpec",
              desc: "冻结需求、仓库、基线与能力版本的研发交付实例，在独立沙箱运行。",
            },
            {
              title: "Automation & Run",
              desc: "面向重复工作的流程定义与触发规则，每次实际执行生成独立 Run 记录。",
            },
          ],
        },
        {
          title: "3. 可复用能力资产（Reusable Assets）",
          meta: "版本化与可见性治理",
          icon: Bot,
          highlighted: false,
          cols: "nodeGrid4" as const,
          nodes: [
            {
              title: "AI Employee",
              desc: "承载职责指令、基础模型与扩展能力的数字员工定义，通过待确认提案持续演进。",
            },
            {
              title: "Knowledge & Memory",
              desc: "Knowledge 保存带版本号的权威文档；Memory 仅在审阅后沉淀提炼线索。",
            },
            {
              title: "Flow & WorkNode",
              desc: "可编排的研发 DAG 模板与可复用执行节点，支持声明输入输出与检查门禁。",
            },
            {
              title: "Skill & MCP",
              desc: "封装领域方法与外部协议工具，在任务启动时通过 CapabilityLock 锁定摘要。",
            },
          ],
        },
        {
          title: "4. 运行环境与凭据底座（Runtime & Credentials）",
          meta: "隔离执行与最小授权",
          icon: Cpu,
          highlighted: false,
          cols: "nodeGrid3" as const,
          nodes: [
            {
              title: "Personal Dev Environment",
              desc: "单用户唯一持久开发机，绑定独立 PVC 存储与平台托管开发服务。",
            },
            {
              title: "Task Sandbox",
              desc: "一任务一隔离容器（K8s Agent Sandbox / 标准 E2B 沙箱池），承载 Runner 与执行现场。",
            },
            {
              title: "Gateway & User Credentials",
              desc: "平台服务目录与个人消费凭据严格分离，共享资产不越权暴露创建者密钥。",
            },
          ],
        },
      ]
    : [
        {
          title: "1. Governance Scope",
          meta: "Deployment & tenant boundary",
          icon: ShieldCheck,
          highlighted: false,
          cols: "nodeGrid3" as const,
          nodes: [
            {
              title: "Organization",
              desc: "Single deployment-wide enterprise boundary managing auth, model gateways, and connector catalogs.",
            },
            {
              title: "Workspace",
              desc: "Logical collaboration boundary for membership, projects, tasks, knowledge bases, and shared assets.",
            },
            {
              title: "User & IdentityLink",
              desc: "Stable human identity linked to enterprise SSO; governed by explicit role-based access control.",
            },
          ],
        },
        {
          title: "2. Execution Surfaces",
          meta: "Choose by work pattern",
          icon: Layers,
          highlighted: true,
          cols: "nodeGrid4" as const,
          nodes: [
            {
              title: "SkyBot & Turn",
              desc: "Interactive conversations and async Turns for rapid analysis and ad-hoc collaboration.",
            },
            {
              title: "Project",
              desc: "Long-lived workspace organizing shared directories, repositories, and sourced project memory.",
            },
            {
              title: "Task & TaskSpec",
              desc: "Frozen engineering delivery instance executing against a repository, branch, and Flow.",
            },
            {
              title: "Automation & Run",
              desc: "Repeatable workflow definitions triggered by schedule, webhook, or connector events.",
            },
          ],
        },
        {
          title: "3. Reusable Capabilities",
          meta: "Versioned & governed assets",
          icon: Bot,
          highlighted: false,
          cols: "nodeGrid4" as const,
          nodes: [
            {
              title: "AI Employee",
              desc: "Reusable role configuration combining prompts, models, skills, and reviewable improvement proposals.",
            },
            {
              title: "Knowledge & Memory",
              desc: "Published versioned Knowledge for authoritative docs; distilled Memory kept strictly distinct.",
            },
            {
              title: "Flow & WorkNode",
              desc: "Composable engineering DAG templates and reusable stage definitions with deterministic gates.",
            },
            {
              title: "Skill & MCP",
              desc: "Packaged domain methods and tool servers pinned via CapabilityLock at task creation.",
            },
          ],
        },
        {
          title: "4. Runtime & Credentials",
          meta: "Isolation & least privilege",
          icon: Cpu,
          highlighted: false,
          cols: "nodeGrid3" as const,
          nodes: [
            {
              title: "Personal Dev Environment",
              desc: "One persistent developer machine per user backed by a dedicated Kubernetes PVC.",
            },
            {
              title: "Task Sandbox",
              desc: "Per-task isolated container (K8s Agent Sandbox or E2B pool) running the DAG supervisor.",
            },
            {
              title: "Gateway & User Credentials",
              desc: "Platform gateway endpoints remain separate from each user's private model and Git tokens.",
            },
          ],
        },
      ];

  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "DOMAIN MODEL · FOUR-LAYER ARCHITECTURE" : "DOMAIN MODEL · FOUR-LAYER ARCHITECTURE"}
          </p>
          <p className={styles.title}>
            {zh
              ? "SkyMythos 四层核心领域对象关系"
              : "SkyMythos Four-Layer Domain Object Model"}
          </p>
        </div>
      </div>

      <div className={styles.layerStack}>
        {layers.map((layer) => {
          const Icon = layer.icon;
          return (
            <div
              key={layer.title}
              className={`${styles.layer} ${layer.highlighted ? styles.layerHighlighted : ""}`}
            >
              <div className={styles.layerHeader}>
                <div className={styles.layerTitleGroup}>
                  <Icon size={16} className={styles.layerIcon} aria-hidden="true" />
                  <p className={styles.layerTitle}>{layer.title}</p>
                </div>
                <span className={styles.layerMeta}>{layer.meta}</span>
              </div>
              <div className={styles[layer.cols]}>
                {layer.nodes.map((node) => (
                  <div key={node.title} className={styles.nodeBox}>
                    <p className={styles.nodeTitle}>{node.title}</p>
                    <p className={styles.nodeDesc}>{node.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

export function SystemArchitectureDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "TECHNICAL ARCHITECTURE · CONTROL & DATA PLANES" : "TECHNICAL ARCHITECTURE · CONTROL & DATA PLANES"}
          </p>
          <p className={styles.title}>
            {zh
              ? "控制面、隔离执行面与数据底座分工"
              : "Control Plane, Isolated Execution, and Data Plane Separation"}
          </p>
        </div>
      </div>

      <div className={styles.layerStack}>
        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Layers size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "交互展示层（Console & Platform Assistant）" : "Presentation Layer (Console & Platform Assistant)"}
              </p>
            </div>
            <span className={styles.layerMeta}>React Web Console · OAuth / Local Auth</span>
          </div>
          <div className={styles.nodeGrid3}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "日常工作台" : "Work Surfaces"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "SkyBot、云电脑（含本机连接器）、Tasks、Autopilot（Managed Agents / Sessions / 自动化 / 统一用量）与知识库。"
                  : "SkyBot, Cloud Computer (with Local Connector), Tasks, Autopilot (Managed Agents, Sessions, Flows & Usage), and Knowledge."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "全局平台助手" : "Platform Assistant"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "解释产品、查询状态、原位试运行调优并生成可审阅变更建议（AI Change Set）。"
                  : "Explains features, inspects status, tunes inline trials, and proposes reviewable AI Change Sets."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "治理与 OpenAPI 密钥中心" : "Governance & OpenAPI Keys"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "成员权限、团队配额、统一 OpenAPI 密钥、模型网关、连接器目录与运行实例视图。"
                  : "Membership, quotas, unified OpenAPI keys, AI gateways, connector catalog, and runtime monitors."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "鉴权校验 · 解析冻结版本（TaskSpec / CapabilityLock）· 策略准入"
              : "AuthZ checks · Version resolution (TaskSpec / CapabilityLock) · Policy admission"}
          </span>
        </div>

        <div className={`${styles.layer} ${styles.layerHighlighted}`}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Lock size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "控制面（Control Plane）" : "Control Plane"}
              </p>
            </div>
            <span className={styles.layerMeta}>Go · Policy & Orchestration Authority</span>
          </div>
          <div className={styles.nodeGrid4}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "身份与工作区策略" : "Identity & Access"}</p>
              <p className={styles.nodeDesc}>
                {zh ? "校验 Org/Workspace 角色与个人凭据作用域。" : "Enforces Org/Workspace roles and credential scopes."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "资产版本与锁定" : "Version Resolution"}</p>
              <p className={styles.nodeDesc}>
                {zh ? "固化 Flow、WorkNode、Skill 与 MCP 精确摘要。" : "Pins Flow, WorkNode, Skill, and MCP digests."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "沙箱与无状态 E2B 调度" : "Sandbox & Stateless E2B"}</p>
              <p className={styles.nodeDesc}>
                {zh ? "调度 K8s Agent Sandbox 或无状态 E2B 云沙箱池，配合全链路持久执行恢复。" : "Provisions K8s Agent Sandboxes or stateless E2B cloud pools with durable execution."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "知识授权裁决" : "Knowledge AuthZ"}</p>
              <p className={styles.nodeDesc}>
                {zh ? "每次召回实时校验成员、工作区与授权范围。" : "Evaluates subject, workspace, and grant on every recall."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.branchPair}>
          <div className={styles.layer}>
            <div className={styles.layerHeader}>
              <div className={styles.layerTitleGroup}>
                <Cpu size={16} className={styles.layerIcon} aria-hidden="true" />
                <p className={styles.layerTitle}>
                  {zh ? "隔离执行面（Sandbox & Runner）" : "Execution Plane (Sandbox & Runner)"}
                </p>
              </div>
            </div>
            <div className={styles.nodeGrid2}>
              <div className={styles.nodeBox}>
                <p className={styles.nodeTitle}>Supervisor · CLIs & Durable Ledger</p>
                <p className={styles.nodeDesc}>
                  {zh
                    ? "容器内驱动 5 大 Agent 运行时、内置 skymythos/gh/glab CLI 与 SQLite/RunJournal v2 持久执行账本。"
                    : "Drives 5 Agent runtimes, builtin skymythos/gh/glab CLIs, and SQLite/RunJournal v2 durable ledgers."}
                </p>
              </div>
              <div className={styles.nodeBox}>
                <p className={styles.nodeTitle}>Zero-Plaintext Vault & Runtime</p>
                <p className={styles.nodeDesc}>
                  {zh
                    ? "零明文出网凭据网关（allowedHosts 白名单）、MCP 门禁与 OCI/gVisor 运行时隔离。"
                    : "Zero-plaintext egress vault (allowedHosts allowlist), MCP gates, and OCI/gVisor isolation."}
                </p>
              </div>
            </div>
          </div>

          <div className={styles.layer}>
            <div className={styles.layerHeader}>
              <div className={styles.layerTitleGroup}>
                <Database size={16} className={styles.layerIcon} aria-hidden="true" />
                <p className={styles.layerTitle}>
                  {zh ? "存储、知识与观测底座" : "Storage, Knowledge & Telemetry"}
                </p>
              </div>
            </div>
            <div className={styles.nodeGrid2}>
              <div className={styles.nodeBox}>
                <p className={styles.nodeTitle}>PostgreSQL & LightRAG</p>
                <p className={styles.nodeDesc}>
                  {zh
                    ? "PG 保存权威业务状态；LightRAG + Embedding 承担文档解析检索。"
                    : "PostgreSQL stores domain truth; LightRAG handles indexing and retrieval."}
                </p>
              </div>
              <div className={styles.nodeBox}>
                <p className={styles.nodeTitle}>Git · S3 · OTel / GreptimeDB</p>
                <p className={styles.nodeDesc}>
                  {zh
                    ? "代码事实、大对象产物与端到端链路用量证据分别持久保存。"
                    : "Persists Git refs, large artifacts, and OpenTelemetry trace/cost data."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.caption}>
        {zh
          ? "说明：外部模型网关（LLM / Embedding）、企业代码托管（GitHub / GitLab）与 IM 连接器通过受控出口配置接入，所有外部数据流均可在企业接入前逐项核验。"
          : "Note: External model gateways, Git providers, and IM connectors attach via explicit egress configuration and can be audited individually prior to onboarding."}
      </p>
    </figure>
  );
}

export function KnowledgeLifecycleDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  const steps: StepItem[] = zh
    ? [
        {
          code: "01 / 资料接入",
          title: "多源录入与起草",
          desc: "支持在线新建、上传文本/PDF/图片，或按明确 URL 单篇拉取飞书/Lark 文档。",
          tags: ["Draft", "Upload", "Lark Sync"],
        },
        {
          code: "02 / 显式发布",
          title: "单篇版本发布",
          desc: "保存草稿后显式“发布新版本”，保留历史版本身份，避免未校对草稿进入检索。",
          tags: ["Release", "Versioned"],
          tone: "accent",
        },
        {
          code: "03 / 异步索引",
          title: "解析与向量化",
          desc: "经独立 Embedding Gateway 与 LightRAG 解析切分，实时反馈处理中/可检索/失败状态。",
          tags: ["Embedding", "LightRAG"],
        },
        {
          code: "04 / 授权召回",
          title: "实时权限过滤",
          desc: "检索时校验调用者与工作区授权，输出匹配片段并支持一键回跳同一版本原文。",
          tags: ["AuthZ Check", "Citation"],
          tone: "positive",
        },
        {
          code: "05 / 边界隔离",
          title: "区分长期知识与记忆",
          desc: "运行提炼的 Memory 需经人工审阅确认，不将原始聊天流水账直接当作权威知识。",
          tags: ["Memory Candidate", "Audit"],
        },
      ]
    : [
        {
          code: "01 / Ingestion",
          title: "Create or Import",
          desc: "Author drafts inline, upload text/PDF/images, or import specific Lark/Feishu Docx URLs.",
          tags: ["Draft", "Upload", "Lark Sync"],
        },
        {
          code: "02 / Publication",
          title: "Per-Doc Release",
          desc: "Explicitly publish saved drafts into immutable versions so unreviewed edits stay isolated.",
          tags: ["Release", "Versioned"],
          tone: "accent",
        },
        {
          code: "03 / Indexing",
          title: "Parse & Embed",
          desc: "Dedicated Embedding Gateway and LightRAG index published revisions with clear status states.",
          tags: ["Embedding", "LightRAG"],
        },
        {
          code: "04 / Recall",
          title: "Authorized Retrieval",
          desc: "Queries re-check permissions on every call and link each hit back to its exact source version.",
          tags: ["AuthZ Check", "Citation"],
          tone: "positive",
        },
        {
          code: "05 / Governance",
          title: "Knowledge vs Memory",
          desc: "Distilled Memory candidates remain separate from authoritative Knowledge until human review.",
          tags: ["Memory Candidate", "Audit"],
        },
      ];

  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "KNOWLEDGE PIPELINE · SOURCE TO CITATION" : "KNOWLEDGE PIPELINE · SOURCE TO CITATION"}
          </p>
          <p className={styles.title}>
            {zh
              ? "企业知识发布、授权召回与记忆边界"
              : "Enterprise Knowledge Publishing, Authorized Recall & Memory Boundaries"}
          </p>
        </div>
      </div>

      <div className={styles.flowRow}>
        {steps.map((step) => (
          <div
            key={step.code}
            className={`${styles.stepCard} ${
              step.tone === "accent"
                ? styles.stepCardAccent
                : step.tone === "positive"
                  ? styles.stepCardPositive
                  : ""
            }`}
          >
            <span
              className={`${styles.stepBadge} ${
                step.tone === "positive" ? styles.stepBadgePositive : ""
              }`}
            >
              <BookOpen size={13} aria-hidden="true" />
              {step.code}
            </span>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.desc}</p>
            <div className={styles.stepTags}>
              {step.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function EngineeringFlowDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  const steps: StepItem[] = zh
    ? [
        {
          code: "STAGE 01 · 冻结规格",
          title: "TaskSpec 固化输入",
          desc: "绑定需求正文、Repository、Base branch、Flow 版本与 CapabilityLock 能力摘要。",
          tags: ["TaskSpec", "CapabilityLock"],
        },
        {
          code: "STAGE 02 · 上游分析",
          title: "理解与设计 WorkNode",
          desc: "在隔离 Sandbox 内拉取代码、召回授权知识，产出结构化分析计划与前置产物。",
          tags: ["Understand", "Knowledge Recall"],
          tone: "accent",
        },
        {
          code: "STAGE 03 · 并行实施",
          title: "编码与审查 WorkNode",
          desc: "通过具名输入绑定消费上游产物，独立 Agent Session 完成代码改动或并行审查。",
          tags: ["Code Change", "Review"],
          tone: "accent",
        },
        {
          code: "STAGE 04 · 门禁交接",
          title: "Unit Gate 与定向返工",
          desc: "校验 artifacts.json、result.md 与确定性测试门禁；失败时通过 Fusion Resume 定向重跑。",
          tags: ["Unit Gate", "Fusion Resume"],
        },
        {
          code: "STAGE 05 · 交付验收",
          title: "代码变更与人工合并",
          desc: "交付完整 Git Diff、验证证据与 MR 摘要，由研发负责人审查后决定合并与发布。",
          tags: ["Git Diff", "Human Merge"],
          tone: "positive",
        },
      ]
    : [
        {
          code: "STAGE 01 · Freeze",
          title: "TaskSpec & Lock",
          desc: "Freezes requirements, Repository, Base branch, Flow revision, and CapabilityLock digests.",
          tags: ["TaskSpec", "CapabilityLock"],
        },
        {
          code: "STAGE 02 · Plan",
          title: "Understand WorkNode",
          desc: "Inspects the repository and recalls authorized Knowledge inside an isolated Sandbox.",
          tags: ["Understand", "Knowledge Recall"],
          tone: "accent",
        },
        {
          code: "STAGE 03 · Build",
          title: "Code & Review Nodes",
          desc: "Consumes upstream bindings in isolated Agent Sessions to implement and review changes.",
          tags: ["Code Change", "Review"],
          tone: "accent",
        },
        {
          code: "STAGE 04 · Gate",
          title: "Unit Gate & Resume",
          desc: "Validates artifacts.json, result.md, and deterministic commands; supports Fusion Resume rework.",
          tags: ["Unit Gate", "Fusion Resume"],
        },
        {
          code: "STAGE 05 · Deliver",
          title: "Diff & Human Merge",
          desc: "Hands over verified Git diffs, test records, and MR summaries for human code review and merge.",
          tags: ["Git Diff", "Human Merge"],
          tone: "positive",
        },
      ];

  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "ENGINEERING FLOW · TASK TO DELIVERY" : "ENGINEERING FLOW · TASK TO DELIVERY"}
          </p>
          <p className={styles.title}>
            {zh
              ? "研发 Task 与 Flow WorkNode 确定性交付链路"
              : "Engineering Task & Flow WorkNode Deterministic Delivery Pipeline"}
          </p>
        </div>
      </div>

      <div className={styles.flowRow}>
        {steps.map((step) => (
          <div
            key={step.code}
            className={`${styles.stepCard} ${
              step.tone === "accent"
                ? styles.stepCardAccent
                : step.tone === "positive"
                  ? styles.stepCardPositive
                  : ""
            }`}
          >
            <span
              className={`${styles.stepBadge} ${
                step.tone === "positive" ? styles.stepBadgePositive : ""
              }`}
            >
              {step.tone === "positive" ? (
                <GitBranch size={13} aria-hidden="true" />
              ) : (
                <FileCode2 size={13} aria-hidden="true" />
              )}
              {step.code}
            </span>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.desc}</p>
            <div className={styles.stepTags}>
              {step.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function IMIntegrationDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "ENTERPRISE IM · THREE-LAYER ARCHITECTURE" : "ENTERPRISE IM · THREE-LAYER ARCHITECTURE"}
          </p>
          <p className={styles.title}>
            {zh
              ? "企业 IM 组织接入、Bot 协同与个人授权三层架构"
              : "Three-Layer Architecture for Enterprise IM, Bots & Member Grants"}
          </p>
          <p className={styles.subtitle}>
            {zh
              ? "由组织管理员统一维护渠道目录与身份源边界，平台 Bot、数字员工 Role Bot 与成员个人授权各自独立、互不越权。"
              : "Org Admins govern the channel catalog and active identity boundary while platform bots, role bots, and member OAuth grants stay strictly isolated."}
          </p>
        </div>
      </div>

      <div className={styles.layerStack}>
        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <MessageSquare size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "1. 外部企业 IM 开放平台层" : "1. External Enterprise IM Developer Platforms"}
              </p>
            </div>
            <span className={styles.layerMeta}>Feishu · Lark · Slack · WeCom · DingTalk</span>
          </div>
          <div className={styles.nodeGrid4}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "飞书 & 国际版 Lark" : "Feishu & Lark"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "企业自建应用、OAuth 2.0 登录与授权、WebSocket 长连接事件（无需公网消息 Webhook）。"
                  : "Custom apps, OAuth 2.0 SSO & grants, plus WebSocket persistent event connections."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>Slack</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "Workspace OAuth 应用、Events API 订阅及 Bot User Token（xoxb-）消息协作。"
                  : "Workspace OAuth app, Events API subscriptions, and Bot User Token (xoxb-) collaboration."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "企业微信（WeCom）" : "WeCom"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "智能机器人 API 长连接（wss://openws.work.weixin.qq.com），使用 Bot ID 与 Secret。"
                  : "Smart Bot WebSocket (wss://openws.work.weixin.qq.com) authenticated with Bot ID & Secret."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "钉钉（DingTalk）" : "DingTalk"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "企业内部应用机器人 Stream 模式，订阅 /v1.0/im/bot/messages/get，按 Robot Code 核验。"
                  : "Internal app robot Stream mode subscribed to /v1.0/im/bot/messages/get with Robot Code."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "App Secret 加密落库 · 唯一 OAuth State 校验 · 长连接/Stream/Events 幂等连接围栏"
              : "Write-only encrypted secrets · Single-use OAuth state · Idempotent connection fences"}
          </span>
        </div>

        <div className={`${styles.layer} ${styles.layerHighlighted}`}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Lock size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "2. SkyMythos 控制面治理层（设置 → 企业 IM）" : "2. SkyMythos Control Plane Governance (Settings -> Enterprise IM)"}
              </p>
            </div>
            <span className={styles.layerMeta}>settings?section=platform-im · Single Active Provider</span>
          </div>
          <div className={styles.nodeGrid3}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "组织渠道目录与单一激活源" : "Channel Catalog & Single Active Source"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "同一时间仅激活 1 个组织身份源/IM 渠道，切换至仅 IM 渠道将停用原渠道 SSO 与旧 Role Bot。"
                  : "One active org provider at a time; switching to IM-only channels disables prior SSO and legacy role bots."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "单一 OAuth 回调网关" : "Single OAuth Callback Gateway"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "飞书、Lark、Slack 均只登记 1 个回调路径，通过一次性事务令牌区分 SSO 登录与个人连接授权。"
                  : "One callback URL per provider (/auth/enterprise/<provider>/callback) handles both SSO and personal grants."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "消息网关与 Worker 租约围栏" : "Message Gateway & Lease Fencing"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "按连接代次与持久化收发件箱路由事件，要求旧 Worker 确认退出后再接管新连接。"
                  : "Routes inbound events with generation fencing and persistent outbox after prior workers exit cleanly."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "按当前发言人恢复平台账号与 Workspace 权限 · 不放大 IAM 范围"
              : "Restores speaker identity and workspace permissions per user without widening IAM scope"}
          </span>
        </div>

        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Layers size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "3. 三大业务协同触点" : "3. Three Enterprise Collaboration Surfaces"}
              </p>
            </div>
            <span className={styles.layerMeta}>SSO · Platform & Role Bots · Connectors</span>
          </div>
          <div className={styles.nodeGrid3}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                <KeyRound size={13} className={styles.layerIcon} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
                {zh ? "企业 SSO 与 1:1 个人绑定" : "Enterprise SSO & 1:1 Account Link"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "支持飞书、Lark、Slack；可在个人资料页 1:1 绑定/换绑/解绑企业 IM，默认仅允许已绑定身份登录。"
                  : "Supported on Feishu, Lark & Slack; 1:1 link/rebind/unbind in Account Profile with explicit IdentityLink."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                <Bot size={13} className={styles.layerIcon} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
                {zh ? "平台 Bot 与 Managed Agent IM" : "Platform Bot & Managed Agent IM"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "平台共享 Bot 支持飞书/Lark；在 Autopilot Managed Agent 部署页为全 5 个 IM 渠道绑定独立托管机器人。"
                  : "Shared Platform Bot supports Feishu/Lark; Managed Agents bind independent bots across all 5 IM channels."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                <ShieldCheck size={13} className={styles.layerIcon} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
                {zh ? "成员个人授权（Connectors）" : "Personal Grants (Connectors)"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "成员在 Connectors 完成本人 OAuth 授权后，方可执行指定飞书/Lark Docx 拉取或官方 Lark CLI 操作。"
                  : "Members authorize individually in Connectors before running scoped Docx imports or official Lark CLI actions."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.loopBar}>
        <RefreshCw size={15} className={styles.loopIcon} aria-hidden="true" />
        <span>
          {zh
            ? "隔离原则：接入企业 IM 仅打通身份与消息入口，既不会自动爬取外部云盘，也不会借用他人 OAuth 凭据或绕过工作空间权限矩阵。"
            : "Isolation guarantee: IM integration connects identity and messaging surfaces without crawling external drives, sharing OAuth tokens, or bypassing workspace ACLs."}
        </span>
      </div>
    </figure>
  );
}

export function SolirArchitectureDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "SOLIR ARCHITECTURE · STAVE × CLEF" : "SOLIR ARCHITECTURE · STAVE × CLEF"}
          </p>
          <p className={styles.title}>
            {zh
              ? "1 核心 · 4 原生端：Stave 内核与 Clef 二进制控制面"
              : "1 Core · 4 Native Clients: Stave Kernel & Clef Binary Control Plane"}
          </p>
          <p className={styles.subtitle}>
            {zh
              ? "零独立浏览器 Web 壳、零 HTTP 监听端口，一套 Go + Rust + React 19 核心驱动桌面与移动端原生体验。"
              : "Zero standalone browser Web surface and zero HTTP listening ports—one Go, Rust, and React 19 core driving native desktop and mobile shells."}
          </p>
        </div>
      </div>

      <div className={styles.layerStack}>
        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Terminal size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "1. 四大原生客户端外壳（零业务逻辑重复）" : "1. Four Native Client Shells (Zero Duplicated Logic)"}
              </p>
            </div>
            <span className={styles.layerMeta}>macOS Tier 1 · Tauri 2 · iOS · Android</span>
          </div>
          <div className={styles.nodeGrid4}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>macOS (apps/macos)</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "Swift 6.2 + Liquid Glass 悬浮侧栏与顶部胶囊、Layer 2 原生审批面板与全铺 WKWebView 画布。"
                  : "Swift 6.2 Liquid Glass floating chrome, Layer 2 native approval sheet, and edge-to-edge WKWebView canvas."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>Win / Linux (apps/desktop)</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "Tauri 2 + Vibrancy/Mica 窗体、系统托盘、全局快捷键、Raw Binary IPC 与托管 solird 边车。"
                  : "Tauri 2 Vibrancy/Mica windowing, tray, global shortcut, Raw Binary IPC, and managed solird sidecar."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>iOS (apps/ios)</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "SwiftUI + WKWebView、solir:// 拦截、Keychain 密钥存储与 FaceID / TouchID 生物识别审批门禁。"
                  : "SwiftUI + WKWebView, solir:// scheme handling, Keychain storage, and FaceID / TouchID approval gates."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>Android (apps/android)</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "Jetpack Compose + WebView、AndroidKeyStore、BiometricPrompt 签名审批与 UniFFI 原生绑定。"
                  : "Jetpack Compose + WebView, AndroidKeyStore, BiometricPrompt signing, and UniFFI native bindings."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "Stave NativeComponentRegistry · 18 个零业务设备原语（INV-03）· 动态安全区 CSS 变量（--solir-safe-*）"
              : "Stave NativeComponentRegistry · 18 Zero-Business Device Primitives (INV-03) · Dynamic Safe-Area CSS (--solir-safe-*)"}
          </span>
        </div>

        <div className={`${styles.layer} ${styles.layerHighlighted}`}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Layers size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "2. 共享客户端内核（@solir/stave + React 19）" : "2. Shared Client Kernel (@solir/stave + React 19)"}
              </p>
            </div>
            <span className={styles.layerMeta}>INV-01 ~ INV-07 · Zero useEffect in UI</span>
          </div>
          <div className={styles.nodeGrid3}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>IntentDispatcher & ObjectGraph DI</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "框架无关 TS 状态机，每实例独立 zustand/vanilla Store（INV-02），所有交互收敛为可序列化 AppIntent。"
                  : "Framework-agnostic TS state kernel with per-instance zustand/vanilla stores (INV-02) and serializable AppIntent records."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                {zh ? "原子级 Block 订阅（0 历史重绘）" : "Atomic Block Subscriptions (0 Re-Renders)"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "StreamBlockRow 仅通过 useBlock(id) 订阅自身数据块（INV-07），流式追加 token 不触发历史块重渲染。"
                  : "Each StreamBlockRow subscribes solely to its own blockId via useBlock(id) (INV-07) so streaming never re-renders prior blocks."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                {zh ? "Clef 5 字节二进制线协议" : "Clef 5-Byte Binary Wire Framing"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "统一 [u8 kind][u32 len][payload] 全双工帧承载 RPC、SYNC_DELTA 增量同步与 >64 KiB 二进制块卸载。"
                  : "Unified [u8 kind][u32 len][payload] full-duplex frames carrying RPC, SYNC_DELTA streams, and >64 KiB blob chunks."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "零端口 0600 Unix Socket / Named Pipe（stdin 握手 + ExitWithParent）· Iroh 1.x QUIC 后量子端到端加密"
              : "Zero-Port 0600 Unix Socket / Named Pipe (stdin handshake + ExitWithParent) · Iroh 1.x QUIC PQC E2EE"}
          </span>
        </div>

        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Cpu size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "3. Go 控制面（solird / slr）与 Rust 原生底座（crates/）" : "3. Go Control Plane (solird / slr) & Rust Native Crates"}
              </p>
            </div>
            <span className={styles.layerMeta}>Go 1.26 (Zero-SQLite) · Rust 1.92 (5 Crates)</span>
          </div>
          <div className={styles.nodeGrid4}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                {zh ? "零 SQLite 因果事件存储" : "Zero-SQLite Causal Storage"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "分片追加写 JSONL（{epoch, seq}）、可重建 bbolt 检索索引与 7 天纯 Go Zstd 冷归档。"
                  : "Sharded append-only JSONL ({epoch, seq}), rebuildable bbolt inverted index, and 7-day pure-Go Zstd cold archive."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                {zh ? "OS 原生沙箱与 NetworkProxy" : "OS-Native Sandbox & NetworkProxy"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "Seatbelt / bubblewrap / Restricted Token 隔离虚拟 HOME，内嵌代理实时拦截未授权外联并发起审批。"
                  : "Seatbelt, bubblewrap, and Restricted Token isolate virtual HOME dirs while embedded proxy gates unknown outbound hosts."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                {zh ? "后量子安全与双签名更新" : "PQC Security & Dual-Signed TUF"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "redb 二级缓存、X25519 + ML-KEM-1024 加密 P2P，以及 Ed25519 + ML-DSA-87 双签名防回滚更新。"
                  : "redb L2 cache, X25519 + ML-KEM-1024 P2P E2EE, and dual Ed25519 + ML-DSA-87 TUF update verification."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>
                {zh ? "IM 插件与 Git 任务板" : "IM Webhooks & .solir/tasks.json"}
              </p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "签名飞书、钉钉、企业微信、Slack 审批卡片回调，以及 Git 托管的多 Agent MCP 任务板。"
                  : "Signed Feishu, DingTalk, WeCom, and Slack approval cards alongside a Git-tracked MCP task board."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.loopBar}>
        <RefreshCw size={15} className={styles.loopIcon} aria-hidden="true" />
        <span>
          {zh
            ? "架构不变量保证：INV-01 至 INV-13 经由 pnpm check:stave、go-complexity-check.go、cargo test 与 ClefSync.tla 形式化模型自动验证。"
            : "Invariant guarantee: INV-01 through INV-13 are machine-verified across pnpm check:stave, go-complexity-check.go, cargo test, and ClefSync.tla."}
        </span>
      </div>
    </figure>
  );
}

export function SolirSandboxApprovalDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  const steps: StepItem[] = zh
    ? [
        {
          code: "01 / 显式授权发现",
          title: "Opt-In 工具发现",
          desc: "启动时不静默扫描宿主目录，仅在 DiscoveryAccess 授权后探测 PATH / mise 与 Agent CLI 登录态。",
          tags: ["DiscoveryAccess", "ToolRegistry"],
        },
        {
          code: "02 / 三层沙箱根目录",
          title: "独立 <SandboxRoot>",
          desc: "隔离写入 bin/、profiles/<name>/home/ 与 sessions/<id>/，本机 ~/.claude、~/.codex 零污染。",
          tags: ["INV-12", "ephemeral/"],
        },
        {
          code: "03 / OS 内核边界",
          title: "OS 原生驱动隔离",
          desc: "通过 Seatbelt / bubblewrap / Restricted Token 强制执行 R/W 授权与 ProtectedPaths 红线拦截。",
          tags: ["Seatbelt", "bubblewrap", "ProtectedPaths"],
          tone: "accent",
        },
        {
          code: "04 / 网络代理与双签",
          title: "NetworkProxy + INV-09",
          desc: "未知域名在 CONNECT 协程原地挂起，经 Layer 2 / 生物识别与 Ed25519 双签确认 ONCE / PROJECT / DENY。",
          tags: ["Ed25519", "TrustModule"],
          tone: "positive",
        },
        {
          code: "05 / 会话退出与导出",
          title: "销毁临时现场与迁移",
          desc: "会话删除即销毁临时运行目录；成熟数字员工与技能可通过 skybot.bundle/v1 脱敏导出到 Harness。",
          tags: ["Clean Exit", "skybot.bundle/v1"],
        },
      ]
    : [
        {
          code: "01 / Opt-In Discovery",
          title: "DiscoveryAccess Consent",
          desc: "Zero silent host scanning at startup; PATH, mise shims, and CLI logins are probed only after explicit consent.",
          tags: ["DiscoveryAccess", "ToolRegistry"],
        },
        {
          code: "02 / Relocatable Root",
          title: "3-Layer <SandboxRoot>",
          desc: "Isolates bin/, profiles/*/home/, and sessions/<id>/ so host ~/.claude and ~/.codex remain untouched.",
          tags: ["INV-12", "ephemeral/"],
        },
        {
          code: "03 / OS-Native Drivers",
          title: "OS Kernel Isolation",
          desc: "macOS Seatbelt, Linux bubblewrap, and Windows Restricted Token enforce R/W grants and immutable ProtectedPaths.",
          tags: ["Seatbelt", "bubblewrap", "ProtectedPaths"],
          tone: "accent",
        },
        {
          code: "04 / Live Proxy & INV-09",
          title: "NetworkProxy + Dual Sign",
          desc: "Unknown domains pause mid-CONNECT and require Keychain/biometric Ed25519 + ServerApprovedStamp confirmation.",
          tags: ["Ed25519", "TrustModule"],
          tone: "positive",
        },
        {
          code: "05 / Teardown & Export",
          title: "Clean Exit & Bundle",
          desc: "Deleting a session removes ephemeral workspaces; vetted employees export via credential-free skybot.bundle/v1.",
          tags: ["Clean Exit", "skybot.bundle/v1"],
        },
      ];

  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "ISOLATION & TRUST · INV-09 & INV-12" : "ISOLATION & TRUST · INV-09 & INV-12"}
          </p>
          <p className={styles.title}>
            {zh
              ? "Solir 双边界 OS 沙箱与非乐观双签审批流程"
              : "Solir Dual-Boundary OS Sandbox & Non-Optimistic Dual-Signed Approvals"}
          </p>
          <p className={styles.subtitle}>
            {zh
              ? "从显式工具发现、虚拟 HOME 隔离、出站域名实时拦截到双端 Ed25519 签名放行的完整安全链条。"
              : "End-to-end security chain from opt-in tool discovery and isolated virtual homes to live network pause and dual Ed25519 sign-off."}
          </p>
        </div>
      </div>

      <div className={styles.flowRow}>
        {steps.map((step) => (
          <div
            key={step.code}
            className={`${styles.stepCard} ${
              step.tone === "accent"
                ? styles.stepCardAccent
                : step.tone === "positive"
                  ? styles.stepCardPositive
                  : ""
            }`}
          >
            <span
              className={`${styles.stepBadge} ${
                step.tone === "positive" ? styles.stepBadgePositive : ""
              }`}
            >
              {step.tone === "positive" ? (
                <CheckCircle2 size={13} aria-hidden="true" />
              ) : (
                <ShieldCheck size={13} aria-hidden="true" />
              )}
              {step.code}
            </span>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.desc}</p>
            <div className={styles.stepTags}>
              {step.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.loopBar}>
        <Lock size={15} className={styles.loopIcon} aria-hidden="true" />
        <span>
          {zh
            ? "安全红线：ProtectedPaths（~/.ssh、~/.aws、*.pem、.env 等）默认不可读取；任何客户端 UI 状态均无法绕过服务端 ServerApprovedStamp 校验。"
            : "Hard boundary: ProtectedPaths (~/.ssh, ~/.aws, *.pem, .env) stay blocked by default, and no client UI action can bypass ServerApprovedStamp verification."}
        </span>
      </div>
    </figure>
  );
}

export function LyraGatewayArchitectureDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "AI-GATEWAY & LYRA · COMPONENT BOUNDARIES" : "AI-GATEWAY & LYRA · COMPONENT BOUNDARIES"}
          </p>
          <p className={styles.title}>
            {zh
              ? "Rust 数据面、Lyra 编排引擎与 Go 控制面职责分层"
              : "Rust Data Plane, Lyra Engine, and Go Control Plane Architecture"}
          </p>
          <p className={styles.subtitle}>
            {zh
              ? "PostgreSQL 主库归控制面独享；网关从 Redis 读取路由快照，并在返回成功前同步完成额度结算。"
              : "PostgreSQL belongs exclusively to the Go control plane; the Rust gateway reads Redis projections and settles usage synchronously before completing requests."}
          </p>
        </div>
      </div>

      <div className={styles.layerStack}>
        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Network size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "1. 上游客户端与多协议入口（Port 8080）" : "1. Client Protocols & Applications (Port 8080)"}
              </p>
            </div>
            <span className={styles.layerMeta}>OpenAI · Anthropic · Gemini · Decisions</span>
          </div>
          <div className={styles.nodeGrid4}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>OpenAI Chat & Responses</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "/v1/chat/completions 与 /v1/responses 入口，支持跨协议流式转译至 Anthropic 与 Chat Completions。"
                  : "/v1/chat/completions and /v1/responses entrypoints with streaming translation to Anthropic Messages and Chat."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>Anthropic Messages</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "/v1/messages 原生接入及至 Chat Completions 的纯文本流式转换，统一复用同一把个人或项目 Key。"
                  : "/v1/messages native routing and text streaming translation to Chat Completions using the same API key."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>Gemini & Decisions</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "Gemini 原生协议路由；开启决策投影后支持 OpenAI Decisions 与 TypeSafe System One。"
                  : "Native Gemini routing plus OpenAI Decisions and TypeSafe System One when decision projection is enabled."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>SkyMythos Harness / Console</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "SkyMythos Harness 通过 LLM Gateways 配置接入，或直接经内置控制台 Chat 测试与审计。"
                  : "Connects seamlessly from SkyMythos Harness (Settings -> LLM Gateways) or the built-in Console Chat."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "个人或项目 Key（sk-lyra-...）· GET /v1/models（catalog_version: ai-gateway.v1）"
              : "Personal / Project Key (sk-lyra-...) · GET /v1/models (catalog_version: ai-gateway.v1)"}
          </span>
        </div>

        <div className={`${styles.layer} ${styles.layerHighlighted}`}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Server size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "2. Rust 数据面与编排层（gateway/ & crates/lyra-engine/）" : "2. Rust Data Plane & Orchestration (gateway/ & crates/lyra-engine/)"}
              </p>
            </div>
            <span className={styles.layerMeta}>Rust 1.94 · Redis Snapshot · Zero Outbox</span>
          </div>
          <div className={styles.nodeGrid3}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>tclaw-gateway</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "高并发协议适配、权重选路、非流式 ≤64 MiB 缓冲及流式尾部帧暂留同步结算（10 秒内最多 3 次退避重试）。"
                  : "High-concurrency protocol adapter, weighted routing, ≤64 MiB buffering, and streaming tail-hold sync settlement (10s / 3 retries)."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>crates/lyra-engine</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "共享 Rust 镜像以独立进程运行 Composition（1 合成器 + 最多 4 候选）与 Auto 路由，执行报告写入 lyra-data。"
                  : "Runs as a separate service process executing Composition (1 synthesizer + ≤4 candidates) and Auto models with lyra-data outbox."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "Redis 路由与上限投影" : "Redis routing and spend limits"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "高速读取 API Key 权限、可用报价、美元花费上限与模型目录元数据，支持控制面刷新同步。"
                  : "Serves API key permissions, active offers, USD spend caps, and catalog metadata projections refreshed by the control plane."}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            {zh
              ? "鉴权内部 API（Port 18889）· 供应预留 v2 与同步用量回报（/inner/api/v1/gateway/usage/report）"
              : "Authenticated Internal API (Port 18889) · Reserve v2 & Synchronous Usage Report (/inner/api/v1/gateway/usage/report)"}
          </span>
        </div>

        <div className={styles.layer}>
          <div className={styles.layerHeader}>
            <div className={styles.layerTitleGroup}>
              <Database size={16} className={styles.layerIcon} aria-hidden="true" />
              <p className={styles.layerTitle}>
                {zh ? "3. Go 控制面与权威持久化（Port 18888）" : "3. Go Control Plane & Authoritative Storage (Port 18888)"}
              </p>
            </div>
            <span className={styles.layerMeta}>Go 1.26 · Embedded React Console · PostgreSQL</span>
          </div>
          <div className={styles.nodeGrid3}>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "Console & 供应管理" : "Console and provider management"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "内嵌 React + Vite 管理后台，完成管理员初始化、供应商采购额度、模型报价、Lyra 定义版本与日月账单查询。"
                  : "Embedded React + Vite admin console for first-admin setup, provider procurement ledger, offers, Lyra versions, and billing."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "PostgreSQL 权威账本" : "PostgreSQL ledger"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "唯一 Schema（001_schema.sql 及 003–012 增量迁移）集中管理成员、固定 Key、供应商余额与 usage_records 结算。"
                  : "Single authoritative schema storing members, fixed keys, provider credits, Lyra versions, and settled usage_records."}
              </p>
            </div>
            <div className={styles.nodeBox}>
              <p className={styles.nodeTitle}>{zh ? "OIDC SSO & 平台集成 API" : "OIDC SSO and platform API"}</p>
              <p className={styles.nodeDesc}>
                {zh
                  ? "支持授权码 + PKCE S256 企业单点登录，以及由 X-Platform-Authorization 保护的幂等成员与凭据自动分配。"
                  : "OIDC Authorization Code + PKCE S256 SSO plus idempotent member and credential ensure endpoints under X-Platform-Authorization."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.loopBar}>
        <HardDrive size={15} className={styles.loopIcon} aria-hidden="true" />
        <span>
          {zh
            ? "边界声明：PostgreSQL、Redis、内部接口（18889）与指标端口（9090）仅限内网访问；Gateway 不使用本地持久 outbox，每次完成请求均等待同步结算确认。"
            : "Boundary rule: PostgreSQL, Redis, internal API (18889), and metrics (9090) stay private; the gateway waits for synchronous usage confirmation before returning success."}
        </span>
      </div>
    </figure>
  );
}

export function LyraOrchestrationFlowDiagram({ locale }: DiagramProps) {
  const zh = locale === "zh";
  const steps: StepItem[] = zh
    ? [
        {
          code: "01 / 鉴权与预留",
          title: "Key 校验与额度预留",
          desc: "校验 sk-lyra-... 对 lyra/<slug> 与底层供给的访问权限，核对美元上限与供应商正余额后发起预留。",
          tags: ["Redis Snapshot", "Reserve v2"],
        },
        {
          code: "02 / 编排模式分发",
          title: "Composition / Auto",
          desc: "Composition 并行调用最多 4 个候选并交由综合模型合成；Auto 依据保存时的可用供给与接口选路。",
          tags: ["Synthesizer", "Auto Router"],
          tone: "accent",
        },
        {
          code: "03 / 跨协议流式",
          title: "协议转换与 SSE 转发",
          desc: "支持 Chat Completions、Responses 与 Messages 调用，必要时实时将上游响应转译为客户端流式分片。",
          tags: ["Responses", "Messages", "SSE"],
        },
        {
          code: "04 / 同步幂等结算",
          title: "底层每次尝试单独结算",
          desc: "每次底层模型尝试均经 Gateway 同步写入 usage_records；流式请求暂留尾部帧确保用量入账无遗漏。",
          tags: ["usage_records", "Idempotent"],
          tone: "positive",
        },
        {
          code: "05 / 执行报告落盘",
          title: "lyra-data 汇总与重放",
          desc: "Lyra Engine 仅汇总执行报告并写入 LYRA_REPORT_OUTBOX_DIR，不二次扣费；重启后自动重放未送达报告。",
          tags: ["Outbox Replay", "Zero Double-Bill"],
        },
      ]
    : [
        {
          code: "01 / Auth & Reserve",
          title: "Key & Quota Reservation",
          desc: "Verifies sk-lyra-... access to both lyra/<slug> and underlying models, spend caps, and positive supplier balance.",
          tags: ["Redis Snapshot", "Reserve v2"],
        },
        {
          code: "02 / Mode Dispatch",
          title: "Composition / Auto",
          desc: "Composition dispatches up to 4 candidates into 1 synthesizer; Auto selects from the saved per-API supply snapshot.",
          tags: ["Synthesizer", "Auto Router"],
          tone: "accent",
        },
        {
          code: "03 / Stream Translation",
          title: "Cross-Protocol SSE",
          desc: "Handles Chat Completions, Responses, and Messages, translating supported text streams cleanly on the fly.",
          tags: ["Responses", "Messages", "SSE"],
        },
        {
          code: "04 / Sync Settlement",
          title: "Per-Attempt Billing",
          desc: "Every underlying model attempt settles synchronously into usage_records; streaming holds the tail frame until confirmed.",
          tags: ["usage_records", "Idempotent"],
          tone: "positive",
        },
        {
          code: "05 / Report Outbox",
          title: "lyra-data Replay",
          desc: "Engine execution reports aggregate metadata in LYRA_REPORT_OUTBOX_DIR without double-billing and replay across restarts.",
          tags: ["Outbox Replay", "Zero Double-Bill"],
        },
      ];

  return (
    <figure className={styles.diagram}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {zh ? "LYRA ENGINE · EXECUTION & SETTLEMENT" : "LYRA ENGINE · EXECUTION & SETTLEMENT"}
          </p>
          <p className={styles.title}>
            {zh
              ? "Lyra 模型调用、跨协议路由与无重复扣费结算链路"
              : "Lyra Model Execution, Cross-Protocol Routing, and Zero-Double-Bill Settlement"}
          </p>
          <p className={styles.subtitle}>
            {zh
              ? "独立 Engine 负责多模型编排与执行报告持久化，所有真实上游调用统一经由 Gateway 完成预留与结算。"
              : "The standalone Engine handles composition, routing, and report persistence while every real upstream attempt settles through the Gateway."}
          </p>
        </div>
      </div>

      <div className={styles.flowRow}>
        {steps.map((step) => (
          <div
            key={step.code}
            className={`${styles.stepCard} ${
              step.tone === "accent"
                ? styles.stepCardAccent
                : step.tone === "positive"
                  ? styles.stepCardPositive
                  : ""
            }`}
          >
            <span
              className={`${styles.stepBadge} ${
                step.tone === "positive" ? styles.stepBadgePositive : ""
              }`}
            >
              {step.tone === "positive" ? (
                <CheckCircle2 size={13} aria-hidden="true" />
              ) : (
                <Workflow size={13} aria-hidden="true" />
              )}
              {step.code}
            </span>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.desc}</p>
            <div className={styles.stepTags}>
              {step.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.loopBar}>
        <KeyRound size={15} className={styles.loopIcon} aria-hidden="true" />
        <span>
          {zh
            ? "能力约束：Responses 组合模式不启用函数工具；请求体携带 lyra.hard_cost_cap_usd 会直接拒绝（请使用成员或 API Key 花费上限）。"
            : "Protocol constraint: Responses Composition disallows function tools, and requests with lyra.hard_cost_cap_usd are rejected (use Member or API Key spend caps instead)."}
        </span>
      </div>
    </figure>
  );
}
