#!/usr/bin/env node
/**
 * 只读托管 ../skyloom-enterprises/components/console/web/dist，
 * 为产品文档采集 18 组中英双语真实产品功能截图，并按真实 DOM 几何坐标叠加高亮框、编号圆标与文字标注。
 */
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../..");
const harnessRoot = path.resolve(repoRoot, "../skyloom-enterprises");
const distDir = path.resolve(process.env.HARNESS_CONSOLE_DIST || path.join(harnessRoot, "components/console/web/dist"));
const outBase = path.join(repoRoot, "public/sites/fusion/docs");

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);

const WORKSPACE_ID = "ws-enterprise-prod";
const STAMP = "2026-11-26T09:30:00Z";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};

function buildFixtures(locale) {
  const zh = locale === "zh";
  const wsName = zh ? "产品与研发空间" : "Product & Engineering";
  const userName = zh ? "林枚" : "Alex Chen";
  const email = "alex.chen@skymythos-demo.internal";

  const identity = {
    userId: "user-alex-chen",
    displayName: userName,
    email,
    status: "active",
    isAdmin: false,
    isSystemAdmin: false,
    platformRole: "member",
    workspaceMemberships: [
      {
        workspaceId: WORKSPACE_ID,
        workspaceName: wsName,
        workspacePublic: false,
        role: "workspace_admin",
        organizationId: "org-skymythos",
      },
    ],
    organizations: [{ id: "org-skymythos", name: "SkyMythos Enterprise", slug: "skymythos" }],
    organizationMemberships: [{ organizationId: "org-skymythos", role: "admin" }],
  };

  const accountProfile = {
    userId: identity.userId,
    displayName: userName,
    title: zh ? "平台研发负责人" : "Staff Platform Engineer",
    department: zh ? "产品研发中心" : "Engineering",
    employeeId: "SM-1024",
    manager: "",
    timezone: "Asia/Shanghai",
    language: zh ? "zh-CN" : "en",
    theme: "light",
    taskNotifications: true,
    approvalNotifications: true,
    revision: 1,
    userRevision: 1,
    updatedAt: STAMP,
  };

  const projects = [
    {
      id: "proj-onboarding",
      userId: identity.userId,
      workspaceId: WORKSPACE_ID,
      name: zh ? "客户反馈归因专项" : "Customer Feedback Triage",
      rootPath: "/workspace/projects/feedback-triage",
      instructions: zh ? "汇总脱敏客户反馈并对照产品规范生成改进清单。" : "Triage customer feedback against published product specs.",
      revision: 1,
      status: "active",
      archived: false,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
    {
      id: "proj-api-hardening",
      userId: identity.userId,
      workspaceId: WORKSPACE_ID,
      name: zh ? "配置接口校验加固" : "Config API Validation",
      rootPath: "/workspace/projects/api-hardening",
      instructions: zh ? "完善保存接口空值校验与单元测试。" : "Harden input validation and unit test coverage.",
      revision: 1,
      status: "active",
      archived: false,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const conversations = [
    {
      id: "conv-feedback-01",
      conversationId: "conv-feedback-01",
      userId: identity.userId,
      workspaceId: WORKSPACE_ID,
      title: zh ? "本周客户反馈优先级归因" : "Weekly Feedback Triage Plan",
      type: "agent_session",
      conversationType: "agent_session",
      runtimeId: "codex",
      projectId: "proj-onboarding",
      projectRole: "main",
      runningTurnCount: 0,
      status: "idle",
      createdAt: STAMP,
      updatedAt: STAMP,
    },
    {
      id: "conv-quick-01",
      conversationId: "conv-quick-01",
      userId: identity.userId,
      workspaceId: WORKSPACE_ID,
      title: zh ? "OAuth 回调路径核对" : "Verify OAuth Callback Routes",
      type: "agent_session",
      conversationType: "agent_session",
      runtimeId: "codex",
      runningTurnCount: 0,
      status: "idle",
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const userPrompt = zh
    ? "请结合《产品规范与接入指南》知识库，梳理本周客户反馈中的 3 项优先改进建议，并标注需要人工确认的边界。"
    : "Summarize the top 3 priority improvements from this week's feedback using the Onboarding Guide knowledge base, and mark decisions needing human sign-off.";

  const assistantReply = zh
    ? "已检索已发布知识库《产品规范与接入指南》（v2.1），结合反馈导出文件整理如下：\n\n1. **首单四要素提示模板**：建议在任务创建页补充可一键代入的结构化模板。\n2. **知识发布与索引区分**：明确区分“保存草稿”“发布新版本”与“可检索”状态。\n3. **待人工确认边界**：以上 3 项建议尚未创建外部工单，请产品负责人确认优先级后再排期。"
    : "Retrieved published Knowledge Base **Onboarding Guide (v2.1)** and grouped this week's feedback:\n\n1. **Four-Part Task Template**: Provide a quick-insert template on the task creation drawer.\n2. **Draft vs. Indexed Clarity**: Surface Draft, Published, and Searchable states explicitly.\n3. **Human Confirmation Gate**: No external tickets were modified—awaiting product lead sign-off.";

  const conversationMessages = [
    {
      id: "msg-1",
      conversationId: "conv-feedback-01",
      role: "user",
      text: userPrompt,
      createdAt: STAMP,
    },
    {
      id: "msg-2",
      conversationId: "conv-feedback-01",
      role: "assistant",
      text: assistantReply,
      createdAt: STAMP,
    },
  ];

  const conversationEvents = [
    {
      eventId: "ev-1",
      turnId: "turn-1",
      type: "user_message",
      role: "user",
      content: userPrompt,
      createdAt: STAMP,
    },
    {
      eventId: "ev-2",
      turnId: "turn-1",
      type: "assistant_message",
      role: "assistant",
      content: assistantReply,
      createdAt: STAMP,
    },
  ];

  const tasks = [
    {
      taskId: "task-api-validation",
      id: "task-api-validation",
      workspaceId: WORKSPACE_ID,
      title: zh ? "为配置保存接口补充空名称校验与单测" : "Add empty-name validation & unit tests",
      status: "completed",
      branch: "fusion/task-api-validation",
      repositoryName: "skymythos/core-service",
      baseBranch: "main",
      flowName: "standard-engineering-flow",
      flowVersion: "1.2.0",
      createdAt: STAMP,
      updatedAt: STAMP,
      createdBy: identity.userId,
      worknodes: [
        { id: "understand", title: zh ? "需求理解" : "Understand", status: "completed" },
        { id: "implement", title: zh ? "代码实现" : "Implement", status: "completed" },
        { id: "unit-gate", title: zh ? "Unit Gate 门禁" : "Unit Gate", status: "completed" },
      ],
    },
    {
      taskId: "task-oauth-audit",
      id: "task-oauth-audit",
      workspaceId: WORKSPACE_ID,
      title: zh ? "核对飞书/Lark 回调状态校验边界" : "Audit Lark/Feishu OAuth state validation",
      status: "running",
      branch: "fusion/task-oauth-audit",
      repositoryName: "skymythos/identity-gateway",
      baseBranch: "dev",
      flowName: "security-review-flow",
      flowVersion: "1.0.3",
      createdAt: STAMP,
      updatedAt: STAMP,
      createdBy: identity.userId,
      worknodes: [
        { id: "understand", title: zh ? "需求理解" : "Understand", status: "completed" },
        { id: "review", title: zh ? "安全审查" : "Security Review", status: "running" },
      ],
    },
  ];

  const flows = [
    {
      scope: "workspace_private",
      workspaceId: WORKSPACE_ID,
      name: "standard-engineering-flow",
      releases: [
        {
          version: "1.2.0",
          digest: "a".repeat(64),
          publishedAt: STAMP,
          notes: zh ? "标准需求分析、实现、单测门禁与交付摘要流" : "Standard analyze, code, Unit Gate, and delivery flow",
          spec: {
            title: zh ? "标准研发交付流程" : "Standard Engineering Delivery Flow",
            description: zh
              ? "从需求理解、编码实现到 Unit Gate 单元测试验证的标准多阶段流程。"
              : "Multi-stage flow covering analysis, implementation, and deterministic Unit Gate checks.",
            worknodes: [
              { id: "understand", title: zh ? "需求理解" : "Understand", agentRuntime: "codex" },
              { id: "implement", title: zh ? "编码实现" : "Implement", agentRuntime: "codex" },
              { id: "verify", title: zh ? "单测门禁" : "Unit Gate", agentRuntime: "codex" },
            ],
          },
        },
      ],
      tags: { latest: "1.2.0" },
      tagRevision: 1,
      updatedAt: STAMP,
      createdAt: STAMP,
    },
  ];

  const employees = [
    {
      employeeId: "emp-skybot-root",
      id: "emp-skybot-root",
      ownerUserId: identity.userId,
      kind: "root",
      lifecycle: "active",
      workspaceId: WORKSPACE_ID,
      displayName: "SkyBot",
      responsibility: zh ? "统筹工作目标，协调数字员工与项目上下文。" : "Coordinate goals, specialists, and project context.",
      readiness: { state: "ready", reasons: [] },
      revision: 1,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
    {
      employeeId: "emp-feedback-analyst",
      id: "emp-feedback-analyst",
      ownerUserId: identity.userId,
      kind: "professional",
      lifecycle: "active",
      canTrain: true,
      workspaceId: WORKSPACE_ID,
      displayName: zh ? "客户反馈归因专员" : "Customer Feedback Analyst",
      responsibility: zh ? "对照已发布产品规范对客户反馈归因分级并保留来源引用。" : "Categorize feedback against published specs with exact source citations.",
      visibility: "workspace",
      readiness: { state: "ready", reasons: [] },
      configuration: {
        responsibility: zh ? "客户反馈归因、优先级分析与改进草案起草" : "Feedback triage, prioritization, and draft reporting",
        instructions: zh
          ? "1. 先检索工作空间已发布的产品规范知识库。\n2. 按缺陷、需求缺失、引导不清三类归纳客户反馈。\n3. 每条结论附带来源文档版本号与原文链接，不自动修改外部工单。"
          : "1. Query published product spec Knowledge Bases first.\n2. Group feedback by UX bug, missing feature, or doc clarity.\n3. Attach revision citations to every finding; never mutate external tickets.",
        capabilities: [
          { kind: "skill", name: "knowledge-citation-audit", version: "1.1.0", digest: "sha256:abc", assetId: "skill-citation" },
        ],
        defaultModel: { gatewayId: "gw-enterprise", model: "claude-sonnet-4" },
        roles: [zh ? "产品运营" : "Product Ops"],
      },
      revision: 3,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
    {
      employeeId: "emp-code-reviewer",
      id: "emp-code-reviewer",
      ownerUserId: identity.userId,
      kind: "professional",
      lifecycle: "active",
      canTrain: true,
      workspaceId: WORKSPACE_ID,
      displayName: zh ? "接口规范审查专员" : "API Convention Reviewer",
      responsibility: zh ? "按团队错误码与单测基线检查新提交的接口变更。" : "Review new endpoint diffs against error-code and test baselines.",
      visibility: "workspace",
      readiness: { state: "ready", reasons: [] },
      configuration: {
        responsibility: zh ? "接口参数校验与单元测试门禁初筛" : "API validation and unit test pre-review",
        instructions: zh
          ? "检查参数边界校验、错误码一致性及单元测试覆盖情况，输出待工程师确认的审查摘要。"
          : "Audit input validation, error codes, and unit test coverage; output review notes for engineers.",
        capabilities: [
          { kind: "skill", name: "pr-gate-review", version: "2.0.0", digest: "sha256:def", assetId: "skill-pr-gate" },
        ],
        defaultModel: { gatewayId: "gw-enterprise", model: "gpt-5" },
        roles: [zh ? "软件研发" : "Engineering"],
      },
      revision: 2,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const knowledgeBases = [
    {
      id: "kb-product-specs",
      knowledgeBaseId: "kb-product-specs",
      organizationId: "org-skymythos",
      ownerWorkspaceId: WORKSPACE_ID,
      scope: "workspace",
      name: zh ? "产品规范与接入指南" : "Product Specs & Onboarding Guide",
      description: zh ? "保存已发布的产品功能边界、接入清单与客户反馈分级标准。" : "Published product boundaries, onboarding checklists, and triage standards.",
      status: "active",
      documentCount: 14,
      indexedCount: 14,
      revision: 5,
      createdBy: identity.userId,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
    {
      id: "kb-eng-standards",
      knowledgeBaseId: "kb-eng-standards",
      organizationId: "org-skymythos",
      ownerWorkspaceId: WORKSPACE_ID,
      scope: "public",
      name: zh ? "研发接口与安全基线库" : "Engineering API & Security Baseline",
      description: zh ? "公开至全组织共享的错误码规范、单元测试要求与沙箱隔离标准。" : "Organization-public API error conventions, testing rules, and sandbox baselines.",
      status: "active",
      documentCount: 22,
      indexedCount: 22,
      revision: 3,
      createdBy: identity.userId,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const marketplaceCatalog = {
    mcp: [
      {
        id: "mcp-github-ent",
        kind: "mcp",
        scope: "workspace",
        name: "github-enterprise-readonly",
        displayName: "GitHub Enterprise OpenAPI",
        description: zh ? "按当前成员授权读取企业仓库 Issue、Pull Request 与差异摘要。" : "Read authorized enterprise GitHub issues, PRs, and diff metadata.",
        authorUserId: identity.userId,
        authorDisplayName: userName,
        publisherKind: "user",
        latestVersion: "1.4.0",
        revision: 2,
        hasDraftChanges: false,
        maintenanceWorkspaceId: WORKSPACE_ID,
        createdAt: STAMP,
        updatedAt: STAMP,
        updatedBy: userName,
        releases: [{ version: "1.4.0", content: { description: "GitHub Enterprise MCP" } }],
      },
      {
        id: "mcp-sentry-obs",
        kind: "mcp",
        scope: "public",
        name: "sentry-error-tracker",
        displayName: "Sentry Error Tracker",
        description: zh ? "查询授权项目告警事件、异常堆栈与版本回归状态。" : "Inspect project alert events, stack traces, and release regressions.",
        authorUserId: "system",
        authorDisplayName: zh ? "平台团队" : "Platform Team",
        publisherKind: "system",
        latestVersion: "2.1.0",
        revision: 1,
        hasDraftChanges: false,
        maintenanceWorkspaceId: "",
        createdAt: STAMP,
        updatedAt: STAMP,
        updatedBy: "Platform Team",
        releases: [{ version: "2.1.0", content: { description: "Sentry MCP" } }],
      },
    ],
    skill: [
      {
        id: "skill-pr-gate",
        kind: "skill",
        scope: "public",
        name: "pr-gate-review",
        displayName: "PR Gate & Code Review",
        description: zh ? "标准化检查改动范围、潜在边界缺陷、测试覆盖与构建门禁。" : "Standardize scope review, boundary checks, test coverage, and build gates.",
        authorUserId: "system",
        authorDisplayName: zh ? "研发效能组" : "DevEx Team",
        publisherKind: "system",
        latestVersion: "2.0.0",
        revision: 2,
        hasDraftChanges: false,
        maintenanceWorkspaceId: "",
        createdAt: STAMP,
        updatedAt: STAMP,
        updatedBy: "DevEx Team",
        releases: [{ version: "2.0.0", content: { description: "PR Gate Skill" } }],
      },
      {
        id: "skill-citation",
        kind: "skill",
        scope: "workspace",
        name: "knowledge-citation-audit",
        displayName: zh ? "知识原文溯源审计" : "Knowledge Citation Audit",
        description: zh ? "强制报告每条结论关联已发布知识库版本号与原文位置。" : "Requires every finding to cite its exact published Knowledge revision.",
        authorUserId: identity.userId,
        authorDisplayName: userName,
        publisherKind: "user",
        latestVersion: "1.1.0",
        revision: 1,
        hasDraftChanges: false,
        maintenanceWorkspaceId: WORKSPACE_ID,
        createdAt: STAMP,
        updatedAt: STAMP,
        updatedBy: userName,
        releases: [{ version: "1.1.0", content: { description: "Citation Audit Skill" } }],
      },
    ],
    flow: [
      {
        id: "flow-standard-eng",
        kind: "flow",
        scope: "public",
        name: "standard-engineering-flow",
        displayName: zh ? "标准研发交付 Flow" : "Standard Engineering Delivery Flow",
        description: zh ? "涵盖需求理解、编码实现、Unit Gate 单测与交付摘要的标准流程。" : "Covers understanding, implementation, deterministic Unit Gates, and handover.",
        authorUserId: "system",
        authorDisplayName: zh ? "平台团队" : "Platform Team",
        publisherKind: "system",
        latestVersion: "1.2.0",
        revision: 1,
        hasDraftChanges: false,
        maintenanceWorkspaceId: "",
        createdAt: STAMP,
        updatedAt: STAMP,
        updatedBy: "Platform Team",
        releases: flows[0].releases,
      },
    ],
    worknode: [
      {
        id: "node-unit-gate",
        kind: "worknode",
        scope: "public",
        name: "deterministic-unit-gate",
        displayName: zh ? "确定性单测门禁节点" : "Deterministic Unit Gate Node",
        description: zh ? "在隔离沙箱执行单元测试与静态类型检查并留存退出码证据。" : "Runs unit tests and typechecks inside the sandbox and records exit codes.",
        authorUserId: "system",
        authorDisplayName: zh ? "平台团队" : "Platform Team",
        publisherKind: "system",
        latestVersion: "1.0.1",
        revision: 1,
        hasDraftChanges: false,
        maintenanceWorkspaceId: "",
        createdAt: STAMP,
        updatedAt: STAMP,
        updatedBy: "Platform Team",
        releases: [
          {
            version: "1.0.1",
            content: {
              kind: "WorkNode",
              metadata: { name: "deterministic-unit-gate", title: "Deterministic Unit Gate Node" },
              spec: { title: "Deterministic Unit Gate Node", description: "Runs deterministic test checks." },
            },
          },
        ],
      },
    ],
  };

  const coworkFlows = [
    {
      id: "auto-weekly-digest",
      name: zh ? "每周客户反馈简报自动生成" : "Weekly Customer Feedback Digest",
      description: zh ? "每周一 09:00 汇总新接入的反馈记录并生成待审阅简报。" : "Compiles weekly feedback updates every Monday at 09:00 for human review.",
      paused: false,
      draftRevision: 3,
      updatedAt: STAMP,
      trigger: { kind: "schedule", cron: "0 9 * * 1", timezone: "Asia/Shanghai" },
      publishedRevision: 3,
      publishedAt: STAMP,
      statistics: { totalRuns: 12, completedRuns: 12, succeededRuns: 12, costMicros: 1840000, costKnown: true },
      lastRun: { id: "run-trial-weekly-1", status: "succeeded", startedAt: STAMP, finishedAt: STAMP },
    },
    {
      id: "auto-pr-triage",
      name: zh ? "Git Webhook 变更初筛" : "Git Webhook PR Pre-Triage",
      description: zh ? "接收企业 Git 仓库事件后生成待确认的影响范围摘要。" : "Generates a scope impact brief when receiving authorized Git repository events.",
      paused: false,
      draftRevision: 2,
      updatedAt: STAMP,
      trigger: { kind: "event", connectorId: "git-ent", eventTypes: ["pull_request.opened"] },
      publishedRevision: 2,
      publishedAt: STAMP,
      statistics: { totalRuns: 28, completedRuns: 28, succeededRuns: 27, costMicros: 3120000, costKnown: true },
      lastRun: { id: "run-pr-28", status: "succeeded", startedAt: STAMP, finishedAt: STAMP },
    },
  ];

  const nowIso = () => new Date().toISOString();

  const devEnvs = [
    {
      id: "dev-alex-personal",
      ownerId: identity.userId,
      name: "dev-alex-personal",
      size: "standard",
      tier: "workstation",
      imageTemplateId: "skymythos-dev-runtime:v2.4.0",
      operatingSystem: "Ubuntu 24.04 LTS",
      cpuMillis: 2000,
      cpuLimitMillis: 4000,
      memoryMiB: 4096,
      memoryLimitMiB: 8192,
      storageGiB: 40,
      pvcName: "pvc-dev-alex-personal",
      storageClassName: "standard-csi",
      status: "running",
      ready: true,
      desiredState: "running",
      generation: 2,
      idleTimeoutMinutes: 60,
      lastActivityAt: STAMP,
      managedServices: [
        { id: "workspace-api", displayName: "Workspace API", port: 8081, protocol: "http", exposure: "internal", userVisible: true, health: { state: "healthy", checkedAt: nowIso() } },
        { id: "terminal", displayName: "Web Terminal", port: 17681, protocol: "websocket", exposure: "internal", userVisible: true, health: { state: "healthy", checkedAt: nowIso() } },
      ],
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const devEnvMetrics = {
    environmentId: "dev-alex-personal",
    state: "running",
    window: "15m",
    sampledAt: nowIso(),
    cpuLimitMillis: 4000,
    cpuUsedMillis: 1120,
    cpuUtilizationPercent: 28.0,
    memoryLimitBytes: 8192 * 1024 * 1024,
    memoryUsedBytes: 3480 * 1024 * 1024,
    memoryUtilizationPercent: 42.5,
    storageLimitBytes: 40 * 1024 * 1024 * 1024,
    storageUsedBytes: 14.6 * 1024 * 1024 * 1024,
    storageUtilizationPercent: 36.5,
    points: [
      { timestamp: "2026-12-06T09:15:00Z", cpuUsedMillis: 720, cpuUtilizationPercent: 18.0, memoryUsedBytes: 2900 * 1024 * 1024, memoryUtilizationPercent: 35.4 },
      { timestamp: "2026-12-06T09:18:00Z", cpuUsedMillis: 960, cpuUtilizationPercent: 24.0, memoryUsedBytes: 3150 * 1024 * 1024, memoryUtilizationPercent: 38.5 },
      { timestamp: "2026-12-06T09:21:00Z", cpuUsedMillis: 1480, cpuUtilizationPercent: 37.0, memoryUsedBytes: 3400 * 1024 * 1024, memoryUtilizationPercent: 41.5 },
      { timestamp: "2026-12-06T09:24:00Z", cpuUsedMillis: 1240, cpuUtilizationPercent: 31.0, memoryUsedBytes: 3520 * 1024 * 1024, memoryUtilizationPercent: 43.0 },
      { timestamp: "2026-12-06T09:27:00Z", cpuUsedMillis: 1040, cpuUtilizationPercent: 26.0, memoryUsedBytes: 3440 * 1024 * 1024, memoryUtilizationPercent: 42.0 },
      { timestamp: "2026-12-06T09:30:00Z", cpuUsedMillis: 1120, cpuUtilizationPercent: 28.0, memoryUsedBytes: 3480 * 1024 * 1024, memoryUtilizationPercent: 42.5 },
    ],
  };

  const localConnectorStatus = {
    state: "paired",
    environmentTier: "companion",
    paired: true,
    online: true,
    deviceId: "mac-alex-studio-01",
    deviceName: "Alex-MacBook-Pro.local",
    os: "darwin",
    arch: "arm64",
    version: "0.2.4",
    revision: 3,
    lastSeenAt: nowIso(),
    browserMode: "background",
    desktopVSCodeAvailable: true,
    vscodeWebAvailable: true,
    vscodeWebSource: "bundled",
    dispatchedDirectories: [
      { id: "dir-1", path: "/Users/alex/workspace/fusion-core", mode: "rw", createdAt: STAMP },
      { id: "dir-2", path: "/Users/alex/workspace/customer-specs", mode: "ro", createdAt: STAMP },
    ],
  };

  const managedAgents = [
    {
      id: "ma-ops-triage",
      workspaceId: WORKSPACE_ID,
      slug: "ops-triage",
      name: zh ? "线上值守与告警分诊智能体" : "Production Incident Triage Agent",
      responsibility: zh ? "7×24 接收运维告警与会话追问，核对日志后提交处置建议。" : "Triage production alerts 7×24 across multi-turn sessions with audited tool gates.",
      sourceMode: "direct",
      model: "claude-sonnet-4",
      instructions: zh ? "先检索发布版运维 Runbook，只读排查后给出分级结论，高危变更需人工审批。" : "Check published runbooks first, inspect read-only telemetry, and ask approval before mutating actions.",
      environmentId: "env-prod-auto",
      revision: 3,
      publishedVersion: 2,
      hasDraftChanges: false,
      skills: ["knowledge-citation-audit"],
      knowledge: ["kb-engineering-baseline"],
      mcpBindings: [
        { mcpId: "mcp-sentry", credentialMode: "workspace", defaultPolicy: "allow", toolPolicies: { "issue.resolve": "ask" } },
      ],
      memory: { keepPerUserHistory: true, extractSharedInsights: true },
      channels: {
        openApiEnabled: true,
        imEnabled: true,
        imVersionMode: "follow_latest",
        imBindings: [
          {
            connectionId: "im-conn-feishu-1",
            provider: "feishu",
            enabled: true,
            botName: zh ? "运维值守助手" : "Ops Triage Bot",
            appId: "cli_a8f91c204e7a100d",
            health: "ready",
            updatedAt: STAMP,
          },
        ],
      },
      createdAt: STAMP,
      updatedAt: STAMP,
    },
    {
      id: "ma-kb-concierge",
      workspaceId: WORKSPACE_ID,
      slug: "kb-concierge",
      name: zh ? "企业制度与接入答疑服务" : "Policy & Onboarding Concierge",
      responsibility: zh ? "面向 Slack / OpenAPI 对接外部工单系统，回答带出处引用的产品问题。" : "Serve citation-backed onboarding answers over Slack and OpenAPI.",
      sourceMode: "employee",
      employeeRefId: "emp-analyst",
      model: "gpt-5",
      instructions: zh ? "所有答复必须附上已发布知识库版本号与片段出处。" : "Always cite published knowledge base revision and snippet provenance.",
      environmentId: "env-prod-auto",
      revision: 1,
      publishedVersion: 1,
      hasDraftChanges: true,
      skills: ["knowledge-citation-audit"],
      knowledge: ["kb-product-specs"],
      mcpBindings: [],
      memory: { keepPerUserHistory: true, extractSharedInsights: false },
      channels: {
        openApiEnabled: true,
        imEnabled: true,
        imVersionMode: "follow_latest",
        imBindings: [
          {
            connectionId: "im-conn-slack-1",
            provider: "slack",
            enabled: true,
            botName: "Onboarding Concierge",
            appId: "A08SKYMYTHOS",
            health: "ready",
            updatedAt: STAMP,
          },
        ],
      },
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const recentHourAgo = new Date(Date.now() - 3600_000).toISOString();
  const recentFourHoursAgo = new Date(Date.now() - 4 * 3600_000).toISOString();
  const autopilotSessions = [
    {
      id: "sess-ops-01",
      workspaceId: WORKSPACE_ID,
      agentId: "ma-ops-triage",
      agentSlug: "ops-triage",
      agentName: zh ? "线上值守与告警分诊智能体" : "Production Incident Triage Agent",
      agentVersion: 2,
      managedRunId: "mrun-ops-01",
      summary: zh ? "核心支付回调 502 异常排查与处置" : "Checkout webhook 502 spike triage",
      model: "claude-sonnet-4",
      traceId: "tr-9f4a21c8e0b3",
      inputTokens: 18420,
      outputTokens: 3260,
      cacheReadTokens: 11200,
      cacheWriteTokens: 1840,
      activeElapsedMs: 14200,
      channel: "im:feishu",
      callerId: "ou_alex_01",
      environmentId: "env-prod-auto",
      imageDigest: "sha256:9a4f8b2c7d1e",
      status: "waiting_approval",
      turnCount: 3,
      waitRevision: 2,
      pendingApproval: {
        approvalId: "appr-sentry-01",
        toolName: "sentry.issue.resolve",
        argsSummary: '{"issueId":"PAY-4821","status":"resolved"}',
      },
      createdAt: recentHourAgo,
      updatedAt: recentHourAgo,
    },
    {
      id: "sess-kb-02",
      workspaceId: WORKSPACE_ID,
      agentId: "ma-kb-concierge",
      agentSlug: "kb-concierge",
      agentName: zh ? "企业制度与接入答疑服务" : "Policy & Onboarding Concierge",
      agentVersion: 1,
      managedRunId: "mrun-kb-02",
      summary: zh ? "新客户 SSO 回调路径核对" : "Customer SSO callback verification",
      model: "gpt-5",
      traceId: "tr-7c1d88a2b401",
      inputTokens: 9640,
      outputTokens: 1890,
      cacheReadTokens: 5400,
      cacheWriteTokens: 620,
      activeElapsedMs: 6800,
      channel: "openapi",
      callerId: "key-autopilot-prod",
      environmentId: "env-prod-auto",
      imageDigest: "sha256:9a4f8b2c7d1e",
      status: "idle_warm",
      turnCount: 2,
      createdAt: recentFourHoursAgo,
      updatedAt: recentFourHoursAgo,
    },
    {
      id: "sess-ops-03",
      workspaceId: WORKSPACE_ID,
      agentId: "ma-ops-triage",
      agentSlug: "ops-triage",
      agentName: zh ? "线上值守与告警分诊智能体" : "Production Incident Triage Agent",
      agentVersion: 2,
      managedRunId: "mrun-ops-03",
      summary: zh ? "凌晨定时巡检：数据库连接池水位" : "Nightly DB pool saturation check",
      model: "claude-sonnet-4",
      traceId: "tr-3b8e41f0c912",
      inputTokens: 12150,
      outputTokens: 2140,
      cacheReadTokens: 7800,
      cacheWriteTokens: 910,
      activeElapsedMs: 9300,
      channel: "console",
      callerId: identity.displayName,
      environmentId: "env-prod-auto",
      imageDigest: "sha256:9a4f8b2c7d1e",
      status: "succeeded",
      turnCount: 4,
      createdAt: recentFourHoursAgo,
      updatedAt: recentFourHoursAgo,
    },
  ];

  const autopilotSessionEvents = [
    {
      id: "ev-sess-1",
      sessionId: "sess-ops-01",
      seq: 1,
      kind: "user.message",
      payload: {
        message: zh
          ? "支付网关近 10 分钟出现 502 波动，请先只读排查近两次发布变更与 Sentry 错误日志，先不要修改状态。"
          : "Payment gateway webhooks hit a 502 spike over the last 10 minutes. Inspect recent deploys and Sentry errors read-only before any mutation.",
      },
      createdAt: STAMP,
    },
    {
      id: "ev-sess-2",
      sessionId: "sess-ops-01",
      seq: 2,
      kind: "tool.call",
      payload: {
        toolName: "sentry.issues.search",
        message: 'sentry.issues.search(project="payment-gateway", query="status:502 last:15m")',
      },
      createdAt: STAMP,
    },
    {
      id: "ev-sess-3",
      sessionId: "sess-ops-01",
      seq: 3,
      kind: "tool.result",
      payload: {
        summary: zh
          ? "命中 ISSUE PAY-4821（上游签名超时 3.2s -> 触发网关重试耗尽）"
          : "Matched PAY-4821: upstream webhook signing latency reached 3.2s, exhausting retry pool",
      },
      createdAt: STAMP,
    },
    {
      id: "ev-sess-4",
      sessionId: "sess-ops-01",
      seq: 4,
      kind: "assistant.message",
      payload: {
        message: zh
          ? "已定位根因：上游超时阈值过低导致重试连接池饱和，现发起 `sentry.issue.resolve` 变更申请，等待审批放行。"
          : "Root cause identified: upstream timeout threshold saturated retry connections. Requesting approval for `sentry.issue.resolve`.",
      },
      createdAt: STAMP,
    },
    {
      id: "ev-sess-5",
      sessionId: "sess-ops-01",
      seq: 5,
      kind: "tool.approval_requested",
      payload: {
        toolName: "sentry.issue.resolve",
        reason: zh ? "MCP 工具策略设为 Ask，释放沙箱计算并等待责任人确认。" : "MCP tool policy Ask triggered; awaiting human sign-off.",
      },
      createdAt: STAMP,
    },
  ];

  const coworkEnvironments = [
    {
      id: "env-prod-auto",
      workspaceId: WORKSPACE_ID,
      scope: "workspace",
      name: zh ? "企业自动化标准沙箱" : "Enterprise Automation Sandbox",
      description: zh ? "绑定固定运行时镜像与受控工具凭据" : "Pinned runtime image with scoped tool credentials",
      runtimeImageId: "img-auto-v2.4",
      capabilities: [],
      capabilitiesConfigured: true,
      revision: 2,
      createdAt: STAMP,
      updatedAt: STAMP,
    },
  ];

  const coworkEnvironmentDetails = [
    {
      environmentId: "env-prod-auto",
      values: [
        { key: "REPORT_CHANNEL", configured: true, revision: 1, updatedAt: STAMP },
        { key: "FEEDBACK_API_TOKEN", configured: true, revision: 1, updatedAt: STAMP },
      ],
      variables: [],
      users: [{ id: "auto-weekly-digest", name: coworkFlows[0].name }],
    },
  ];

  const coworkDefinitionDetail = {
    id: "auto-weekly-digest",
    workspaceId: WORKSPACE_ID,
    name: zh ? "每周客户反馈简报自动生成" : "Weekly Customer Feedback Digest",
    description: zh ? "每周一 09:00 汇总新接入的反馈记录并生成待审阅简报。" : "Compiles weekly feedback updates every Monday at 09:00 for human review.",
    repositories: [],
    revision: 3,
    publishedRevision: 3,
    authoringVersion: 2,
    executionClass: "job",
    activation: "event",
    paused: false,
    environmentId: "env-prod-auto",
    trigger: { kind: "schedule", cron: "0 9 * * 1", timezone: "Asia/Shanghai" },
    policy: { maxConcurrentRuns: 1, timeoutMinutes: 15, budgetUsd: 2, whenBusy: "queue" },
    workGraph: {
      workNodes: [
        {
          id: "step-digest",
          name: zh ? "汇总与归因分析" : "Triage & Summarize",
          model: "gw-enterprise::claude-sonnet-4",
          task: zh
            ? "读取 {{{input.channel}}} 本周脱敏客户反馈，对照已发布《产品规范与接入指南》归类前 3 项优先改进并保留出处。"
            : "Analyze this week's sanitized feedback for {{{input.channel}}}, map against published Onboarding Guide, and list top 3 priorities with citations.",
          inputs: [{ name: "channel", type: "string", required: true, source: "task:channel" }],
          outputs: [{ name: "result", type: "string", required: true }],
          capabilities: [],
          timeout: "15m",
          retries: "0",
          environment: [],
        },
      ],
      edges: [],
    },
    createdAt: STAMP,
    updatedAt: STAMP,
  };

  const coworkTrialRun = {
    id: "run-trial-weekly-1",
    definitionId: "auto-weekly-digest",
    workspaceId: WORKSPACE_ID,
    definitionName: coworkDefinitionDetail.name,
    revision: 3,
    trial: true,
    status: "succeeded",
    trigger: { kind: "manual" },
    inputs: { channel: zh ? "企业客户群" : "Enterprise Channels" },
    startedAt: STAMP,
    finishedAt: STAMP,
    nodes: [
      {
        id: "step-digest",
        name: zh ? "汇总与归因分析" : "Triage & Summarize",
        status: "succeeded",
        attempt: 1,
        startedAt: STAMP,
        finishedAt: STAMP,
        durationMillis: 3800,
        output: {
          result: zh
            ? "### 本周客户反馈简报（试运行样本）\n1. **统一 OpenAPI 密钥与权限粒度（42%）**：客户希望按 Autopilot、自动化与知识库分别授权。\n2. **Cloud Computer 本机连接器（31%）**：研发关注本地目录授权与 VS Code 一键拉起。\n3. **待人工确认**：建议将上述两项纳入本周产品沟通议程。"
            : "### Weekly Feedback Digest (Trial Output)\n1. **Scoped OpenAPI Keys (42%)**: Teams want per-resource grants across Autopilot, Automations, and Knowledge.\n2. **Cloud Computer Local Connector (31%)**: Engineers highlighted native folder picker and 1-click VS Code launch.\n3. **Awaiting Sign-Off**: Recommend including both items in Friday's product review.",
        },
      },
    ],
  };

  const openApiScopeCatalog = {
    workspaceId: WORKSPACE_ID,
    activeCount: 3,
    maxActive: 50,
    scopes: [
      {
        scope: "autopilot.sessions.write",
        domain: "autopilot",
        label: zh ? "Autopilot 会话接入" : "Autopilot Session Intake",
        description: zh ? "创建与推进指定 Managed Agent 会话（含 OpenAI/Anthropic 兼容协议）。" : "Create and drive Managed Agent sessions including OpenAI/Anthropic compat APIs.",
        endpoints: ["POST /api/v1/autopilot/agents/{slug}/sessions", "POST /api/autopilot/compat/openai/v1/agents/sessions"],
        resourceType: "managed_agent",
        options: [{ id: "ma-ops-triage", name: "ops-triage", status: "published" }],
      },
      {
        scope: "automation.flows.trigger",
        domain: "automation",
        label: zh ? "Automation 流程触发" : "Automation Flow Trigger",
        description: zh ? "按幂等键触发已发布的自动化编排并查询 Run 状态。" : "Trigger published automation flows with idempotency keys and read run status.",
        endpoints: ["POST /api/v1/cowork/run-create", "GET /api/v1/cowork/run-get"],
        resourceType: "flow",
        options: [{ id: "auto-weekly-digest", name: coworkFlows[0].name, status: "published" }],
      },
      {
        scope: "knowledge.published.read",
        domain: "knowledge",
        label: zh ? "已发布知识库只读检索" : "Published Knowledge Retrieval",
        description: zh ? "仅检索当前工作区自有知识库已发布索引版本。" : "Search and read published revisions in workspace-owned knowledge bases only.",
        endpoints: ["POST /api/v1/knowledge/search", "GET /api/v1/knowledge-base/get"],
        resourceType: "knowledge_base",
        options: [{ id: "kb-product-specs", name: knowledgeBases[0].name, status: "ready" }],
      },
    ],
  };

  const openApiKeys = [
    {
      id: "key-autopilot-prod",
      workspaceId: WORKSPACE_ID,
      name: zh ? "生产监控告警接入密钥" : "Prod Incident Autopilot Key",
      description: zh ? "用于告警网关调用 ops-triage 托管智能体建立排障会话" : "Invokes ops-triage Managed Agent sessions from alert router",
      displayPrefix: "sm_live_9a4f",
      hashScheme: "fok_v1",
      revision: 2,
      createdBy: identity.userId,
      createdByName: userName,
      ownerActive: true,
      status: "active",
      createdAt: STAMP,
      expiresAt: "2027-06-01T00:00:00Z",
      lastUsedAt: STAMP,
      grants: [
        {
          scope: "autopilot.sessions.write",
          resourceType: "managed_agent",
          resourceIds: ["ma-ops-triage"],
          resources: [{ id: "ma-ops-triage", name: "ops-triage" }],
        },
      ],
    },
    {
      id: "key-ci-automation",
      workspaceId: WORKSPACE_ID,
      name: zh ? "GitLab CI 自动化与知识检索" : "GitLab CI Flow & Knowledge Key",
      description: zh ? "允许触发变更初筛 Flow 并检索工作区已发布规范" : "Triggers PR triage flows and reads published workspace specs",
      displayPrefix: "sm_live_3c8e",
      hashScheme: "fok_v1",
      revision: 1,
      createdBy: identity.userId,
      createdByName: userName,
      ownerActive: true,
      status: "active",
      createdAt: STAMP,
      expiresAt: "2027-03-15T00:00:00Z",
      lastUsedAt: STAMP,
      grants: [
        {
          scope: "automation.flows.trigger",
          resourceType: "flow",
          resourceIds: ["auto-pr-triage"],
          resources: [{ id: "auto-pr-triage", name: coworkFlows[1].name }],
        },
        {
          scope: "knowledge.published.read",
          resourceType: "knowledge_base",
          resourceIds: ["kb-product-specs"],
          resources: [{ id: "kb-product-specs", name: knowledgeBases[0].name }],
        },
      ],
    },
    {
      id: "key-kb-sync-lark",
      workspaceId: WORKSPACE_ID,
      name: zh ? "文档同步定时管道密钥" : "Scheduled Knowledge Sync Key",
      description: zh ? "仅允许推送外部已授权文档至指定知识库草稿" : "Pushes authorized external docs to designated workspace knowledge bases",
      displayPrefix: "sm_live_7d12",
      hashScheme: "fok_v1",
      revision: 1,
      createdBy: identity.userId,
      createdByName: userName,
      ownerActive: true,
      status: "expiring_soon",
      createdAt: STAMP,
      expiresAt: "2026-12-20T00:00:00Z",
      grants: [
        {
          scope: "knowledge.published.read",
          resourceType: "knowledge_base",
          resourceIds: ["kb-engineering-baseline"],
          resources: [{ id: "kb-engineering-baseline", name: knowledgeBases[1].name }],
        },
      ],
    },
  ];

  const inboxItems = [
    {
      id: "skybot-permission:feedback-report",
      source: "skybot",
      kind: "authorization",
      state: "pending",
      title: zh ? "待授权：将反馈周报写入项目工作区" : "Authorization: Save the feedback report to the project workspace",
      summary: zh ? "SkyBot 请求写入 feedback-report.md，请核对文件路径和写入范围。" : "SkyBot requests permission to write feedback-report.md. Review the target path and scope.",
      createdAt: STAMP,
      sourceStatus: "waiting_approval",
      sourceRef: { conversationId: "conv-feedback-01", turnId: "turn-1", resourceId: "feedback-report" },
      followup: { kind: "conversation", resourceId: "conv-feedback-01" },
    },
    {
      id: "inbox-q-1",
      source: "skybot",
      kind: "question",
      state: "pending",
      title: zh ? "待确认：客户反馈周报是否纳入灰度渠道样本？" : "Question: Include canary channel samples in weekly brief?",
      summary: zh ? "SkyBot 在归因汇总前请求确认统计口径边界。" : "SkyBot requests scope confirmation before finalizing triage counts.",
      createdAt: STAMP,
      sourceStatus: "waiting_answer",
      sourceRef: { conversationId: "conv-feedback-01", turnId: "turn-1", resourceId: "conv-feedback-01" },
      followup: { kind: "conversation", resourceId: "conv-feedback-01" },
    },
  ];

  const acceptanceItems = [
    {
      itemId: "accept-1",
      workspaceId: WORKSPACE_ID,
      sourceKind: "task",
      sourceRef: {
        resourceId: "task-api-validation",
        requestId: "req-1",
        workNodeId: "unit-gate",
        executionGeneration: 1,
        artifactDigest: "sha256:abc123",
      },
      requestVersion: "1",
      viewRevision: "1",
      title: zh ? "交付待验收：配置保存接口空名称校验与单测" : "Ready for Review: Empty-name validation & unit tests",
      state: "pending",
      requestedAt: STAMP,
      observedAt: STAMP,
      freshness: "fresh",
      actions: [{ actionId: "approve", label: zh ? "通过验收" : "Approve", requiresReason: false }],
      evidence: {
        name: zh ? "14 项单元测试门禁已通过 · Git Diff 待审查" : "14 Unit Gate tests passed · Git Diff ready",
        path: "reports/unit-gate.json",
        digest: "sha256:abc123",
      },
    },
  ];

  return {
    identity,
    accountProfile,
    workspace: {
      id: WORKSPACE_ID,
      name: wsName,
      description: zh ? "用于产品协作、数字员工训练与研发交付的企业工作空间。" : "Enterprise workspace for collaboration, AI employees, and engineering delivery.",
      revision: 8,
      status: "active",
    },
    projects,
    conversations,
    conversationMessages,
    conversationEvents,
    tasks,
    flows,
    employees,
    knowledgeBases,
    marketplaceCatalog,
    coworkFlows,
    coworkEnvironments,
    coworkEnvironmentDetails,
    coworkDefinitionDetail,
    coworkTrialRun,
    managedAgents,
    autopilotSessions,
    autopilotSessionEvents,
    coworkDashboard: {
      definitions: 2,
      publishedDefinitions: 2,
      activeRuns: 1,
      total: 18,
      succeeded: 17,
      failed: 1,
      canceled: 0,
      queued: 0,
      running: 1,
      canceling: 0,
      generatedAt: nowIso(),
      since: "2026-11-29T18:00:00+08:00",
      averageDurationMs: 4200,
      trend: [
        { start: "2026-12-04T00:00:00+08:00", total: 5, succeeded: 5, failed: 0 },
        { start: "2026-12-05T00:00:00+08:00", total: 6, succeeded: 5, failed: 1 },
        { start: "2026-12-06T00:00:00+08:00", total: 7, succeeded: 7, failed: 0 },
      ],
      recentRuns: [coworkTrialRun],
      recentFailures: [],
    },
    observabilityWorkspaceReport: {
      from: "2026-11-29T18:00:00+08:00",
      to: nowIso(),
      timezone: "Asia/Shanghai",
      bucket: "day",
      summary: {
        runs: 21,
        completed: 19,
        failed: 1,
        canceled: 0,
        running: 1,
        knownUsageRuns: 21,
        unknownUsageRuns: 0,
        knownCostRuns: 21,
        unknownCostRuns: 0,
        inputTokens: 86420,
        outputTokens: 16480,
        cacheReadTokens: 32400,
        cacheWriteTokens: 4820,
        reasoningTokens: 2100,
        durationMillis: 92400,
        estimatedCostUsd: 1.48,
      },
      buckets: [],
      models: [
        {
          modelId: "claude-sonnet-4",
          providerId: "anthropic",
          summary: {
            runs: 14,
            completed: 13,
            failed: 0,
            canceled: 0,
            running: 1,
            knownUsageRuns: 14,
            unknownUsageRuns: 0,
            knownCostRuns: 14,
            unknownCostRuns: 0,
            inputTokens: 61200,
            outputTokens: 11840,
            cacheReadTokens: 24200,
            cacheWriteTokens: 3560,
            reasoningTokens: 1500,
            durationMillis: 64800,
            estimatedCostUsd: 1.06,
          },
        },
        {
          modelId: "gpt-5",
          providerId: "openai",
          summary: {
            runs: 7,
            completed: 6,
            failed: 1,
            canceled: 0,
            running: 0,
            knownUsageRuns: 7,
            unknownUsageRuns: 0,
            knownCostRuns: 7,
            unknownCostRuns: 0,
            inputTokens: 25220,
            outputTokens: 4640,
            cacheReadTokens: 8200,
            cacheWriteTokens: 1260,
            reasoningTokens: 600,
            durationMillis: 27600,
            estimatedCostUsd: 0.42,
          },
        },
      ],
      indexEvidence: "otel-collector-ok",
      detailEvidence: "greptimedb-ok",
    },
    openApiScopeCatalog,
    openApiKeys,
    devEnvs,
    devEnvMetrics,
    localConnectorStatus,
    devEnvTierOverride: null,
    inboxItems,
    acceptanceItems,
    nowIso,
  };
}

function resolveApi(pathname, search, fx, locale) {
  const zh = locale === "zh";
  const kind = search.get("kind") || "mcp";
  const scope = search.get("scope") || "all";
  const kindAssets = fx.marketplaceCatalog[kind] ?? [];
  const filteredAssets = scope === "all" ? kindAssets : kindAssets.filter((a) => a.scope === scope);

  const availableModelsPayload = {
    models: [
      {
        modelRef: { gatewayId: "gw-enterprise", model: "claude-sonnet-4" },
        gatewayId: "gw-enterprise",
        modelId: "claude-sonnet-4",
        displayName: "Claude Sonnet 4",
        supportedProtocols: ["anthropic-messages"],
      },
      {
        modelRef: { gatewayId: "gw-enterprise", model: "gpt-5" },
        gatewayId: "gw-enterprise",
        modelId: "gpt-5",
        displayName: "GPT-5",
        supportedProtocols: ["openai-responses"],
      },
    ],
    defaultModelRef: { gatewayId: "gw-enterprise", modelId: "claude-sonnet-4", model: "claude-sonnet-4" },
  };

  const conversationDetailPayload = {
    conversation: fx.conversations[0],
    messages: fx.conversationMessages,
    turns: [],
    events: [],
    proposals: [],
    history: {
      version: 1,
      snapshotCursor: fx.conversationMessages.length,
      hasOlderMessages: false,
      hasNewerMessages: false,
      pageMessageIds: fx.conversationMessages.map((m) => m.id),
      eventsComplete: true,
    },
  };

  const taskStatusFilter = search.get("status");
  const filteredTaskQueue =
    taskStatusFilter === "paused" || taskStatusFilter === "failed"
      ? []
      : fx.tasks.map((t) => ({ source: "task", id: t.taskId, title: t.title, status: t.status, createdAt: STAMP, task: t }));

  const freshDevEnvs = fx.devEnvs.map((env) => ({
    ...env,
    tier: fx.devEnvTierOverride || env.tier,
    managedServices: env.managedServices.map((svc) => ({
      ...svc,
      health: { state: "healthy", checkedAt: fx.nowIso() },
    })),
  }));

  const exact = {
    "/api/v1/auth/me": { data: fx.identity },
    "/api/v1/account/profile-get": { data: fx.accountProfile },
    "/api/v1/account/onboarding-get": {
      data: { version: 1, revision: 1, setupCompleted: true, tourCompleted: true, tourDismissed: true },
    },
    "/api/v1/account/onboarding-requirements": { data: { embeddingRequired: false } },
    "/api/v1/account/onboarding-hidden-connectors": { data: { ids: [] } },
    "/api/v1/account/maas-get": { data: { state: "configured", canRetry: false } },
    "/api/v1/account/login-methods": { data: { passwordEnabled: true, providers: [] } },
    "/api/v1/workspace/get": { data: fx.workspace },
    "/api/v1/chat/projects": { data: fx.projects, total: fx.projects.length },
    "/api/v1/chat/project-threads": { data: [], total: 0 },
    "/api/v1/chat/question-list": { data: [] },
    "/api/v1/task/question-list": { data: [], total: 0 },
    "/api/v1/chat/conversation-list": { data: fx.conversations },
    "/api/v1/chat/conversation-page": { data: conversationDetailPayload },
    "/api/v1/chat/conversation-get": { data: conversationDetailPayload },
    "/api/v1/chat/conversation-preparation": {
      data: {
        state: "ready",
        resources: [
          { id: "env-cloud", name: "Cloud Environment", kind: "environment", state: "ready" },
          { id: "ws-prod", name: fx.workspace.name, kind: "workspace", state: "ready" },
        ],
      },
    },
    "/api/v1/chat/role-agent-state": {
      data: { recommendations: [], sessions: [], events: [] },
    },
    "/api/v1/chat/session-repositories-list": {
      data: { repositories: [], truncated: false },
    },
    "/api/v1/chat/project-repositories": {
      data: { repositories: [], truncated: false },
    },
    "/api/v1/chat/project-repository-clone-list": {
      data: { jobs: [] },
    },
    "/api/v1/chat/event-history": { data: { events: fx.conversationEvents, throughCursor: 2, hasMore: false } },
    "/api/v1/chat/model-list-available": { data: availableModelsPayload },
    "/api/v1/chat/configuration": {
      data: {
        availableModels: availableModelsPayload,
        runtimes: [
          {
            runtimeId: "codex",
            displayName: "Codex Runtime",
            adapterPackage: "codex",
            adapterVersion: "1.0.0",
            acpProtocolVersion: 1,
            agentName: "codex",
            agentVersion: "1.0.0",
            modelProtocols: ["openai-responses", "anthropic-messages"],
            workModes: [{ id: "default", label: zh ? "标准模式" : "Default" }],
            requiresTokenCapacities: false,
          },
        ],
        runtimeConfigurations: [
          {
            runtimeId: "codex",
            availableModels: availableModelsPayload,
            configurations: [
              {
                modelRef: { gatewayId: "gw-enterprise", model: "claude-sonnet-4" },
                configuration: {
                  availableModels: availableModelsPayload,
                  workModes: [{ id: "default", label: zh ? "标准模式" : "Default" }],
                  currentWorkMode: "default",
                },
              },
            ],
          },
        ],
        workModes: [{ id: "default", label: zh ? "标准模式" : "Default" }],
        currentWorkMode: "default",
      },
    },
    "/api/v1/chat/action-mode-get": {
      data: {
        requestedMode: "smart_approval",
        userDefault: { mode: "smart_approval", revision: 1 },
        workspaceMaximum: { mode: "automatic", revision: 1 },
      },
    },
    "/api/v1/chat/inbox-list": {
      data: {
        items: fx.inboxItems,
        count: null,
        coverage: "complete",
        asOf: STAMP,
        sources: [
          { source: "skybot", status: "ok" },
        ],
        missingItemIds: [],
      },
    },
    "/api/v1/interactions/item-list": {
      data: {
        items: fx.acceptanceItems,
        coverage: "complete",
        count: fx.acceptanceItems.length,
        knownCount: fx.acceptanceItems.length,
        asOf: STAMP,
      },
    },
    "/api/v1/task/list": { data: fx.tasks, total: fx.tasks.length },
    "/api/v1/task/queue-list": {
      data: filteredTaskQueue,
      total: filteredTaskQueue.length,
    },
    "/api/v1/flow/list": { data: fx.flows, total: fx.flows.length },
    "/api/v1/employees/list": { data: fx.employees, total: fx.employees.length },
    "/api/v1/employees/get": { data: fx.employees[1] },
    "/api/v1/employees/candidates": { data: fx.employees.slice(1) },
    "/api/v1/employees/work-records": { data: [], total: 0 },
    "/api/v1/employees/experience": { data: { items: [], nextCursor: "" } },
    "/api/v1/learning/list": { data: [] },
    "/api/v1/learning/recalls": { data: { items: [], total: 0 } },
    "/api/v1/marketplace/asset-list": { data: filteredAssets },
    "/api/v1/capability/list": { data: [] },
    "/api/v1/capability/skill-draft-list": { data: [] },
    "/api/v1/cowork/flow-summary-list": { data: fx.coworkFlows },
    "/api/v1/cowork/definition-get": { data: fx.coworkDefinitionDetail },
    "/api/v1/cowork/definition-save": { data: fx.coworkDefinitionDetail },
    "/api/v1/cowork/run-trial": { data: fx.coworkTrialRun },
    "/api/v1/cowork/run-get": { data: fx.coworkTrialRun },
    "/api/v1/cowork/run-list": { data: [fx.coworkTrialRun] },
    "/api/v1/cowork/wait-list": { data: [] },
    "/api/v1/cowork/model-list": { data: [{ key: "gw-enterprise::claude-sonnet-4", modelId: "claude-sonnet-4", pricingKnown: true }] },
    "/api/v1/cowork/concurrency-get": { data: { maxConcurrentRuns: 5, activeRuns: 1 } },
    "/api/v1/cowork/flow-trigger-get": { data: { webhookUrl: "https://console.skymythos.internal/hooks/cowork/auto-weekly-digest", secretConfigured: true } },
    "/api/v1/cowork/schedule-preview": { data: { nextRuns: ["2026-12-07T09:00:00+08:00", "2026-12-14T09:00:00+08:00"] } },
    "/api/v1/cowork/flow-memory-list": { data: { available: true, enabled: true, canEdit: true, items: [], nextCursor: "" } },
    "/api/v1/lark/delivery-target-list": { data: [] },
    "/api/v1/notification-connections/usable": { data: [] },
    "/api/v1/agent-runtime/catalog": {
      data: ["claude", "codex", "qwen", "pi", "deepseek"].map((runtimeId) => ({
        runtimeId,
        displayName: runtimeId,
        modelProtocols:
          runtimeId === "codex"
            ? ["openai-responses"]
            : runtimeId === "claude"
              ? ["anthropic-messages"]
              : ["anthropic-messages", "openai-responses", "openai-chat-completions"],
        requiresTokenCapacities: ["pi", "deepseek"].includes(runtimeId),
      })),
    },
    "/api/v1/autopilot/agents": { data: fx.managedAgents, total: fx.managedAgents.length },
    "/api/v1/autopilot/sessions": {
      data: search.get("agentId")
        ? fx.autopilotSessions.filter((s) => s.agentId === search.get("agentId"))
        : fx.autopilotSessions,
      total: search.get("agentId")
        ? fx.autopilotSessions.filter((s) => s.agentId === search.get("agentId")).length
        : fx.autopilotSessions.length,
    },
    "/api/v1/cowork/dashboard": { data: fx.coworkDashboard },
    "/api/v1/observability/workspace-overview": { data: fx.observabilityWorkspaceReport },
    "/api/v1/observability/runs-resolve-task": { data: { runId: "obs-run-ops-01" } },
    "/api/v1/observability/runs-get": {
      data: {
        run: { runId: "obs-run-ops-01", status: "waiting_approval", surface: "managed_agent", title: fx.autopilotSessions[0].summary, traceId: fx.autopilotSessions[0].traceId },
        report: {
          trace: {
            traceId: fx.autopilotSessions[0].traceId,
            availability: "complete",
            spans: [
              { spanId: "sp-1", name: "session.turn.3", durationMillis: 14200, status: "ok" },
              { spanId: "sp-2", name: "sentry.issues.search", durationMillis: 820, status: "ok" },
            ],
          },
        },
      },
    },
    "/api/v1/openapi-keys/scope-catalog": { data: fx.openApiScopeCatalog },
    "/api/v1/openapi-keys/list": { data: fx.openApiKeys },
    "/api/v1/serverless/function-list": { data: [] },
    "/api/v1/experience/resource-list": { data: [] },
    "/api/v1/development-environment/list": { data: freshDevEnvs },
    "/api/v1/development-environment/metrics": { data: fx.devEnvMetrics },
    "/api/v1/development-environment/browser-feature": {
      data: {
        id: "chromium",
        version: "131.0",
        state: "running",
        installed: true,
        downloadCachePresent: true,
        revision: 1,
        downloadedBytes: 184 * 1024 * 1024,
        totalBytes: 184 * 1024 * 1024,
        mode: "headless",
        updatedAt: STAMP,
      },
    },
    "/api/v1/development-environment/upgrade-plan": { data: { upgradeAvailable: false, upgradeInProgress: false } },
    "/api/v1/development-environment/resource-upgrade-plan": { data: { upgradeAvailable: false, upgradeInProgress: false } },
    "/api/v1/development-environment/artifact-installations": { data: { installations: [] } },
    "/api/v1/skybot/capabilities/list": {
      data: {
        revision: 1,
        syncStatus: "synced",
        items: [],
      },
    },
    [`/api/v1/workspaces/${WORKSPACE_ID}/skybot/schedules/triage`]: {
      data: {
        items: [],
        unreadCount: 0,
      },
    },
    "/api/v1/skybot/local-connector/status": { data: fx.localConnectorStatus },
    "/api/v1/skybot/local-connector/jobs": { data: { jobs: [] } },
    "/api/v1/skybot/local-connector/manifest": {
      data: {
        version: "0.2.4",
        desktop: {
          "darwin-arm64": { available: true, fileName: "skymythos-connector-darwin-arm64.dmg" },
          "darwin-amd64": { available: true, fileName: "skymythos-connector-darwin-amd64.dmg" },
          "windows-amd64": { available: true, fileName: "skymythos-connector-windows-amd64.zip" },
        },
      },
    },
    "/api/v1/sandbox-runtime/options": {
      data: {
        options: [{ runtimeId: "codex", displayName: "Codex Runtime", available: true }],
        defaultRuntimeId: "codex",
        images: [
          { id: "img-auto-v2.4", name: "Automation Runtime v2.4", tag: "v2.4", default: true },
        ],
      },
    },
    "/api/v1/git-connector/list-available": {
      data: [
        {
          id: "git-ent",
          name: "GitHub Enterprise",
          provider: "github",
          baseUrl: "https://github.internal.skymythos.ai",
          apiBaseUrl: "https://github.internal.skymythos.ai/api/v3",
          enabled: true,
          revision: 1,
        },
      ],
      total: 1,
    },
    "/api/v1/user-git-credential/status": {
      data: [{ connectorId: "git-ent", configured: true, needsReauthorization: false, authorizationType: "oauth", revision: 1 }],
      total: 1,
    },
    "/api/v1/user-llm-credential/status": {
      data: [{ gatewayId: "gw-enterprise", configured: true, needsReauthorization: false, revision: 1 }],
      total: 1,
    },
    "/api/v1/model/list-available": {
      data: [
        {
          gatewayId: "gw-enterprise",
          gatewayName: zh ? "企业统一 LLM Gateway" : "Enterprise LLM Gateway",
          logicalName: "Claude Sonnet 4",
          providerId: "anthropic",
          modelId: "claude-sonnet-4",
          protocol: "anthropic-messages",
          supportedProtocols: ["anthropic-messages"],
          isDefault: true,
        },
      ],
      total: 1,
    },
    "/api/v1/skybot/personal-model-keys/status": {
      data: [
        { gatewayId: "personal-deepseek", configured: true, needsReauthorization: false, revision: 1 },
      ],
    },
    "/api/v1/enterprise-connector/providers": {
      data: [
        {
          id: "lark",
          name: zh ? "飞书 / Lark 企业连接" : "Lark / Feishu Enterprise",
          active: true,
          enabled: true,
          contentGrantEnabled: true,
          capabilities: { documents: true },
        },
      ],
    },
    "/api/v1/enterprise-connector/connection-list": {
      data: [
        {
          id: "conn-lark-1",
          ownerUserId: fx.identity.userId,
          workspaceId: WORKSPACE_ID,
          provider: "lark",
          status: "active",
          updatedAt: STAMP,
        },
      ],
    },
    "/api/v1/governance/connector-list": { data: [] },
    "/api/v1/custom-connector/list": { data: [] },
    "/api/v1/custom-connector/status": { data: [] },
    "/api/v1/tracker-connectors/available": { data: [] },
    "/api/v1/tracker-connectors/credential-status": { data: [] },
    "/api/v1/workspace-access/member-directory": {
      data: [
        { userId: fx.identity.userId, displayName: fx.identity.displayName, email: fx.identity.email, role: "workspace_admin", status: "active" },
        { userId: "user-2", displayName: zh ? "陈思远" : "Siyuan Chen", email: "siyuan@skymythos-demo.internal", role: "member", status: "active" },
      ],
    },
    "/api/v1/workspace-settings/policies": { data: [] },
    "/api/v1/work/overview": {
      data: {
        items: [],
        total: 2,
        counts: { completed: 1, running: 1 },
        succeeded: 1,
        failed: 0,
        successRate: 1,
        acceptedDeliveries: 1,
        humanIntervention: 1,
        asOf: STAMP,
        from: STAMP,
        to: STAMP,
        coverage: "task_only",
      },
    },
    "/api/v1/environment-config/environments": { data: fx.coworkEnvironments },
    "/api/v1/environment-config/environments/details": { data: fx.coworkEnvironmentDetails },
    "/api/v1/role-im/identity/status": { data: { bound: true, provider: "lark" } },
  };

  if (exact[pathname]) return { matched: true, body: { code: "ok", ...exact[pathname] } };
  if (pathname.startsWith("/api/v1/autopilot/sessions/")) {
    const id = pathname.split("/")[5] || pathname.split("/").pop();
    const session = fx.autopilotSessions.find((s) => s.id === id) ?? fx.autopilotSessions[0];
    return { matched: true, body: { code: "ok", data: { session, events: fx.autopilotSessionEvents } } };
  }
  if (pathname.startsWith("/api/v1/autopilot/agents/")) {
    const id = pathname.split("/").pop();
    const agent = fx.managedAgents.find((a) => a.id === id) ?? fx.managedAgents[0];
    return { matched: true, body: { code: "ok", data: agent } };
  }
  if (pathname.startsWith("/api/v1/knowledge-base/")) {
    if (pathname.includes("list")) return { matched: true, body: { code: "ok", data: fx.knowledgeBases, total: fx.knowledgeBases.length } };
    if (pathname.includes("get")) return { matched: true, body: { code: "ok", data: fx.knowledgeBases[0] } };
  }
  if (pathname.includes("knowledge")) {
    return { matched: true, body: { code: "ok", data: fx.knowledgeBases, total: fx.knowledgeBases.length } };
  }
  if (pathname.includes("/skybot/subscriptions/")) {
    const m = pathname.match(/\/skybot\/subscriptions\/[^/]+\/(openai|claude|qwen)\//);
    return { matched: true, body: { code: "ok", data: { provider: m ? m[1] : "openai", state: "signed_out" } } };
  }
  if (pathname.endsWith("/list") || pathname.includes("-list") || pathname.endsWith("/projects")) {
    return { matched: false, body: { code: "ok", data: [], total: 0 } };
  }
  return { matched: false, body: { code: "ok", data: {} } };
}

async function startStaticServer(rootDir) {
  const indexHtml = await readFile(path.join(rootDir, "index.html"));
  const server = createServer(async (req, res) => {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    if (reqUrl.pathname === "/api/v1/console/state-events") {
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
      res.write('id: state-1\nevent: state.ready\ndata: {"eventId":"state-1","type":"state.ready","resourceId":"","revision":"1","payload":{"versions":{},"modes":{},"topics":[]}}\n\n');
      return;
    }
    const relPath = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, "");
    const candidate = path.resolve(rootDir, relPath);
    const inside = candidate === rootDir || candidate.startsWith(`${rootDir}${path.sep}`);
    if (relPath && inside && existsSync(candidate) && path.extname(candidate)) {
      res.writeHead(200, { "content-type": MIME_TYPES[path.extname(candidate)] ?? "application/octet-stream" });
      res.end(await readFile(candidate));
      return;
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(indexHtml);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { server, baseUrl: `http://127.0.0.1:${server.address().port}` };
}

/**
 * 在页面上测量真实 DOM 坐标，绘制高对比度红框 + 白色描边光晕 + 序号圆标 + 深色胶囊文字签。
 */
export async function annotateAndCapture(page, specs, outPath) {
  const resolved = [];
  for (const spec of specs) {
    const box = await spec.measure(page);
    if (box && box.width > 4 && box.height > 4) {
      resolved.push({ step: spec.step, label: spec.label, placement: spec.placement || "auto", box });
    } else {
      throw new Error(`Missing annotation ${spec.step} (${spec.label}) missing box on ${outPath}`);
    }
  }

  await page.evaluate((items) => {
    const existing = document.getElementById("doc-annotation-overlay");
    if (existing) existing.remove();

    const W = window.innerWidth;
    const H = window.innerHeight;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.id = "doc-annotation-overlay";
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    Object.assign(svg.style, {
      position: "fixed",
      inset: "0",
      width: "100vw",
      height: "100vh",
      pointerEvents: "none",
      zIndex: "2147483647",
      fontFamily: '"PingFang SC", "Microsoft YaHei", Inter, system-ui, sans-serif',
    });

    const defs = document.createElementNS(svgNS, "defs");
    defs.innerHTML = `<filter id="doc-badge-shadow" x="-15%" y="-20%" width="130%" height="150%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="rgba(10,16,32,0.32)" />
    </filter>`;
    svg.appendChild(defs);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = '600 12.5px "PingFang SC", "Microsoft YaHei", Inter, system-ui, sans-serif';

    const placedLabels = [];
    const overlaps = (a, b) => !(a.x + a.w + 8 < b.x || b.x + b.w + 8 < a.x || a.y + a.h + 6 < b.y || b.y + b.h + 6 < a.y);

    for (const item of items) {
      const pad = 4;
      const x = Math.max(4, item.box.x - pad);
      const y = Math.max(4, item.box.y - pad);
      const w = Math.min(W - x - 4, item.box.width + pad * 2);
      const h = Math.min(H - y - 4, item.box.height + pad * 2);

      const halo = document.createElementNS(svgNS, "rect");
      halo.setAttribute("x", String(x));
      halo.setAttribute("y", String(y));
      halo.setAttribute("width", String(w));
      halo.setAttribute("height", String(h));
      halo.setAttribute("rx", "8");
      halo.setAttribute("fill", "none");
      halo.setAttribute("stroke", "rgba(255,255,255,0.92)");
      halo.setAttribute("stroke-width", "5");
      svg.appendChild(halo);

      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", String(w));
      rect.setAttribute("height", String(h));
      rect.setAttribute("rx", "8");
      rect.setAttribute("fill", "rgba(229, 57, 53, 0.04)");
      rect.setAttribute("stroke", "#e53935");
      rect.setAttribute("stroke-width", "2.5");
      svg.appendChild(rect);

      const textWidth = Math.ceil(ctx.measureText(item.label).width);
      const badgeW = 24 + textWidth + 16;
      const badgeH = 26;

      const candidates = [];
      if (item.placement === "sidebar") {
        const links = document.querySelectorAll('[data-slot="role-shell-context-sidebar"] nav a');
        const bottom = Math.max(...Array.from(links, (link) => link.getBoundingClientRect().bottom));
        candidates.push({ x, y: bottom + 12 });
      } else if (h > H * 0.95 && w < W * 0.2) {
        candidates.push({ x: x + 10, y: H - 128 });
      } else if (item.placement === "bottom") {
        candidates.push({ x, y: y + h + 8 });
      } else if (item.placement === "top") {
        candidates.push({ x, y: y - badgeH - 8 });
      } else if (item.placement === "top-center") {
        candidates.push({ x: x + Math.max(220, Math.round((w - badgeW) / 2)), y: y - badgeH - 10 });
      } else if (item.placement === "left") {
        candidates.push({ x: x - badgeW - 10, y });
      } else if (item.placement === "right") {
        candidates.push({ x: x + w + 10, y });
      }
      candidates.push(
        { x, y: y - badgeH - 8 },
        { x, y: y + h + 8 },
        { x: x + w - badgeW, y: y + h + 8 },
        { x: x + w - badgeW, y: y - badgeH - 8 },
        { x: x + 10, y: y + 10 },
      );

      let chosen = null;
      for (const cand of candidates) {
        const clamped = {
          x: Math.max(8, Math.min(W - badgeW - 8, cand.x)),
          y: Math.max(8, Math.min(H - badgeH - 8, cand.y)),
          w: badgeW,
          h: badgeH,
        };
        if (!placedLabels.some((p) => overlaps(p, clamped))) {
          chosen = clamped;
          break;
        }
      }
      if (!chosen) {
        chosen = {
          x: Math.max(8, Math.min(W - badgeW - 8, x)),
          y: Math.max(8, Math.min(H - badgeH - 8, y + 8)),
          w: badgeW,
          h: badgeH,
        };
      }
      placedLabels.push(chosen);

      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("filter", "url(#doc-badge-shadow)");

      const pill = document.createElementNS(svgNS, "rect");
      pill.setAttribute("x", String(chosen.x));
      pill.setAttribute("y", String(chosen.y));
      pill.setAttribute("width", String(badgeW));
      pill.setAttribute("height", String(badgeH));
      pill.setAttribute("rx", "13");
      pill.setAttribute("fill", "#141824");
      pill.setAttribute("stroke", "#ffffff");
      pill.setAttribute("stroke-width", "1.5");
      g.appendChild(pill);

      const circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", String(chosen.x + 13));
      circle.setAttribute("cy", String(chosen.y + 13));
      circle.setAttribute("r", "9.5");
      circle.setAttribute("fill", "#e53935");
      g.appendChild(circle);

      const num = document.createElementNS(svgNS, "text");
      num.setAttribute("x", String(chosen.x + 13));
      num.setAttribute("y", String(chosen.y + 17));
      num.setAttribute("text-anchor", "middle");
      num.setAttribute("fill", "#ffffff");
      num.setAttribute("font-size", "11.5");
      num.setAttribute("font-weight", "700");
      num.textContent = String(item.step);
      g.appendChild(num);

      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", String(chosen.x + 28));
      txt.setAttribute("y", String(chosen.y + 17.5));
      txt.setAttribute("fill", "#ffffff");
      txt.setAttribute("font-size", "12.5");
      txt.setAttribute("font-weight", "600");
      txt.textContent = item.label;
      g.appendChild(txt);

      svg.appendChild(g);
    }

    document.body.appendChild(svg);
  }, resolved);

  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await mkdir(path.dirname(outPath), { recursive: true });
  await page.screenshot({ path: outPath });
}

async function unionBoxes(locators) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const loc of locators) {
    const b = await loc.boundingBox().catch(() => null);
    if (b && b.width > 0 && b.height > 0) {
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.width);
      maxY = Math.max(maxY, b.y + b.height);
    }
  }
  if (!Number.isFinite(minX)) return null;
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

async function sidebarLinks(page, selector = "a") {
  const sidebar = page.locator('[data-slot="role-shell-context-sidebar"] nav');
  return unionBoxes(await sidebar.locator(selector).all());
}

async function boxOf(locator) {
  const count = await locator.count().catch(() => 0);
  if (!count) return null;
  return locator.first().boundingBox().catch(() => null);
}

async function fitTaskListColumns(page) {
  const table = page.locator("main table").first();
  await table.locator("tbody tr td:last-child button").first().waitFor();
  await table.evaluate((element) => {
    const rows = Array.from(element.tBodies[0].rows);
    const headers = element.tHead.rows[0].cells;
    for (const index of [0, headers.length - 1]) {
      const required = Math.max(...rows.map((row) => {
        const cell = row.cells[index];
        const content = cell.firstElementChild;
        const style = getComputedStyle(cell);
        return content.scrollWidth + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      }));
      if (required > headers[index].clientWidth) headers[index].style.width = `${required + 2}px`;
    }
    const right = Math.min(element.parentElement.getBoundingClientRect().right, window.innerWidth);
    for (const row of rows) {
      const cell = row.cells[headers.length - 1];
      const actions = cell.querySelectorAll("a, button");
      if (actions.length < 3 || [...actions].some((action) =>
        action.getBoundingClientRect().right > Math.min(right, cell.getBoundingClientRect().right)
      )) {
        throw new Error("任务列表操作未完整显示");
      }
    }
  });
}

export async function captureConsole(render, {
  viewport = { width: 1620, height: 960 },
  deviceScaleFactor = 1.5,
  theme = "light",
} = {}) {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const { server, baseUrl } = await startStaticServer(distDir);
  try {
    for (const locale of ["zh", "en"]) {
      const zh = locale === "zh";
      const fx = buildFixtures(locale);
      const context = await browser.newContext({
        viewport,
        deviceScaleFactor,
      });
      await context.addInitScript(({ lang, theme }) => {
        window.localStorage.setItem("fusion-theme", theme);
        window.localStorage.setItem("fusion-language", lang);
      }, { lang: zh ? "zh-CN" : "en", theme });

      const page = await context.newPage();
      const unhandled = new Set();
      await page.route("**/*", (route) => new URL(route.request().url()).origin === baseUrl ? route.continue() : route.abort());

      await page.route("**/auth/enterprise/**", async (route) => {
        const url = new URL(route.request().url());
        if (url.pathname.endsWith("/organizations")) {
          return route.fulfill({ json: { organizations: fx.identity.organizations } });
        }
        if (url.pathname.endsWith("/providers")) {
          return route.fulfill({
            json: {
              providers: [
                {
                  id: "lark",
                  name: zh ? "飞书 / Lark 企业连接" : "Lark / Feishu Enterprise",
                  active: true,
                  enabled: true,
                  contentGrantEnabled: true,
                  capabilities: { documents: true },
                },
              ],
            },
          });
        }
        return route.fulfill({ json: {} });
      });

      await page.route("**/api/v1/**", async (route) => {
        const req = route.request();
        const url = new URL(req.url());
        if (url.pathname === "/api/v1/console/state-events") {
          return route.continue();
        }
        if (url.pathname === "/api/v1/chat/events") {
          return route.fulfill({
            status: 200,
            headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache" },
            body: 'id: chat-1\nevent: ready\ndata: {"cursor":2}\n\n',
          });
        }
        if (url.pathname.startsWith("/api/v1/autopilot/sessions/") && url.pathname.endsWith("/stream")) {
          return route.fulfill({
            status: 200,
            headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache" },
            body: `id: sess-snap-1\nevent: snapshot\ndata: ${JSON.stringify(fx.autopilotSessions[0])}\n\n`,
          });
        }
        const res = resolveApi(url.pathname, url.searchParams, fx, locale);
        if (!res.matched) unhandled.add(`${req.method()} ${url.pathname}`);
        return route.fulfill({ json: res.body });
      });

      async function go(routePath) {
        await page.goto(`${baseUrl}${routePath}`, { waitUntil: "domcontentloaded" });
        await page.locator('[data-slot="primary-rail"][data-expanded="false"]').waitFor();
        await page.locator("main").waitFor();
        await page.waitForTimeout(1050);
        await page.evaluate(async () => {
          await document.fonts.ready;
        });
      }

      await render({ page, locale, zh, fx, go, workspaceId: WORKSPACE_ID });
      if (unhandled.size) {
        console.log(`  unhandled API routes (${locale}):`, [...unhandled].join(", "));
      }
      await context.close();
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

if (import.meta.main) {
  await captureConsole(async ({ page, locale, zh, fx, go }) => {
    const targets = [
      {
        name: "console-overview",
        route: `/w/${WORKSPACE_ID}/chat?mode=agent&conversation=conv-feedback-01`,
        annotations: [
          {
            step: "1",
            label: zh ? "工作空间与主导航" : "Workspace & main navigation",
            placement: "bottom",
            measure: (p) => boxOf(p.locator('[data-slot="primary-rail"]')),
          },
          {
            step: "2",
            label: zh ? "左侧会话与项目导航" : "Conversations & Projects Rail",
            placement: "bottom",
            measure: (p) => sidebarLinks(p, '[data-slot="button"][aria-expanded], a[href*="chat?"], button[aria-label="新建项目"], button[aria-label="New project"]'),
          },
          {
            step: "3",
            label: zh ? "目标输入框与上下文区" : "Goal Composer & Context",
            placement: "top",
            measure: (p) => boxOf(p.locator("textarea:visible, [contenteditable='true']:visible, [role='textbox']:visible").last()),
          },
          {
            step: "4",
            label: zh ? "项目协作、工作区与记忆工具栏" : "Workspace, Memory & Live Runtime Bar",
            placement: "bottom",
            measure: (p) => unionBoxes([
              p.getByRole("button", { name: /协作|Collaborat/i }).first(),
              p.getByRole("button", { name: /运行实况|Live|Runtime/i }).first(),
            ]),
          },
        ],
      },
      {
        name: "inbox-management",
        route: `/w/${WORKSPACE_ID}/inbox`,
        annotations: [
          {
            step: "1",
            label: zh ? "待办分类与跟进" : "Inbox Category Filters",
            placement: "bottom",
            measure: (p) => sidebarLinks(p),
          },
          {
            step: "2",
            label: zh ? "搜索、来源与排序" : "Search, source & sort",
            placement: "right",
            measure: (p) => unionBoxes([
              p.locator('main [data-slot="page-search"]'),
              p.locator('main [data-slot="page-toolbar"] [data-slot="select-trigger"]').last(),
            ]),
          },
          {
            step: "3",
            label: zh ? "待处理事项列表" : "Items needing attention",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main [role='table'], main .t-table").first()),
          },
        ],
      },
      {
        name: "tasks-list",
        route: `/w/${WORKSPACE_ID}/tasks`,
        beforeAnnotate: fitTaskListColumns,
        annotations: [
          {
            step: "1",
            label: zh ? "SkyBot 任务入口" : "Tasks in SkyBot",
            placement: "sidebar",
            measure: (p) => sidebarLinks(p, 'a[href$="/tasks"]'),
          },
          {
            step: "2",
            label: zh ? "新建任务" : "Create task",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /新建任务|New Task|Create task/i }).first()),
          },
          {
            step: "3",
            label: zh ? "任务状态、基线分支与详情操作" : "Status, Base Branch & Actions",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main .t-table").first()),
          },
        ],
      },
      {
        name: "task-flow-editor",
        route: `/w/${WORKSPACE_ID}/flows`,
        annotations: [
          {
            step: "1",
            label: zh ? "流程编排与可复用节点库切换" : "Flows & Reusable Nodes Tabs",
            placement: "bottom",
            measure: (p) => boxOf(p.locator('main [role="tablist"]').first()),
          },
          {
            step: "2",
            label: zh ? "新建 Flow Template" : "Create Flow Template",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /新建 Flow|New Flow|Create Flow/i }).first()),
          },
          {
            step: "3",
            label: zh ? "已发布流程版本与发起任务" : "Published Flow & Launch Task",
            placement: "right",
            measure: (p) => boxOf(p.locator("main .t-card, main [class*='card']").first()),
          },
        ],
      },
      {
        name: "employees-config",
        route: `/w/${WORKSPACE_ID}/my-ai?section=employees`,
        beforeAnnotate: async (p) => {
          const item = p.getByText(/客户反馈归因专员|Customer Feedback Analyst/i).first();
          if (await item.count()) {
            await item.click().catch(() => {});
            await p.waitForTimeout(450);
          }
        },
        annotations: [
          {
            step: "1",
            label: zh ? "已雇佣数字员工与创建入口" : "Hired Employees & Create",
            placement: "bottom",
            measure: (p) => sidebarLinks(p, 'a, [role="tab"]'),
          },
          {
            step: "2",
            label: zh ? "开始协作与员工状态操作" : "Start Collaboration & Actions",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /开始协作|Start Collaborat/i }).first()),
          },
          {
            step: "3",
            label: zh ? "职责指令" : "Role prompt",
            placement: "top",
            measure: (p) => boxOf(p.locator("main textarea").first()),
          },
        ],
      },
      {
        name: "knowledge-base",
        route: `/w/${WORKSPACE_ID}/knowledge`,
        annotations: [
          {
            step: "1",
            label: zh ? "知识范围与同步/质量分析导航" : "Scopes, Sync & Quality Nav",
            placement: "bottom",
            measure: (p) => sidebarLinks(p),
          },
          {
            step: "2",
            label: zh ? "检索测试与新建知识库" : "Retrieval Test & New Base",
            placement: "left",
            measure: (p) => unionBoxes([
              p.locator("main").getByRole("button", { name: /检索|Search|Test/i }).first(),
              p.locator("main").getByRole("button", { name: /新建知识库|New Knowledge/i }).first(),
            ]),
          },
          {
            step: "3",
            label: zh ? "知识库列表" : "Knowledge base list",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main .t-table").first()),
          },
        ],
      },
      {
        name: "marketplace-assets",
        route: `/w/${WORKSPACE_ID}/marketplace?type=skill`,
        annotations: [
          {
            step: "1",
            label: zh ? "四大资产分类（MCP/Skill/Flow/Node）" : "4 Asset Types (MCP/Skill/Flow/Node)",
            placement: "bottom",
            measure: (p) => sidebarLinks(p),
          },
          {
            step: "2",
            label: zh ? "搜索过滤与卡片/列表切换" : "Search & View Toggle",
            placement: "top",
            measure: (p) => boxOf(p.locator("main input").first()),
          },
          {
            step: "3",
            label: zh ? "新建 Skill 能力入口" : "Create New Skill",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /新建|New|Create/i }).first()),
          },
          {
            step: "4",
            label: zh ? "资产卡片与可见范围" : "Asset Card & Visibility Scope",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main .t-card, main [class*='card']").first()),
          },
        ],
      },
      {
        name: "connectors-auth",
        route: `/w/${WORKSPACE_ID}/connectors`,
        annotations: [
          {
            step: "1",
            label: zh ? "授权状态筛选页签" : "Authorization Status Tabs",
            placement: "bottom",
            measure: (p) => boxOf(p.locator('main [role="tablist"]').first()),
          },
          {
            step: "2",
            label: zh ? "前往能力市场关联 MCP" : "Browse Marketplace MCPs",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("link", { name: /Marketplace|Browse Capabilities|能力市场/i }).first()),
          },
          {
            step: "3",
            label: zh ? "Git、企业连接与个人凭据列表" : "Git, Enterprise & Personal Tokens",
            placement: "bottom",
            measure: (p) => unionBoxes([
              p.locator("main").getByRole("button", { name: /管理|Manage/i }).first(),
              p.locator("main").getByRole("button", { name: /配置|Configure|管理|Manage/i }).last(),
            ]),
          },
        ],
      },
      {
        name: "automations-flows",
        route: `/w/${WORKSPACE_ID}/agents/flows`,
        annotations: [
          {
            step: "1",
            label: zh ? "自动化与运行轨迹" : "Automations & traces",
            placement: "sidebar",
            measure: (p) => sidebarLinks(p, 'a[href$="/agents/flows"], a[href$="/runs"]'),
          },
          {
            step: "2",
            label: zh ? "新建自动化流程" : "New Automation Flow",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /新建流程|New|Create/i }).first()),
          },
          {
            step: "3",
            label: zh ? "定时与事件触发流程列表" : "Scheduled & Event Workflow List",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main .t-table").first()),
          },
        ],
      },
      {
        name: "dev-machine",
        route: `/w/${WORKSPACE_ID}/development-environments`,
        beforeAnnotate: async () => {
          fx.devEnvTierOverride = null;
        },
        annotations: [
          {
            step: "1",
            label: zh ? "个人持久化云电脑与规格指标" : "Cloud Computer & Resource Telemetry",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main h1, main h2").first()),
          },
          {
            step: "2",
            label: zh ? "发起会话与受控 WebTerminal" : "Start Session & WebTerminal",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /WebTerminal|Terminal|Web Terminal|发起会话|Session/i }).first()),
          },
          {
            step: "3",
            label: zh ? "托管服务协议健康状态监测" : "Managed Services Health Status",
            placement: "top-center",
            measure: (p) => boxOf(p.locator('[aria-labelledby^="managed-services-"]').first()),
          },
        ],
      },
      {
        name: "local-connector",
        route: `/w/${WORKSPACE_ID}/development-environments?tab=connector`,
        beforeNavigate: async () => {
          fx.devEnvTierOverride = "companion";
        },
        annotations: [
          {
            step: "1",
            label: zh ? "云电脑、本机连接器与扩展页签" : "Cloud Computer, Local Connector & Extensions",
            placement: "right",
            measure: (p) => unionBoxes([
              p.locator('main [role="tab"]').nth(0),
              p.locator('main [role="tab"]').nth(2),
            ]),
          },
          {
            step: "2",
            label: zh ? "桌面托盘应用在线配对状态" : "Desktop Tray App Online Status",
            placement: "bottom-right",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /管理|Manage|查看|Inspect/i }).first()),
          },
          {
            step: "3",
            label: zh ? "已授权同步的本机工程目录" : "Dispatched Local Project Directories",
            placement: "top-center",
            measure: (p) => boxOf(p.locator("main ul").first()),
          },
        ],
      },
      {
        name: "autopilot-managed-agents",
        route: `/w/${WORKSPACE_ID}/agents/managed`,
        beforeNavigate: async () => {
          fx.devEnvTierOverride = null;
        },
        annotations: [
          {
            step: "1",
            label: zh ? "托管代理与会话" : "Managed Agents & sessions",
            placement: "sidebar",
            measure: (p) => sidebarLinks(p, 'a[href$="/managed"], a[href$="/sessions"]'),
          },
          {
            step: "2",
            label: zh ? "新建 Managed Agent 入口" : "New Managed Agent",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /新建 Managed Agent|New Managed Agent/i }).first()),
          },
          {
            step: "3",
            label: zh ? "托管智能体、7 天会话数与 Token 用量" : "Managed Agents, 7d Sessions & Usage",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main .t-table").first()),
          },
        ],
      },
      {
        name: "autopilot-sessions",
        route: `/w/${WORKSPACE_ID}/agents/sessions`,
        annotations: [
          {
            step: "1",
            label: zh ? "托管代理 → Sessions" : "Managed Agents → Sessions",
            placement: "sidebar",
            measure: (p) => sidebarLinks(p, 'a[href$="/sessions"]'),
          },
          {
            step: "2",
            label: zh ? "发起测试会话与状态/Agent 快速筛选" : "Start Session & Status Filters",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /发起测试会话|Start session/i }).first()),
          },
          {
            step: "3",
            label: zh ? "多通道会话状态、轮次/Tokens 与 Trace 直达" : "Sessions, Channels, Status & Trace",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main .t-table").first()),
          },
        ],
      },
      {
        name: "autopilot-session-detail",
        route: `/w/${WORKSPACE_ID}/agents/sessions/sess-ops-01`,
        beforeAnnotate: async (p) => {
          await p.locator('main [data-slot="page-section"]').first().evaluate((section) => {
            section.scrollIntoView({ block: "start", behavior: "instant" });
          });
        },
        annotations: [
          {
            step: "1",
            label: zh ? "会话与运行环境" : "Session Metadata & Trace Binding",
            placement: "bottom",
            measure: (p) => unionBoxes([
              p.locator('main [data-slot="page-field"]').first(),
              p.locator('main [data-slot="page-field"]').filter({ hasText: "Trace ID" }),
            ]),
          },
          {
            step: "2",
            label: zh ? "MCP Ask 工具门禁待审批面板（放行/拒绝）" : "Pending MCP Tool Approval Gate",
            placement: "right",
            measure: (p) => unionBoxes([
              p.locator("main").getByRole("button", { name: /批准放行|Approve/i }).first(),
              p.locator("main").getByRole("button", { name: /拒绝调用|Deny/i }).first(),
            ]),
          },
          {
            step: "3",
            label: zh ? "对话与工具 / Trace 瀑布图 / 原始 JSON 视图" : "Conversation, Trace Waterfall & Raw Tabs",
            placement: "top",
            measure: (p) => boxOf(p.locator('main [role="tablist"]').first()),
          },
        ],
      },
      {
        name: "autopilot-usage",
        route: `/w/${WORKSPACE_ID}/cowork/dashboard`,
        annotations: [
          {
            step: "1",
            label: zh ? "工作负载、对象与时间范围" : "Workload, target & time range",
            placement: "top",
            measure: (p) => unionBoxes([
              p.locator('main [role="tablist"]').first(),
              p.locator('main [role="combobox"]').last(),
            ]),
          },
          {
            step: "2",
            label: zh ? "用量、估算成本、会话与运行次数" : "Tokens, cost, sessions & runs",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main dl").first()),
          },
          {
            step: "3",
            label: zh ? "会话明细与智能体用量" : "Sessions & agent usage",
            placement: "top-center",
            measure: (p) => unionBoxes([
              p.locator("main table").first(),
              p.locator("main table").nth(1),
            ]),
          },
        ],
      },
      {
        name: "automation-trial-workbench",
        route: `/w/${WORKSPACE_ID}/agents/flows/auto-weekly-digest`,
        beforeAnnotate: async (p) => {
          await p.getByText(/直接写指令|Write instructions directly/i).first().click();
          const trialBtn = p.locator("main").getByRole("button", { name: /^试运行$|^Test run$|^Test Run$/i }).first();
          if (await trialBtn.count()) {
            await trialBtn.click();
            await p.waitForTimeout(300);
            const inputEl = p.locator('[data-slot="inline-trial-workbench"] textarea').first();
            if (await inputEl.count()) {
              await inputEl.fill(zh ? "企业客户群" : "Enterprise Channels");
            }
            const startBtn = p.locator('[data-slot="inline-trial-workbench"]').getByRole("button", { name: /开始执行|开始试运行|Start trial|Start test/i }).first();
            if (await startBtn.count()) {
              await startBtn.click();
              const output = p.locator('[data-slot="inline-trial-workbench"] [role="tabpanel"]:visible');
              await output.waitFor();
              await output.evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
            }
          }
        },
        annotations: [
          {
            step: "1",
            label: zh ? "单/多 Agent 指令编辑区" : "Flow Instruction Editor",
            placement: "bottom-right",
            measure: (p) => boxOf(p.locator("main textarea").first()),
          },
          {
            step: "2",
            label: zh ? "确认入参并试运行" : "Inputs & test run",
            placement: "top-center",
            measure: (p) => boxOf(p.locator('[data-slot="inline-trial-workbench"] > div').first()),
          },
          {
            step: "3",
            label: zh ? "试运行结果与指令调优" : "Test output & prompt refinement",
            placement: "bottom",
            measure: (p) => boxOf(p.locator('[data-slot="inline-trial-workbench"] [role="tabpanel"]:visible')),
          },
        ],
      },
      {
        name: "openapi-keys",
        route: `/w/${WORKSPACE_ID}/openapi-keys`,
        annotations: [
          {
            step: "1",
            label: zh ? "团队 → OpenAPI 密钥管理导航" : "Team → OpenAPI Keys Nav",
            placement: "sidebar",
            measure: (p) => sidebarLinks(p, 'a[href$="/openapi-keys"]'),
          },
          {
            step: "2",
            label: zh ? "按域与资源细粒度新建 OpenAPI 密钥" : "Create Scoped OpenAPI Key",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("link", { name: /创建密钥|Create key|新建|New/i }).first().or(p.locator("main").getByRole("button", { name: /创建密钥|Create key|新建|New/i }).first())),
          },
          {
            step: "3",
            label: zh ? "Autopilot · 自动化 · 知识库密钥台账" : "Autopilot, Automation & Knowledge Keys",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main table, main .t-table").first()),
          },
        ],
      },
      {
        name: "team-settings",
        route: `/w/${WORKSPACE_ID}/workspace-settings`,
        annotations: [
          {
            step: "1",
            label: zh ? "成员、用量、成本、配额与 OpenAPI 密钥导航" : "Members, Usage, Cost, Quotas & OpenAPI Keys",
            placement: "bottom",
            measure: (p) => sidebarLinks(p),
          },
          {
            step: "2",
            label: zh ? "工作空间名称与基本信息表单" : "Workspace Identity & Settings Form",
            placement: "bottom",
            measure: (p) => boxOf(p.locator("main input").first()),
          },
          {
            step: "3",
            label: zh ? "保存工作空间设置" : "Save Workspace Settings",
            placement: "left",
            measure: (p) => boxOf(p.locator("main").getByRole("button", { name: /保存|Save/i }).first()),
          },
        ],
      },
    ];

    console.log(`\n=== Capturing ${locale} screenshots ===`);
    for (const t of targets) {
      if (t.beforeNavigate) await t.beforeNavigate();
      await go(t.route);
      if (t.beforeAnnotate) await t.beforeAnnotate(page);
      const outPath = path.join(outBase, locale, `${t.name}.png`);
      await annotateAndCapture(page, t.annotations, outPath);
      const bannerText = await page.locator("body").innerText().catch(() => "");
      const hasErr = /无法读取|加载失败|暂不可用|无法载入|状态未知|同步协议已更新|当前页面暂时无法显示|版本\/分页字段无效|could not be loaded|Failed to load|unavailable|Unable to load|Status unavailable|could not be displayed|synchronization protocol|pagination field is invalid/i.test(bannerText);
      if (hasErr) throw new Error(`Unexpected error banner in ${locale}/${t.name}`);
      console.log(`  captured ${locale}/${t.name}.png`);
    }
  });
}
