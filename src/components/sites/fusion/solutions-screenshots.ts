import type { Locale } from "@/lib/i18n";
import type { RoleSlug } from "./solutions-data";

export type ConsoleScreenshotId =
  | "knowledge-base"
  | "employee-create-mode"
  | "employee-create-form"
  | "employees-config"
  | "console-overview"
  | "automations-flows"
  | "marketplace-assets"
  | "inbox-management"
  | "tasks-list"
  | "task-flow-editor"
  | "connectors-auth"
  | "dev-machine"
  | "team-settings";

export type ConsoleCalloutItem = {
  step: string;
  title: string;
  detail: string;
};

export type ConsoleVisualScreen = {
  id: string;
  tabLabel: string;
  screenshot: ConsoleScreenshotId;
  moduleBadge: string;
  alt: string;
  caption: string;
  callouts: ConsoleCalloutItem[];
};

const SOLUTION_CAPTURE_IDS = new Set<ConsoleScreenshotId>([
  "employee-create-mode",
  "employee-create-form",
]);

/** Resolve public PNG path for bilingual SkyMythos Web Console annotated captures. */
export function resolveConsoleScreenshotSrc(
  screenshot: ConsoleScreenshotId,
  locale: Locale,
): string {
  if (SOLUTION_CAPTURE_IDS.has(screenshot)) {
    return `/sites/fusion/solutions/${locale}/${screenshot}.png`;
  }
  return `/sites/fusion/docs/${locale}/${screenshot}.png`;
}

function buildPresetScreen(
  id: string,
  tabLabel: string,
  screenshot: ConsoleScreenshotId,
  locale: Locale,
  overrides: {
    moduleBadge: string;
    caption: string;
    alt?: string;
    callouts?: ConsoleCalloutItem[];
  },
): ConsoleVisualScreen {
  const zh = locale === "zh";
  const defaults: Record<
    ConsoleScreenshotId,
    { alt: string; callouts: ConsoleCalloutItem[] }
  > = {
    "knowledge-base": {
      alt: zh
        ? "SkyMythos 控制台 Knowledge 知识库管理界面与新建/检索/发布入口标注图"
        : "SkyMythos Console Knowledge Base screen highlighting scopes, creation, and published releases",
      callouts: zh
        ? [
            {
              step: "1",
              title: "知识范围与同步导航",
              detail: "左侧按「工作区 / 公开」隔离权限，或从「知识库同步」受控拉取授权飞书文档。",
            },
            {
              step: "2",
              title: "新建知识库与检索测试",
              detail: "点击右上角「新建知识库」上传制度并发布新版本，再用「检索知识内容」验证原文命中。",
            },
            {
              step: "3",
              title: "已发布知识库列表",
              detail: "确认文档状态为已发布、已索引且版本号清晰，数字员工即可按权限范围引用。",
            },
          ]
        : [
            {
              step: "1",
              title: "Scopes, Sync & Quality Nav",
              detail: "Filter Workspace vs. Public KBs or open Knowledge Sync for authorized Lark/Feishu imports.",
            },
            {
              step: "2",
              title: "New Knowledge Base & Retrieval Test",
              detail: "Click New Knowledge Base to upload docs, publish a release, and test verbatim chunk hits.",
            },
            {
              step: "3",
              title: "Published Knowledge Bases",
              detail: "Verify published revisions and indexed status before linking employees or prompts.",
            },
          ],
    },
    "employee-create-mode": {
      alt: zh
        ? "SkyMythos 控制台 Employees 点击 + 创建员工后的两种创建方式选择界面"
        : "SkyMythos Console Employees creation Stage 1 screen switching between Assistant and Form creation",
      callouts: zh
        ? [
            {
              step: "1",
              title: "切换创建方式胶囊",
              detail: "支持先用「Assistant 对话创建」生成可编辑草稿，或直接切至「表单自己创建」。",
            },
            {
              step: "2",
              title: "自然语言描述岗位目标",
              detail: "输入岗位职责、必查知识库、协作规则与人工审批红线，助手自动装配结构化草稿。",
            },
            {
              step: "3",
              title: "快捷建议模板",
              detail: "点击下方示例芯片一键带入起始指令，适合首次快速上手。",
            },
          ]
        : [
            {
              step: "1",
              title: "Switch Creation Mode",
              detail: "Toggle between Create with Assistant for guided drafting or Create with form directly.",
            },
            {
              step: "2",
              title: "Describe Responsibilities & Guardrails",
              detail: "Enter target workflow, required KBs, and sign-off boundaries to auto-generate an editable draft.",
            },
            {
              step: "3",
              title: "One-Click Starter Chips",
              detail: "Load a pre-structured employee pattern immediately when getting started.",
            },
          ],
    },
    "employee-create-form": {
      alt: zh
        ? "SkyMythos 控制台创建数字员工三步表单向导：1 教它做事 → 2 接入系统 → 3 验收"
        : "SkyMythos Console three-step Create Employee wizard: Teach it, Connect systems, Review",
      callouts: zh
        ? [
            {
              step: "1",
              title: "三步创建流程条",
              detail: "顶部清晰标出「1 教它做事 → 2 接入系统 → 3 验收（可选）」标准创建路径。",
            },
            {
              step: "2",
              title: "填写员工名称与负责的工作",
              detail: "用团队能看懂的岗位命名并写明职责摘要，方便成员在协作与 @ 召唤时选用。",
            },
            {
              step: "3",
              title: "粘贴角色 Prompt 与绑定 Skills",
              detail: "填入五段式岗位指令，在「做事方法 · Skills」选择规范或点「+ 编写新 Skill」沉淀规则。",
            },
            {
              step: "4",
              title: "选定模型并进入下一步",
              detail: "选择「使用模型」后点「下一步，选择 MCP」按最小权限勾选工具，随后「试做一次」并「完成创建」。",
            },
          ]
        : [
            {
              step: "1",
              title: "3-Step Creation Wizard",
              detail: "Follow Teach it → Connect systems → Review (Optional) to publish a ready-to-use AI Employee.",
            },
            {
              step: "2",
              title: "Employee Name & Responsibility",
              detail: "Name the specialist clearly so teammates recognize its scope during collaboration and @mentions.",
            },
            {
              step: "3",
              title: "Role Prompt & Working Methods · Skills",
              detail: "Paste the 5-part Role Prompt and attach Skills (or click + Write a new Skill for deterministic rules).",
            },
            {
              step: "4",
              title: "Model & Next: Choose MCP",
              detail: "Pick the Model, click Next: choose MCP to wire least-privilege tools, optionally run a trial, and click Create.",
            },
          ],
    },
    "employees-config": {
      alt: zh
        ? "SkyMythos 控制台 Employees 已雇佣数字员工详情与开始协作、训练入口标注图"
        : "SkyMythos Console Employees detail view showing Hired list, Start collaborating, and role configuration",
      callouts: zh
        ? [
            {
              step: "1",
              title: "已雇佣列表与 + 创建员工",
              detail: "左侧「已雇佣」查看全部分工明确的专员；点击下方「+ 创建员工」新增岗位。",
            },
            {
              step: "2",
              title: "右上角点击「开始协作」",
              detail: "一键带着该员工的角色 Prompt、关联 Skills 与 MCP 工具直接开启对应 SkyBot 对话。",
            },
            {
              step: "3",
              title: "职责指令、Skills 与模型微调",
              detail: "随时查看或修改角色指令与能力绑定；跑出满意结果后可进「3 训练」沉淀团队经验。",
            },
          ]
        : [
            {
              step: "1",
              title: "Hired Specialists & + Create Employee",
              detail: "Select a specialist in the Hired list or click + Create employee in the left rail.",
            },
            {
              step: "2",
              title: "Click Start Collaborating",
              detail: "Opens a focused SkyBot thread pre-bound with this employee's Role Prompt, Skills, and MCP tools.",
            },
            {
              step: "3",
              title: "Prompt, Skills & Training Tabs",
              detail: "Refine instructions here or open step 3 Train to turn verified collaboration feedback into rules.",
            },
          ],
    },
    "console-overview": {
      alt: zh
        ? "SkyMythos 控制台 SkyBot 对话、Projects 项目与目标输入框界面标注图"
        : "SkyMythos Console SkyBot conversation, Projects sidebar, and Goal Composer view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "工作空间与主导航",
              detail: "在左侧查看当前工作空间，并切换 SkyBot、数字员工、自动化、知识库和能力市场。",
            },
            {
              step: "2",
              title: "左侧会话与 Projects 项目目录",
              detail: "展开或点「Projects」建岗位共享项目（如招聘批次、季度盘点），保留持久化文件上下文。",
            },
            {
              step: "3",
              title: "目标输入框与文件上传",
              detail: "点「+」上传脱敏 CSV/简历包，输入 / 引用 Skill 或 MCP，发送四要素任务指令。",
            },
            {
              step: "4",
              title: "协作、工作区与项目记忆",
              detail: "随时查看当前项目记忆、工作区产物目录与运行实况，在同一会话原地追问微调。",
            },
          ]
        : [
            {
              step: "1",
              title: "Workspace & Main Navigation",
              detail: "Use the left navigation to view the active workspace and open SkyBot, Employees, Automation, Knowledge, or Marketplace.",
            },
            {
              step: "2",
              title: "Conversations & Projects Rail",
              detail: "Create persistent Projects (such as a hiring batch or quarterly close) to share context and files.",
            },
            {
              step: "3",
              title: "Goal Composer & File Attach",
              detail: "Upload sanitized files via +, type / to reference Skills or MCP tools, and send your 4-part prompt.",
            },
            {
              step: "4",
              title: "Collaborate, Workspace & Memory",
              detail: "Inspect project artifacts, AGENTS.md memory, and live runtime execution; refine results in-thread.",
            },
          ],
    },
    "automations-flows": {
      alt: zh
        ? "SkyMythos 控制台自动化（Automations）定时与事件触发流程界面标注图"
        : "SkyMythos Console Automation scheduled and event-driven workflow view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "自动化与运行轨迹导航",
              detail: "统一切换 Managed Agents / Sessions、Automation（Automations / 轨迹）、统一用量与共享沙箱环境。",
            },
            {
              step: "2",
              title: "点击「新建流程」",
              detail: "配置周期调度（Cron）或 Webhook 触发条件，绑定已训练好的数字员工及输入模板。",
            },
            {
              step: "3",
              title: "定时与事件触发流程列表",
              detail: "查看流程的运行状态、启动方式、最近运行和成功率。",
            },
          ]
        : [
            {
              step: "1",
              title: "Automation & Traces Navigation",
              detail: "Switch across Managed Agents & Sessions, Automation Flows & Traces, Observe Usage, and Shared resources.",
            },
            {
              step: "2",
              title: "Click New Flow",
              detail: "Attach your trained AI Employee to a cron schedule or webhook event with explicit prompt templates.",
            },
            {
              step: "3",
              title: "Scheduled & Event-Triggered Flows",
              detail: "Review each flow’s status, trigger, latest run, and success rate.",
            },
          ],
    },
    "marketplace-assets": {
      alt: zh
        ? "SkyMythos 控制台 Marketplace 能力市场 Skill 与 MCP 资产创建标注图"
        : "SkyMythos Console Marketplace Skill and MCP asset management view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "四大可复用资产分类",
              detail: "左侧按 MCP / Skill / Task Flow / Task Node 分类管理部门级与全组织级能力资产。",
            },
            {
              step: "2",
              title: "搜索过滤与视图切换",
              detail: "按工作区、可见范围或关键词检索已有算薪口径、合规清单与外部只读工具。",
            },
            {
              step: "3",
              title: "点击「+ 新建 Skill」",
              detail: "把算薪复核公式、工单归类表或代码规范写成可版本化 Skill，让多名员工固定引用。",
            },
            {
              step: "4",
              title: "资产版本与可见范围",
              detail: "发布「工作区」或「公开」版本后，既有任务锁定版本不会意外漂移。",
            },
          ]
        : [
            {
              step: "1",
              title: "Four Reusable Asset Categories",
              detail: "Browse MCP connectors, Skills, Task Flows, and WorkNodes governed by workspace or public scope.",
            },
            {
              step: "2",
              title: "Search & Scope Filters",
              detail: "Locate approved payroll skills, compliance checklists, or read-only integrations quickly.",
            },
            {
              step: "3",
              title: "Click + New Skill",
              detail: "Package formulas, rubrics, or audit checks into versioned Skills referenced consistently by employees.",
            },
            {
              step: "4",
              title: "Versioned Release & Visibility",
              detail: "Publish to Workspace or Public scope; pinned employee or task versions remain deterministic.",
            },
          ],
    },
    "inbox-management": {
      alt: zh
        ? "SkyMythos 控制台 InBox 收件箱待人工审批、待回答与待验收界面标注图"
        : "SkyMythos Console InBox unified human-in-the-loop approvals, questions, and reviews view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "待办分类精准筛选",
              detail: "左侧按「待我处理 / 待回答 / 待授权 / 待验收 / 我在跟进」隔离所有需人工介入事项。",
            },
            {
              step: "2",
              title: "来源与关键词定位",
              detail: "快速定位来自 SkyBot 提问、知识发布提案或外部只读/写操作授权请求。",
            },
            {
              step: "3",
              title: "核对出处并人工签批",
              detail: "点开事项核查证据摘要与引用版本原文；重要文书外发、Offer 与发薪放行必须人工确认。",
            },
          ]
        : [
            {
              step: "1",
              title: "Actionable Category Filters",
              detail: "Filter items awaiting your answers, authorizations, and delivery sign-offs, or view Following.",
            },
            {
              step: "2",
              title: "Search & Source Filters",
              detail: "Isolate requests from SkyBot sessions, KB release proposals, or scheduled workflow runs.",
            },
            {
              step: "3",
              title: "Review Evidence & Approve",
              detail: "Verify source citations and evidence before approving external writes, offers, or payouts.",
            },
          ],
    },
    "tasks-list": {
      alt: zh
        ? "SkyMythos 控制台 SkyBot 切换至任务列表与 新建任务界面标注图"
        : "SkyMythos Console Tasks list and New Task engineering delivery view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "SkyBot 任务入口",
              detail: "从 SkyBot 左侧栏选择「任务」，查看任务列表和流程模板。",
            },
            {
              step: "2",
              title: "点击右上角「新建任务」",
              detail: "绑定仓库、基线分支（如 dev / main）、Task Flow 模板与任务需求说明。",
            },
            {
              step: "3",
              title: "阶段门禁与交付分支",
              detail: "跟踪隔离分支生成、Unit Gate 单测结果与代码审查证据，人工确认后合并 PR。",
            },
          ]
        : [
            {
              step: "1",
              title: "Open Tasks in SkyBot",
              detail: "Select Tasks in the SkyBot sidebar to view tasks and flow templates.",
            },
            {
              step: "2",
              title: "Click New Task",
              detail: "Bind target repository, base branch (dev/main), Task Flow template, and TaskSpec requirements.",
            },
            {
              step: "3",
              title: "Deterministic Gates & Diff Branch",
              detail: "Inspect sandboxed branch output, Unit Gate test logs, and diffs prior to manual PR merge.",
            },
          ],
    },
    "task-flow-editor": {
      alt: zh
        ? "SkyMythos 控制台 Task Flow 研发流程编排与可复用节点库界面标注图"
        : "SkyMythos Console Task Flow orchestration and reusable WorkNode library view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "流程编排与节点库切换",
              detail: "切换管理多阶段 Task Flow 模板或单一标准化 WorkNode 节点定义。",
            },
            {
              step: "2",
              title: "新建 Flow 模板",
              detail: "按团队工程规范编排「需求理解 → 代码实现 → 单测门禁 → 安全复审」流程链。",
            },
            {
              step: "3",
              title: "已发布版本与一键发起任务",
              detail: "发布受控版本后，研发直接选用该模板发起任务，保证全队交付质量基线一致。",
            },
          ]
        : [
            {
              step: "1",
              title: "Flows & Reusable Nodes Tabs",
              detail: "Manage multi-stage Task Flow templates alongside reusable WorkNode building blocks.",
            },
            {
              step: "2",
              title: "Create Flow Template",
              detail: "Wire sequential stages such as Understand → Implement → Unit Gate → Security Review.",
            },
            {
              step: "3",
              title: "Published Versions & Launch Task",
              detail: "Publish immutable flow releases so engineers launch repeatable, audited delivery runs.",
            },
          ],
    },
    "connectors-auth": {
      alt: zh
        ? "SkyMythos 控制台 Connectors Git 与企业应用授权及个人凭据管理标注图"
        : "SkyMythos Console Connectors OAuth, Git tokens, and personal MCP credentials view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "授权状态筛选页签",
              detail: "区分已授权、待补充或需重新授权的企业连接器与 Git 服务。",
            },
            {
              step: "2",
              title: "前往 Marketplace 关联 MCP",
              detail: "从能力市场引入新系统连接后，返回此处完成当前登录成员的独立 OAuth / Token 绑定。",
            },
            {
              step: "3",
              title: "个人凭据隔离列表",
              detail: "遵循谁使用、谁授权原则，共享数字员工定义绝不泄漏管理员或同事个人凭据。",
            },
          ]
        : [
            {
              step: "1",
              title: "Authorization Status Filters",
              detail: "Inspect connected, pending, or expired enterprise connectors and Git providers.",
            },
            {
              step: "2",
              title: "Link Marketplace MCPs",
              detail: "Authorize personal credentials for MCP tools discovered in Marketplace.",
            },
            {
              step: "3",
              title: "Per-User Credential Isolation",
              detail: "Every member authenticates under their own tokens; shared AI Employees never expose personal secrets.",
            },
          ],
    },
    "dev-machine": {
      alt: zh
        ? "SkyMythos 控制台个人云电脑（Cloud Computer）、遥测趋势与托管服务健康标注图"
        : "SkyMythos Console Cloud Computer, resource telemetry, and managed services health view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "个人云电脑状态与资源趋势",
              detail: "查看个人云电脑的运行状态、CPU、内存与持久化云盘。",
            },
            {
              step: "2",
              title: "发起会话与 WebTerminal",
              detail: "从云电脑发起会话或打开 WebTerminal。",
            },
            {
              step: "3",
              title: "托管服务健康监测",
              detail: "实时查看 Workspace API 与 Terminal 等核心运行协议健康状态。",
            },
          ]
        : [
            {
              step: "1",
              title: "Cloud Computer & Resource Trends",
              detail: "Review instance status, CPU and memory trends, and persistent disk usage.",
            },
            {
              step: "2",
              title: "Start Session & WebTerminal",
              detail: "Start a session in this environment or open WebTerminal.",
            },
            {
              step: "3",
              title: "Managed Services Health",
              detail: "Inspect live health probes for Workspace API and Web Terminal endpoints.",
            },
          ],
    },
    "team-settings": {
      alt: zh
        ? "SkyMythos 控制台工作空间设置、成员目录、用量配额与治理界面标注图"
        : "SkyMythos Console Workspace Settings, members, usage, cost analysis, and policies view",
      callouts: zh
        ? [
            {
              step: "1",
              title: "成员、用量、成本与配额导航",
              detail: "集中管控工作空间成员角色、模型配额上限、成本分析与数据保留策略。",
            },
            {
              step: "2",
              title: "工作空间名称与基本信息",
              detail: "在基本信息表单中维护工作空间名称与描述。",
            },
            {
              step: "3",
              title: "保存工作空间设置",
              detail: "点击「保存设置」应用基本信息更改。",
            },
          ]
        : [
            {
              step: "1",
              title: "Members, Usage, Cost & Quotas",
              detail: "Administer workspace roles, token quotas, cost tracking, and audit policies.",
            },
            {
              step: "2",
              title: "Workspace Name & Details",
              detail: "Edit the workspace name and description in the basic information form.",
            },
            {
              step: "3",
              title: "Save Workspace Settings",
              detail: "Click Save Settings to apply changes to the workspace details.",
            },
          ],
    },
  };

  const base = defaults[screenshot];
  return {
    id,
    tabLabel,
    screenshot,
    moduleBadge: overrides.moduleBadge,
    alt: overrides.alt ?? base.alt,
    caption: overrides.caption,
    callouts: overrides.callouts ?? base.callouts,
  };
}

/**
 * Role-level Console visual screenshots shown in #platform-guide (all 8 roles × 4 steps).
 */
export function getRoleStepScreens(
  role: RoleSlug,
  stepIndex: number,
  locale: Locale,
): ConsoleVisualScreen[] {
  const zh = locale === "zh";

  if (role === "engineering") {
    if (stepIndex === 0) {
      return [
        buildPresetScreen("eng-step1-conn", zh ? "连接个人 Git" : "Bind Git Token", "connectors-auth", locale, {
          moduleBadge: zh ? "环境 → 连接器（Connectors）" : "Environment → Connectors",
          caption: zh
            ? "在连接器页面绑定本人 Git OAuth / PAT，并用本人权限访问授权代码库。"
            : "Authorize personal Git tokens in Connectors so tasks run under your repository permissions.",
        }),
        buildPresetScreen("eng-step1-kb", zh ? "发布工程规范库" : "Publish Eng KB", "knowledge-base", locale, {
          moduleBadge: zh ? "左侧导航：Knowledge → 新建知识库" : "Left navigation: Knowledge → New KB",
          caption: zh
            ? "将错误码规范、架构 ADR 与安全基线发布到工程知识库并完成检索验证。"
            : "Publish API error conventions, ADRs, and security rules in Knowledge for cited code review.",
        }),
      ];
    }
    if (stepIndex === 1) {
      return [
        buildPresetScreen("eng-step2-flow", zh ? "编排 Task Flow" : "Configure Flow", "task-flow-editor", locale, {
          moduleBadge: zh ? "左侧导航：SkyBot → 任务 → Task Flow" : "Left navigation: SkyBot → Tasks → Task Flow",
          caption: zh
            ? "选用或新建标准研发 Flow（需求理解 → 实现 → Unit Gate 门禁），固定全队交付基线。"
            : "Select or author a Task Flow (Understand → Implement → Unit Gate) to standardize delivery.",
        }),
        buildPresetScreen("eng-step2-mkt", zh ? "编写审查 Skill" : "Author Review Skill", "marketplace-assets", locale, {
          moduleBadge: zh ? "左侧导航：Marketplace → Skill → + 新建 Skill" : "Left navigation: Marketplace → Skill → + New Skill",
          caption: zh
            ? "把安全边界、空值检查与架构约束写进 Skill，供研发任务和复查助手稳定引用。"
            : "Package security and review rules as versioned Skills inside Marketplace.",
        }),
      ];
    }
    if (stepIndex === 2) {
      return [
        buildPresetScreen("eng-step3-task", zh ? "发起研发任务" : "Launch New Task", "tasks-list", locale, {
          moduleBadge: zh ? "左侧导航：SkyBot → 左侧「任务」→ 新建任务" : "Left navigation: SkyBot → Tasks → New Task",
          caption: zh
            ? "无需先建数字员工：直接在 SkyBot「任务」视图点「新建任务」，绑定仓库、基线分支与 Flow。"
            : "No employee needed upfront: switch SkyBot to Tasks, click New Task, and bind repo + branch + Flow.",
        }),
        buildPresetScreen("eng-step3-dev", zh ? "个人云电脑与隔离沙箱" : "Cloud Computer & Sandbox", "dev-machine", locale, {
          moduleBadge: zh ? "云电脑（Cloud Computer）· 本机连接器" : "Cloud Computer & Local Connector",
          caption: zh
            ? "每个任务在隔离沙箱中生成独立 `fusion/*` 分支并运行单元测试，日常调试可使用个人云电脑与本机连接器。"
            : "Tasks execute in isolated sandboxes on `fusion/*` branches while Cloud Computer and Local Connector power daily debugging.",
        }),
      ];
    }
    return [
      buildPresetScreen("eng-step4-inbox", zh ? "验收门禁与合并" : "Review & Merge", "inbox-management", locale, {
        moduleBadge: zh ? "左侧导航：InBox → 待验收" : "Left navigation: InBox → Pending Review",
        caption: zh
          ? "核对 Unit Gate 退出码与完整 Git Diff；生产合并与发布由工程师最终审阅签发。"
          : "Inspect Unit Gate exit codes and full Git Diff in InBox before engineers manually merge PRs.",
      }),
    ];
  }

  if (role === "it-admin") {
    if (stepIndex === 0) {
      return [
        buildPresetScreen("it-step1-ws", zh ? "工作空间与配额基线" : "Workspace Policies", "team-settings", locale, {
          moduleBadge: zh ? "工作空间设置 · 成员与配额策略" : "Workspace Settings · Members & Quotas",
          caption: zh
            ? "配置部门级工作空间、默认模型网关与智能审批上限，建立安全治理基线。"
            : "Configure isolated department workspaces, model quotas, and default approval ceilings.",
        }),
      ];
    }
    if (stepIndex === 1) {
      return [
        buildPresetScreen("it-step2-conn", zh ? "企业连接器鉴权" : "Enterprise Connectors", "connectors-auth", locale, {
          moduleBadge: zh ? "环境 → Connectors & 个人凭据" : "Environment → Connectors",
          caption: zh
            ? "统一接入飞书/Lark、Git 与统一网关，按登录成员各自完成授权隔离，绝不混用凭据。"
            : "Enable Git and Lark/Feishu connectors while enforcing per-user credential isolation.",
        }),
      ];
    }
    if (stepIndex === 2) {
      return [
        buildPresetScreen("it-step3-emp", zh ? "创建 IT 治理助手" : "Create Governance Employee", "employee-create-form", locale, {
          moduleBadge: zh ? "顶部导航：Employees → + 创建员工 → 表单自己创建" : "Top bar: Employees → + Create employee",
          caption: zh
            ? "在管理员空间创建只读审计助手，在「1 教它做事」限定只输出差异表、禁止自动删账号。"
            : "Create a read-only IT Audit Advisor in the Admin Workspace, forbidding automated account removal.",
        }),
        buildPresetScreen("it-step3-mkt", zh ? "管控公共能力市场" : "Govern Marketplace", "marketplace-assets", locale, {
          moduleBadge: zh ? "左侧导航：Marketplace → 工作区 / 公开资产" : "Left navigation: Marketplace",
          caption: zh
            ? "审核团队发布的 MCP 与 Skill 可见范围，保障内部系统仅按最小权限开放。"
            : "Audit Workspace vs. Public visibility for organization MCP integrations and Skills.",
        }),
      ];
    }
    return [
      buildPresetScreen("it-step4-inbox", zh ? "手工批准高危变更" : "Manual High-Risk Sign-Off", "inbox-management", locale, {
        moduleBadge: zh ? "左侧导航：InBox → 待授权" : "Left navigation: InBox → Authorizations",
        caption: zh
          ? "离职账号冻结、席位回收与外部写操作均停在 InBox，由管理员复核后手工执行。"
          : "All offboarding revocations, seat removals, and write operations halt for explicit admin action.",
      }),
    ];
  }

  // Standard 4-step visual pattern customized per business role (HR, Finance, Sales, Legal, Operations, Product)
  const roleLabelMap: Record<RoleSlug, { zhWs: string; enWs: string; zhEmp: string; enEmp: string }> = {
    hr: { zhWs: "HR 工作空间", enWs: "HR Workspace", zhEmp: "HR 员工关系顾问 / 算薪核对专员", enEmp: "HR Compliance Advisor / Payroll Auditor" },
    finance: { zhWs: "财务工作空间", enWs: "Finance Workspace", zhEmp: "财务对账专员 / 报销核查助手", enEmp: "Reconciliation Analyst / Expense Auditor" },
    sales: { zhWs: "销售与售前空间", enWs: "Sales Workspace", zhEmp: "售前标书响应助手 / 客户简报顾问", enEmp: "Presales RFP Advisor / Account Researcher" },
    legal: { zhWs: "法务工作空间", enWs: "Legal Workspace", zhEmp: "法务合规审查助手", enEmp: "Contract Review Counsel Assistant" },
    operations: { zhWs: "运营与客服空间", enWs: "Operations Workspace", zhEmp: "工单归因与简报专员", enEmp: "Ticket Triage & Digest Specialist" },
    product: { zhWs: "产品管理空间", enWs: "Product Workspace", zhEmp: "产品方案预检助手", enEmp: "Product Spec Reviewer" },
    engineering: { zhWs: "研发工程空间", enWs: "Engineering Workspace", zhEmp: "研发专员", enEmp: "Engineering Specialist" },
    "it-admin": { zhWs: "管理员空间", enWs: "Admin Workspace", zhEmp: "IT 审计助手", enEmp: "IT Audit Advisor" },
  };
  const rMeta = roleLabelMap[role];

  if (stepIndex === 0) {
    return [
      buildPresetScreen(`${role}-step1-kb`, zh ? "新建并发布知识库" : "Create & Publish KB", "knowledge-base", locale, {
        moduleBadge: zh
          ? `左侧选择工作空间「${rMeta.zhWs}」→ 知识库 → 新建知识库`
          : `Select ${rMeta.enWs} in the left navigation → Knowledge → New Knowledge Base`,
        caption: zh
          ? `在「${rMeta.zhWs}」按权限范围上传岗位制度、模板或同步授权飞书文档，点「发布新版本」并运行检索验证。`
          : `Inside ${rMeta.enWs}, create scoped Knowledge Bases, publish active revisions, and verify retrieval hits.`,
      }),
    ];
  }

  if (stepIndex === 1) {
    return [
      buildPresetScreen(`${role}-step2-form`, zh ? "三步表单创建员工" : "3-Step Employee Form", "employee-create-form", locale, {
        moduleBadge: zh
          ? "顶部导航「Employees」→ 左侧「+ 创建员工」→ 表单自己创建"
          : "Top bar: Employees → Left rail: + Create employee → Form",
        caption: zh
          ? `在「1 教它做事」填入「${rMeta.zhEmp}」名称、五段式角色 Prompt、关联 Skill 与使用模型，再点「下一步，选择 MCP」与「完成创建」。`
          : `Configure "${rMeta.enEmp}" in Step 1 Teach it (Name, Role Prompt, Skills, Model), attach MCPs in Step 2, optionally trial, and Create.`,
      }),
      buildPresetScreen(`${role}-step2-mode`, zh ? "或先与助手对话生成" : "Or Draft with Assistant", "employee-create-mode", locale, {
        moduleBadge: zh
          ? "顶部导航「Employees」→ 左侧「+ 创建员工」→ Assistant 对话创建"
          : "Top bar: Employees → + Create employee → Create with Assistant",
        caption: zh
          ? "也可先在「Assistant 对话创建」用自然语言描述职责与红线，自动生成员工草稿后再微调。"
          : "Prefer guided setup? Describe responsibilities in Create with Assistant to generate an editable draft first.",
      }),
    ];
  }

  if (stepIndex === 2) {
    if (role === "operations") {
      return [
        buildPresetScreen("ops-step3-auto", zh ? "在 Autopilot 周期跑批" : "Schedule in Autopilot", "automations-flows", locale, {
          moduleBadge: zh ? "左侧导航「自动化」→ Automations → 新建流程" : "Left navigation: Automation → Automations → New Flow",
          caption: zh
            ? "绑定已建好的工单归因员工，先用脱敏 CSV 在原位试运行验证标签命中，再开启每周定时汇总。"
            : "Attach your trained triage employee in Automation → Automations, run inline trials on sample CSVs, then schedule digests.",
        }),
        buildPresetScreen("ops-step3-skybot", zh ? "在 SkyBot 新建项目排查" : "Inspect CSV in SkyBot", "console-overview", locale, {
          moduleBadge: zh ? "左侧导航「SkyBot」→ Projects → 对话调用" : "Left navigation: SkyBot → Projects",
          caption: zh
            ? "在 SkyBot 建「客户原声」项目目录上传本周脱敏工单 CSV，直接提问并在原对话追问下钻。"
            : "Open a persistent SkyBot Project, attach sanitized ticket CSVs, and drill into root causes in-thread.",
        }),
      ];
    }
    if (role === "product") {
      return [
        buildPresetScreen("prod-step3-skybot", zh ? "在 SkyBot 新建版本项目" : "Summon in SkyBot Project", "console-overview", locale, {
          moduleBadge: zh ? "左侧导航「SkyBot」→ 左侧 Projects → 上传 PRD" : "Left navigation: SkyBot → Projects → Upload PRD",
          caption: zh
            ? "在 SkyBot 建版本 Project 上传需求初稿，对话召唤「产品方案预检助手」对照规范查遗漏。"
            : "Create a release Project in SkyBot, upload draft PRDs, and run your Product Spec Reviewer.",
        }),
        buildPresetScreen("prod-step3-task", zh ? "定稿直转研发 Tasks" : "Hand Off to Tasks", "tasks-list", locale, {
          moduleBadge: zh ? "左侧导航「SkyBot」→ 左侧「任务」→ 新建任务" : "Left navigation: SkyBot → Tasks → New Task",
          caption: zh
            ? "评审定稿后，直接在「任务」视图创建 TaskSpec 研发任务并绑定标准 Flow 交付分支。"
            : "Once signed off, convert specs directly into structured Tasks bound to engineering Flow templates.",
        }),
      ];
    }
    return [
      buildPresetScreen(`${role}-step3-collab`, zh ? "员工页点「开始协作」" : "Click Start Collaborating", "employees-config", locale, {
        moduleBadge: zh
          ? "左侧导航「Employees」→ 选中员工 → 右上角「开始协作」"
          : "Left navigation: Employees → Select Specialist → Start collaborating",
        caption: zh
          ? "在「已雇佣」找到创建好的数字员工，点击右上角「开始协作」立即携带规则进入工作会话；或切到「3 训练」沉淀改进。"
          : "Select your hired specialist and click Start collaborating to open a pre-configured session, or click Train later.",
      }),
      buildPresetScreen(`${role}-step3-skybot`, zh ? "或进 SkyBot 项目批量处理" : "Or Run in SkyBot Project", "console-overview", locale, {
        moduleBadge: zh
          ? "左侧导航「SkyBot」→ Projects / 对话框 + 上传材料"
          : "Left navigation: SkyBot → Projects & Goal Composer",
        caption: zh
          ? "需要持续挂载多份材料（如招标包、简历批次或对账表）时，在 SkyBot 新建 Project 上传文件并发送四要素指令。"
          : "For multi-file batches, create a persistent SkyBot Project, upload sanitized files, and run your 4-part prompt.",
      }),
      ...(role === "hr" || role === "finance"
        ? [
            buildPresetScreen(`${role}-step3-auto`, zh ? "定期报表切 Autopilot" : "Monthly Autopilot Flows", "automations-flows", locale, {
              moduleBadge: zh
                ? "左侧导航「自动化」→ Automations → 新建流程"
                : "Left navigation: Automation → Automations → New Flow",
              caption: zh
                ? "月度算薪核对或周期财务核查可直接接入 自动化 → Automations，先跑原位试运行核对差异。"
                : "Wire monthly payroll audits or reconciliation checks into Automation → Automations and validate inline first.",
            }),
          ]
        : []),
    ];
  }

  return [
    buildPresetScreen(`${role}-step4-inbox`, zh ? "InBox 审批与原文溯源" : "Review in InBox", "inbox-management", locale, {
      moduleBadge: zh ? "左侧导航「InBox」→ 待我处理 / 待授权 / 待验收" : "Left navigation: InBox → Pending Review",
      caption: zh
        ? "所有外部写操作、关键答复确认与定时产物都会汇入 InBox；先核对知识引用版本原文再由业务负责人签批。"
        : "Action proposals, clarification questions, and workflow deliverables queue in InBox for cited human sign-off.",
    }),
  ];
}

/**
 * Scenario-level 3-step visual Console walkthroughs shown inside each scenario's default workbench tab.
 */
export function getScenarioVisualScreens(
  scenarioId: string,
  locale: Locale,
): ConsoleVisualScreen[] {
  const zh = locale === "zh";

  const configs: Record<string, ConsoleVisualScreen[]> = {
    "compliance-doc": [
      buildPresetScreen("sc-prep", zh ? "① Knowledge 发布制度库" : "1. Publish HR Policy KB", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → HR 工作空间 → + 新建知识库 → 发布新版本" : "Knowledge → HR Workspace → New KB → Publish",
        caption: zh ? "先在 HR 工作空间新建并发布《员工手册》与《标准沟通模板库》，只对 HR 部门成员可见。" : "Publish Employee Handbook & Notice Templates scoped strictly to HR Workspace.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建 HR 合规顾问员工" : "2. Create Compliance Employee", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 表单自己创建 → 1 教它做事" : "Employees → + Create employee → Teach it",
        caption: zh ? "填写名称「HR 员工关系合规顾问」，在「角色 Prompt」粘贴五段式规范，点「下一步，选择 MCP」完成创建。" : "Name the advisor, paste the 5-part Role Prompt, attach policy citation Skills, and complete creation.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 点「开始协作」起草并验收" : "3. Start Collaborating & Review", "employees-config", locale, {
        moduleBadge: zh ? "Employees → 右上角「开始协作」→ SkyBot 上传脱敏事实" : "Employees → Start collaborating → SkyBot",
        caption: zh ? "在员工详情点「开始协作」，上传脱敏沟通纪要发送四要素提问，输出经法务与 HRBP 在 InBox 人工签批后方可用印外发。" : "Click Start collaborating, upload sanitized notes, and route draft notices to Counsel/HRBP for sign-off.",
      }),
    ],
    "offboarding-check": [
      buildPresetScreen("sc-prep", zh ? "① 发布离职与交接规范" : "1. Publish Offboarding Policies", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → HR 工作空间 → 发布《离职制度》《年假规则》" : "Knowledge → HR Workspace → Publish Rules",
        caption: zh ? "确保《员工离职管理办法》《年假折算规则》与各岗位交接清单均为已发布可检索状态。" : "Ensure offboarding policies, leave rules, and department handover checklists are published.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建人事办理核查助手" : "2. Create Checklist Employee", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 表单自己创建" : "Employees → + Create employee → Form",
        caption: zh ? "创建「人事办理核查助手」，在角色 Prompt 中强制未回传系统记录标为待确认、严禁代算赔偿。" : "Configure the Checklist Employee with strict missing-item flags and zero binding payout calculation.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 发起协作核对与人工审批" : "3. Run Audit & Human Sign-Off", "inbox-management", locale, {
        moduleBadge: zh ? "Employees「开始协作」产出 → InBox 与薪酬/IT 复核" : "Start collaborating → InBox Sign-Off",
        caption: zh ? "对照员工入转调离事实逐条生成归档/遗漏清单；最终证明开具与结算单由 HR 与财务人工复核批准。" : "Review missing items, IT clearance, and leave balances before HR/Finance issue final certificates.",
      }),
    ],
    "resume-screening": [
      buildPresetScreen("sc-prep", zh ? "① Knowledge 发布 JD 与评分表" : "1. Publish JD & Scoring Rubric", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → HR 空间 → 新建知识库（JD 与评分表）" : "Knowledge → HR Workspace → JD & Rubric",
        caption: zh ? "先把岗位职责、必选硬性门槛与加分项表发布到 Knowledge，避免筛选标准口径漂移。" : "Publish official JD and scoring rubrics in Knowledge so screening thresholds stay consistent.",
      }),
      buildPresetScreen("sc-create", zh ? "② SkyBot 建项目（可按需建专员）" : "2. Create SkyBot Hiring Project", "console-overview", locale, {
        moduleBadge: zh ? "SkyBot → 左侧 Projects 新建招聘批次 → + 上传简历包" : "SkyBot → Projects → Upload Batch",
        caption: zh ? "单批初筛无需先建员工，直接在 SkyBot 新建「Q4 研发招聘」Project 上传脱敏简历即可；长期复用再点「+ 创建员工」固化评分规范。" : "One-off batches run directly inside a SkyBot Project; create a reusable Screening Specialist for recurring hiring.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 对照原简历复核淘汰与保留项" : "3. Audit Ranked Candidate Table", "employees-config", locale, {
        moduleBadge: zh ? "Employees「开始协作」/ SkyBot 项目对话 → 输出评级与追问点" : "SkyBot Project Thread / Start collaborating",
        caption: zh ? "查看每份简历逐项得分与存疑点；AI 不做自动拒信决策，全部待面与不匹配名单由用人经理复核。" : "Inspect cited strengths and gaps; hiring managers manually confirm shortlists and rejections.",
      }),
    ],
    "interview-summary": [
      buildPresetScreen("sc-prep", zh ? "① 上传脱敏面试记录与胜任力表" : "1. Upload Notes & Competency Model", "console-overview", locale, {
        moduleBadge: zh ? "SkyBot → 打开招聘 Project → 上传结构化胜任力表与脱敏纪要" : "SkyBot → Hiring Project → Upload Notes",
        caption: zh ? "与简历初筛共用同一招聘 Project，保证前后轮候选人信息与评价维度上下文连续。" : "Keep candidate interviews in the same SkyBot Hiring Project as the original resume screen.",
      }),
      buildPresetScreen("sc-create", zh ? "② 在项目内协作或建评估专员" : "2. Configure Interview Assessor", "employee-create-mode", locale, {
        moduleBadge: zh ? "Employees → + 创建员工（或 Assistant 对话生成评估专员）" : "Employees → + Create employee (Optional)",
        caption: zh ? "若校招/社招高频使用统一评分表，可用「Assistant 对话创建」一键生成固定访谈评估专员。" : "Use Create with Assistant when multiple hiring panels share a unified competency template.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 原位追问核查分歧与定级把关" : "3. Resolve Panel Gaps in Thread", "inbox-management", locale, {
        moduleBadge: zh ? "SkyBot 对话区追问冲突依据 ｜ 录用定级交 InBox 人工审批" : "SkyBot Follow-Up ｜ Offer Approval in InBox",
        caption: zh ? "在原对话按某位面试官原话复核评分差异；最终是否录用与职级薪酬由面试委员会拍板。" : "Verify quoted panel evidence directly in-thread; compensation and offer decisions remain human.",
      }),
    ],
    "payroll-audit": [
      buildPresetScreen("sc-prep", zh ? "① Marketplace 编写算薪复核 Skill" : "1. Author Payroll Audit Skill", "marketplace-assets", locale, {
        moduleBadge: zh ? "Marketplace → 左侧 Skill → + 新建 Skill（算薪异常处理规范）" : "Marketplace → Skill → + New Skill",
        caption: zh ? "把出勤折算、加班费基数与异常阈值写为可版本化 Skill，确保每月复核逻辑确定且不漂移。" : "Version attendance proration and variance thresholds as a Marketplace Skill so monthly rules never drift.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建薪酬核对员工并绑定 Skill" : "2. Create Payroll Auditor", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 勾选算薪 Skill" : "Employees → + Create employee → Attach Skill",
        caption: zh ? "在「1 教它做事」勾选刚建好的算薪 Skill 与薪酬规则库，明确只生成标红异常表、不直接打款。" : "Bind the Payroll Skill and rules in Step 1 Teach it, strictly prohibiting automated payout triggers.",
      }),
      buildPresetScreen("sc-use", zh ? "③ Autopilot 原位试运行并放行" : "3. Inline Trial in Autopilot", "automations-flows", locale, {
        moduleBadge: zh ? "自动化 → Automations → 新建流程 → 原位试运行 → InBox 复核" : "Automation → Automations → New Flow → Inline Trial",
        caption: zh ? "用脱敏示例 CSV 跑通「原位试运行」，确认差异定位准确后用于发薪前终核，财务人工放行发薪。" : "Verify inline trial flagging on sanitized CSVs before final payroll runs and Finance disbursement sign-off.",
      }),
    ],
    "onboarding-qa": [
      buildPresetScreen("sc-prep", zh ? "① Knowledge 发布组织公开入职库" : "1. Publish Public Onboarding KB", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → 可见范围「组织公开」或飞书知识同步 → 发布新版本" : "Knowledge → Scope: Public / Lark Sync",
        caption: zh ? "把面向全员的新员工指南发布为组织公开版本（可配飞书 Docx URL 同步），确保引用永远指向最新版。" : "Publish handbook and IT setup guides as Public Knowledge releases (or synced from Lark/Feishu).",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建全员共享迎新答疑助手" : "2. Create Public Onboarding Advisor", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 设定组织公开可用" : "Employees → + Create employee",
        caption: zh ? "在「1 教它做事」写入只据已发布知识库答复、查无原文明确转 HR 人工接口人的铁律。" : "Enforce strict published-source-only answers and escalation paths to human HR owners.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 新员工自助发起「开始协作」" : "3. Self-Serve via Start Collaborating", "employees-config", locale, {
        moduleBadge: zh ? "Employees → 员工市场/已雇佣 → 开始协作（个人权限隔离）" : "Employees → Start collaborating",
        caption: zh ? "员工无需访问 HR 内部文档即可一键「开始协作」自助查询；权限外或特例审批人工处理。" : "New hires click Start collaborating for instant self-serve Q&A without exposing private HR files.",
      }),
    ],
    "channel-reconcile": [
      buildPresetScreen("sc-prep", zh ? "① 发布财务核算与对账规则库" : "1. Publish Accounting Policy KB", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → 财务空间 → + 新建知识库 → 发布新版本" : "Knowledge → Finance Workspace → New KB",
        caption: zh ? "发布《收入确认与对账差额归因规则》，明确价税、手续费及跨期边界。" : "Publish revenue recognition rules, fee netting thresholds, and cutoff boundaries.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建财务对账分析专员" : "2. Create Reconciliation Analyst", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 表单自己创建" : "Employees → + Create employee → Form",
        caption: zh ? "配置差异分层规则（待调账 / 待确认 / 正常跨期），严禁跳过复核直入总账。" : "Define variance classification rules and forbid unreviewed ERP journal entries.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 开始协作或在 Autopilot 核对" : "3. Collaborate or Automate in Autopilot", "automations-flows", locale, {
        moduleBadge: zh ? "Employees「开始协作」｜ 自动化 → Automations「新建流程」" : "Start collaborating ｜ Automation → Automations",
        caption: zh ? "上传渠道流水与 ERP 台账生成差异台账后，由总账会计人工复核入账。" : "Generate mismatch logs for Controller inspection before manual ERP posting.",
      }),
    ],
    "expense-check": [
      buildPresetScreen("sc-prep", zh ? "① 发布差旅报销标准与采购台账" : "1. Publish Expense Policy KB", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → 财务空间 → 发布差旅费用与采购制度" : "Knowledge → Finance Workspace → Policy KB",
        caption: zh ? "把职级差旅上限、发票合规要求与关联合同台账发布为可检索知识源。" : "Publish travel caps, receipt rules, and vendor contract ledgers in Knowledge.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建费用核查助手" : "2. Create Expense Audit Employee", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 1 教它做事" : "Employees → + Create employee → Teach it",
        caption: zh ? "编写仅输出超标/缺件疑点清单的核查 Prompt，不得代员工拒单或强制扣款。" : "Configure flagging rules in Role Prompt without automated claim rejection.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 上传报销批次生成初审意见" : "3. Audit Claim Batch & Approve", "employees-config", locale, {
        moduleBadge: zh ? "Employees → 开始协作 → 输出逐笔核查单 ｜ InBox 审批" : "Employees → Start collaborating → InBox",
        caption: zh ? "核查疑点附条款出处，最终是否批准与付款仍由财务主管人工把关。" : "Route flagged claims with clause citations to Finance reviewers in InBox.",
      }),
    ],
    "budget-variance": [
      buildPresetScreen("sc-prep", zh ? "① 在 SkyBot 建立 FP&A 分析项目" : "1. Create FP&A SkyBot Project", "console-overview", locale, {
        moduleBadge: zh ? "SkyBot → 左侧 Projects「预算复盘」→ + 上传 CSV" : "SkyBot → Projects → Upload Variance CSV",
        caption: zh ? "在 SkyBot 新建「预算执行复盘」Project 并上传脱敏月度对比表，保留历次归因上下文。" : "Upload monthly budget vs. actual CSVs inside a persistent FP&A SkyBot Project.",
      }),
      buildPresetScreen("sc-create", zh ? "② 沉淀为可复用 FP&A 分析专员" : "2. Create FP&A Analyst Employee", "employee-create-mode", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → Assistant 对话生成或从经验沉淀" : "Employees → + Create employee / Train",
        caption: zh ? "首月对话跑通口径后，再在 Employees 固化为专员或通过「3 训练」把管理层关心维度沉淀进 Prompt。" : "Validate your variance format in SkyBot first, then lock recurring rules into an AI Employee.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 接入 Autopilot 月度定时复盘" : "3. Schedule Monthly Review Brief", "automations-flows", locale, {
        moduleBadge: zh ? "自动化 → Automations → 新建流程 → 原位试运行" : "Automation → Automations → New Flow",
        caption: zh ? "定期生成带口径注释的预实对比摘要；经营调整决策与预算重分配由管理层拍板。" : "Produce structured monthly variance memos; leadership signs off budget reallocations.",
      }),
    ],
    "rfp-draft": [
      buildPresetScreen("sc-prep", zh ? "① Knowledge 同步产品能力库" : "1. Sync Product Capability KB", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → 知识库同步 / 发布《白皮书与标准参数》" : "Knowledge → Knowledge Sync → Publish",
        caption: zh ? "通过发布或知识同步确保所有参数与合规资质出处版本最新且准确。" : "Keep official specs and compliance disclosures indexed and versioned in Knowledge.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建售前标书响应助手" : "2. Create Presales RFP Advisor", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 严禁虚构未发布能力" : "Employees → + Create employee",
        caption: zh ? "在 Role Prompt 明确标注：未承诺功能标为「需产品/研发评审确认」，不得私自答应定制排期。" : "Forbid fabricating features or SLA promises; route gaps to Engineering/Product sign-off.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 在 SkyBot 标书项目协同应答" : "3. Run Inside Deal SkyBot Project", "console-overview", locale, {
        moduleBadge: zh ? "SkyBot → 新建招标 Project → 上传招标文件召唤助手" : "SkyBot → Deal Project → Upload RFP",
        caption: zh ? "上传招标需求逐条匹配应答并标红偏差项，报价、商务条款与盖章仍由团队人工终审。" : "Draft cited responses inside the deal Project; legal, pricing, and final submission remain human.",
      }),
    ],
    "account-brief": [
      buildPresetScreen("sc-prep", zh ? "① SkyBot 新建重点客户 Project" : "1. Create Account SkyBot Project", "console-overview", locale, {
        moduleBadge: zh ? "SkyBot → Projects（客户名称）→ 挂载行业与打单资料" : "SkyBot → Account Project → Attach Notes",
        caption: zh ? "在客户 Project 内沉淀会议纪要与公开资料，避免团队多人多轮重复贴上下文。" : "Store sanitized call notes and industry context inside one shared Account SkyBot Project.",
      }),
      buildPresetScreen("sc-create", zh ? "② 按需创建客户研究助手" : "2. Optional: Account Researcher", "employee-create-mode", locale, {
        moduleBadge: zh ? "Employees → + 创建员工（可选固定简报结构）" : "Employees → + Create employee (Optional)",
        caption: zh ? "也可直接在项目对话跑通，需要统一全销售团队「拜访一页纸」输出模板时再建专员。" : "Start directly in the Account Project; promote to a formal AI Employee for unified sales templates.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 生成一页纸并确认对外话术" : "3. Generate One-Pager Brief", "employees-config", locale, {
        moduleBadge: zh ? "SkyBot 客户 Project / Employees「开始协作」" : "SkyBot Project / Start collaborating",
        caption: zh ? "导出带依据来源标注的拜访准备清单，所有客户报价与商务承诺由销售人工确认。" : "Review sourced talking points and risk notes; AE approves external messaging and quotes.",
      }),
    ],
    "vendor-contract": [
      buildPresetScreen("sc-prep", zh ? "① 法务工作空间发布红线库" : "1. Publish Legal Playbook KB", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → 切至法务空间 → 发布《审核红线与标准模板》" : "Knowledge → Legal Workspace → Playbook",
        caption: zh ? "仅在法务工作空间可见范围内发布审查基准、责任上限规则与备选退让条款。" : "Publish contract review guardrails, fallback clauses, and indemnity baselines inside Legal scope.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建法务合规审查助手" : "2. Create Contract Counsel Employee", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 表单自己创建" : "Employees → + Create employee → Form",
        caption: zh ? "要求逐条比对来稿与标准红线差异并给出备选改写建议，严禁给出最终法律效力签批。" : "Configure clause-by-clause redline flagging with fallback wording and mandatory counsel review.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 开始协作审查并留痕审批" : "3. Start Collaborating & InBox Gate", "employees-config", locale, {
        moduleBadge: zh ? "Employees → 开始协作 → 上传合同草案比对" : "Employees → Start collaborating → Review",
        caption: zh ? "输出 P0/P1 风险标注表后，所有定稿、特批与用印流转仍由法务律师人工签批。" : "Inspect cited P0/P1 clause deviations before qualified legal counsel signs off.",
      }),
    ],
    "ticket-clustering": [
      buildPresetScreen("sc-prep", zh ? "① 发布客服指引并上传周工单" : "1. Publish Guide & Weekly CSV", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge（客服手册）+ SkyBot（上传脱敏工单 CSV）" : "Knowledge (Guide) + SkyBot (Sanitized CSV)",
        caption: zh ? "准备分类词典与本周脱敏工单导出 CSV，作为聚类的标准基线输入。" : "Publish service taxonomy in Knowledge and stage weekly sanitized ticket CSVs in SkyBot.",
      }),
      buildPresetScreen("sc-create", zh ? "② 沉淀聚类规范到员工 / Autopilot" : "2. Configure Triage Employee", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 ｜ 绑定固定分类规范 Skill" : "Employees → + Create employee + Skill",
        caption: zh ? "在「1 教它做事」固定每周 Top N 问题聚类结构并要求每类带真实工单号样本。" : "Require every cluster to carry representative ticket IDs so ops leads can spot-check.",
      }),
      buildPresetScreen("sc-use", zh ? "③ Autopilot 每周试运行与核验" : "3. Weekly Run in Autopilot", "automations-flows", locale, {
        moduleBadge: zh ? "自动化 → Automations → 新建流程｜InBox 核验简报" : "Automation → Automations → New Flow",
        caption: zh ? "试运行抽检工单编号无误后开启每周调度；产品排期与公告发布由运营团队人工批准。" : "Spot-check sample ticket IDs from inline trials before scheduling weekly digests.",
      }),
    ],
    "prd-boundary-check": [
      buildPresetScreen("sc-prep", zh ? "① 发布权限规范与历史决策库" : "1. Publish Architecture & ADR KBs", "knowledge-base", locale, {
        moduleBadge: zh ? "Knowledge → 发布《权限设计规范》与《历史决策归档》" : "Knowledge → Publish Specs & ADRs",
        caption: zh ? "把系统边界规范、跨端依赖及历史 ADR 归档发布为可检索基线库。" : "Publish system boundaries, permission models, and historical ADRs in Knowledge.",
      }),
      buildPresetScreen("sc-create", zh ? "② 创建产品方案预检助手" : "2. Create Product Spec Reviewer", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees → + 创建员工 → 表单自己创建" : "Employees → + Create employee → Form",
        caption: zh ? "配置专门扫描需求空洞、权责缺口与边界冲突的预检 Prompt，不自行改动产品目标。" : "Configure spec pre-checks for edge cases, permissions, and missing acceptance criteria.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 在 SkyBot 项目审阅并转研发 Tasks" : "3. Review in SkyBot & Hand Off", "console-overview", locale, {
        moduleBadge: zh ? "SkyBot 版本 Project → 对话召唤预检 ｜ 定稿转 Tasks" : "SkyBot Release Project → Handoff to Tasks",
        caption: zh ? "在版本 Project 内运行预检并就地补全异常分支，评审定稿后一键下发研发 TaskSpec。" : "Close gaps in the release Project thread before launching structured engineering Tasks.",
      }),
    ],
    "req-to-change": [
      buildPresetScreen("sc-prep", zh ? "① 连接 Git 与发布仓库工程 Skill" : "1. Connect Git & Publish Repo Skill", "connectors-auth", locale, {
        moduleBadge: zh ? "环境 → Connectors（绑定 Git）+ Marketplace（Skill）" : "Environment → Connectors (Git) + Marketplace",
        caption: zh ? "先在连接器授权本人 Git 凭据，并在能力市场发布仓库测试/单测规范 Skill。" : "Authorize your personal Git token in Connectors and publish deterministic repo Skills in Marketplace.",
      }),
      buildPresetScreen("sc-create", zh ? "② 无需先建员工，直建研发任务" : "2. Skip Employee → New Task", "tasks-list", locale, {
        moduleBadge: zh ? "SkyBot → 左侧选择「任务」→ 右上角「新建任务」" : "SkyBot → Tasks → New Task",
        caption: zh ? "标准工程流水线可直接切至「任务」点「新建任务」，绑定仓库、基线分支与 Task Flow。" : "Switch SkyBot to Tasks and click New Task to bind repo, base branch, and a Flow template.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 审阅门禁日志与 Diff 后手动合并" : "3. Inspect Unit Gate & Merge PR", "inbox-management", locale, {
        moduleBadge: zh ? "任务详情 / InBox 待验收（Unit Gate 日志 + Git Diff）" : "Task Detail / InBox Review",
        caption: zh ? "代码改动仅停留在隔离工作分支；工程师核查 Unit Gate 单测报告与 Diff 后再手工合并 PR。" : "Verify Unit Gate test exit logs and Git Diff in InBox prior to manual PR merge.",
      }),
    ],
    "pr-precheck": [
      buildPresetScreen("sc-prep", zh ? "① 发布复盘库与代码门禁 Skill" : "1. Publish Postmortems & Gate Skill", "marketplace-assets", locale, {
        moduleBadge: zh ? "Marketplace → Skill → + 新建 Skill（故障复盘检查清单）" : "Marketplace → Skill → + New Skill",
        caption: zh ? "把历史故障复盘条目、空指针/鉴权红线固化为可版本化审查 Skill。" : "Codify recurring postmortem checks and auth invariants into a versioned Marketplace Skill.",
      }),
      buildPresetScreen("sc-create", zh ? "② 编排进 Task Flow 审查节点" : "2. Wire Into Task Flow Review Node", "task-flow-editor", locale, {
        moduleBadge: zh ? "SkyBot → 任务 → Task Flow → 引用审查节点" : "SkyBot → Tasks → Task Flow",
        caption: zh ? "把构建好的 Skill 锁定进标准研发 Flow 节点或关联 Git 只读项目，无需反复手写提示词。" : "Lock the Skill into a Task Flow review node or repo-linked workspace for repeatable PR triage.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 排查定位风险点由工程师决断" : "3. Inspect Findings in Sandbox", "dev-machine", locale, {
        moduleBadge: zh ? "任务详情 / 云电脑日志定位风险行" : "Task Detail / Cloud Computer Diagnostics",
        caption: zh ? "审查结果附具体文件与行号疑点；最终缺陷定性与合入控制全权由值班研发掌握。" : "Inspect file/line risk notes inside sandbox telemetry; engineers hold merge authority.",
      }),
    ],
    "permission-audit": [
      buildPresetScreen("sc-prep", zh ? "① 团队设置核对成员与策略" : "1. Export Members & Policies", "team-settings", locale, {
        moduleBadge: zh ? "工作空间设置 · 成员目录与配额用量" : "Workspace Settings · Members & Usage",
        caption: zh ? "导出待盘点的组织成员清单、工作空间角色矩阵与系统用量配额摘要。" : "Gather member role rosters, workspace memberships, and quota telemetry from Settings.",
      }),
      buildPresetScreen("sc-create", zh ? "② 建只读 IT 权限审计助手" : "2. Create Read-Only Audit Employee", "employee-create-form", locale, {
        moduleBadge: zh ? "Employees（管理员空间）→ + 创建员工" : "Employees (Admin Workspace) → + Create",
        caption: zh ? "在「1 教它做事」严格限定只输出疑似超权或休眠异常账号差异表，严禁自动冻结或吊销。" : "Strictly limit the Audit Employee to generating anomaly tables with zero write/revoke rights.",
      }),
      buildPresetScreen("sc-use", zh ? "③ 管理员人工复核后执行回收" : "3. Manual Admin Revocation", "connectors-auth", locale, {
        moduleBadge: zh ? "InBox 待审批 → 管理连接器/成员凭据手工确认停用" : "InBox → Manual Connector / Seat Cleanup",
        caption: zh ? "所有休眠账号禁用、Token 回收与权限降级必须由 IT 管理员人工复核执行。" : "Admins manually execute account freezes, seat removals, and token rotations after review.",
      }),
    ],
  };

  return configs[scenarioId] ?? [];
}
