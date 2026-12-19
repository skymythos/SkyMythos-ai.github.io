#!/usr/bin/env node
/**
 * 只读托管 ../fusion-harness/components/console/web/dist，
 * 为岗位解决方案采集「创建数字员工（方式选择 + 三步创建表单）」中英双语真实产品截图，
 * 并按真实 DOM 几何坐标叠加高亮框、编号圆标与文字标注，输出至 public/sites/fusion/solutions/{zh,en}/。
 */
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../..");
const harnessRoot = path.resolve(repoRoot, "../fusion-harness");
const distDir = path.resolve(process.env.HARNESS_CONSOLE_DIST || path.join(harnessRoot, "components/console/web/dist"));
const outBase = path.join(repoRoot, "public/sites/fusion/solutions");

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);

const WORKSPACE_ID = "ws-enterprise-prod";
const STAMP = "2026-12-01T09:30:00Z";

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
  const wsName = zh ? "HR 与组织效能空间" : "People Ops & HR Workspace";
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
    title: zh ? "HRBP 负责人" : "Head of People Ops",
    department: zh ? "人力资源部" : "People Operations",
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

  const hrSkills = [
    {
      id: "skill-hr-compliance-quote",
      kind: "skill",
      scope: "workspace",
      name: "hr-policy-citation",
      displayName: zh ? "HR 制度原文溯源规范" : "HR Policy Citation Guard",
      description: zh
        ? "每条调整建议必须标注《员工手册》或标准模板章节与版本号，不得代签发送。"
        : "Requires every notice draft to cite the published policy version and forbids auto-sending.",
      authorUserId: identity.userId,
      authorDisplayName: userName,
      publisherKind: "user",
      latestVersion: "1.2.0",
      revision: 1,
      hasDraftChanges: false,
      maintenanceWorkspaceId: WORKSPACE_ID,
      createdAt: STAMP,
      updatedAt: STAMP,
      updatedBy: userName,
      releases: [{ version: "1.2.0", content: { description: "HR Policy Citation Guard" } }],
    },
    {
      id: "skill-citation",
      kind: "skill",
      scope: "public",
      name: "knowledge-citation-audit",
      displayName: zh ? "知识原文溯源审计" : "Knowledge Citation Audit",
      description: zh ? "强制每条结论引用已发布知识库版本号。" : "Enforces published KB revision citations.",
      authorUserId: "system",
      authorDisplayName: zh ? "平台团队" : "Platform Team",
      publisherKind: "system",
      latestVersion: "1.1.0",
      revision: 1,
      hasDraftChanges: false,
      maintenanceWorkspaceId: "",
      createdAt: STAMP,
      updatedAt: STAMP,
      updatedBy: "Platform Team",
      releases: [{ version: "1.1.0", content: { description: "Knowledge Citation Audit" } }],
    },
  ];

  const hrMcps = [
    {
      id: "mcp-feishu-kb",
      kind: "mcp",
      scope: "workspace",
      name: "lark-hr-docs-readonly",
      displayName: zh ? "飞书 HR 文档受控只读" : "Lark HR Docs Read-Only",
      description: zh
        ? "按授权读取已发布制度与纪要原文，不直接外发消息。"
        : "Reads authorized HR docs and policy sources without external side effects.",
      authorUserId: identity.userId,
      authorDisplayName: userName,
      publisherKind: "user",
      latestVersion: "1.0.0",
      revision: 1,
      hasDraftChanges: false,
      maintenanceWorkspaceId: WORKSPACE_ID,
      createdAt: STAMP,
      updatedAt: STAMP,
      updatedBy: userName,
      releases: [{ version: "1.0.0", content: { description: "Lark HR Docs Read-Only MCP" } }],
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
  ];

  return {
    identity,
    accountProfile,
    workspace: {
      id: WORKSPACE_ID,
      name: wsName,
      description: zh
        ? "用于 HR 制度问答、合规文书起草与团队数字员工协作的企业工作空间。"
        : "Enterprise workspace for HR policies, compliant drafting, and AI employees.",
      revision: 8,
      status: "active",
    },
    employees,
    marketplaceCatalog: {
      skill: hrSkills,
      mcp: hrMcps,
      flow: [],
      worknode: [],
    },
  };
}

function resolveApi(pathname, search, fx, locale) {
  const zh = locale === "zh";
  const kind = search.get("kind") || "skill";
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
    "/api/v1/chat/projects": { data: [], total: 0 },
    "/api/v1/chat/project-threads": { data: [], total: 0 },
    "/api/v1/chat/question-list": { data: [] },
    "/api/v1/task/question-list": { data: [], total: 0 },
    "/api/v1/chat/conversation-list": { data: [] },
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
      data: { items: [], count: 0, coverage: "complete", asOf: STAMP, sources: [], missingItemIds: [] },
    },
    "/api/v1/interactions/item-list": {
      data: { items: [], coverage: "complete", count: 0, knownCount: 0, asOf: STAMP },
    },
    "/api/v1/employees/list": { data: fx.employees, total: fx.employees.length },
    "/api/v1/employees/candidates": { data: [] },
    "/api/v1/employees/work-records": { data: [], total: 0 },
    "/api/v1/employees/experience": { data: { items: [], nextCursor: "" } },
    "/api/v1/learning/list": { data: [] },
    "/api/v1/learning/recalls": { data: { items: [], total: 0 } },
    "/api/v1/marketplace/asset-list": { data: filteredAssets },
    "/api/v1/capability/list": { data: [] },
    "/api/v1/capability/skill-draft-list": { data: [] },
    "/api/v1/marketplace/agent-role-tag-list": {
      data: {
        items: [
          { id: "hr", label: zh ? "人力资源" : "HR & People", builtin: true, customized: false, sortOrder: 1 },
          { id: "finance", label: zh ? "财务与风控" : "Finance", builtin: true, customized: false, sortOrder: 2 },
          { id: "engineering", label: zh ? "研发工程" : "Engineering", builtin: true, customized: false, sortOrder: 3 },
          { id: "legal", label: zh ? "法务合规" : "Legal", builtin: true, customized: false, sortOrder: 4 },
        ],
      },
    },
    "/api/v1/knowledge-base/list": { data: [], total: 0 },
    "/api/v1/resource-creation/session-get": { data: null },
  };

  if (exact[pathname]) return { matched: true, body: { code: "ok", ...exact[pathname] } };
  if (pathname.endsWith("/list") || pathname.includes("-list")) {
    return { matched: false, body: { code: "ok", data: [], total: 0 } };
  }
  return { matched: false, body: { code: "ok", data: {} } };
}

async function startStaticServer(rootDir) {
  const indexHtml = await readFile(path.join(rootDir, "index.html"));
  const server = createServer(async (req, res) => {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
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

async function annotateAndCapture(page, specs, outPath) {
  const resolved = [];
  for (const spec of specs) {
    const box = await spec.measure(page);
    if (box && box.width > 4 && box.height > 4) {
      resolved.push({ step: spec.step, label: spec.label, placement: spec.placement || "auto", box });
    } else {
      throw new Error(`Missing annotation ${spec.step} (${spec.label}) on ${outPath}`);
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
      if (item.placement === "bottom") {
        candidates.push({ x, y: y + h + 8 });
      } else if (item.placement === "top") {
        candidates.push({ x, y: y - badgeH - 8 });
      } else if (item.placement === "top-right") {
        candidates.push({ x: x + w - badgeW, y: y - badgeH - 8 });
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
    if (!b || b.width <= 0 || b.height <= 0) {
      throw new Error(`Missing or hidden annotation target: ${loc}`);
    }
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.width);
    maxY = Math.max(maxY, b.y + b.height);
  }
  if (!Number.isFinite(minX)) return null;
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

async function boxOf(locator) {
  const count = await locator.count().catch(() => 0);
  if (!count) return null;
  return locator.first().boundingBox().catch(() => null);
}

const { server, baseUrl } = await startStaticServer(distDir);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
});

try {
  for (const locale of ["zh", "en"]) {
    const zh = locale === "zh";
    const fx = buildFixtures(locale);
    const context = await browser.newContext({
      viewport: { width: 1440, height: 860 },
      deviceScaleFactor: 1.5,
    });
    await context.addInitScript((lang) => {
      window.localStorage.setItem("fusion-theme", "light");
      window.localStorage.setItem("fusion-language", lang);
    }, zh ? "zh-CN" : "en");

    const page = await context.newPage();
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      return url.origin === baseUrl ? route.continue() : route.abort();
    });

    await page.route("**/auth/enterprise/**", async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname.endsWith("/organizations")) {
        return route.fulfill({ json: { organizations: fx.identity.organizations } });
      }
      if (url.pathname.endsWith("/providers")) {
        return route.fulfill({ json: { providers: [] } });
      }
      return route.fulfill({ json: {} });
    });

    await page.route("**/api/v1/**", async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname === "/api/v1/console/state-events") {
        return route.fulfill({
          status: 200,
          headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache" },
          body: 'id: state-1\nevent: state.ready\ndata: {"eventId":"state-1","type":"state.ready","resourceId":"","revision":"1","payload":{"versions":{},"modes":{}}}\n\n',
        });
      }
      const res = resolveApi(url.pathname, url.searchParams, fx, locale);
      return route.fulfill({ json: res.body });
    });

    async function go(routePath) {
      await page.goto(`${baseUrl}${routePath}`, { waitUntil: "domcontentloaded" });
      await page.locator('[data-slot="primary-rail"][data-expanded="false"]').waitFor();
      await page.waitForLoadState("networkidle", { timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(700);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
    }

    // 1. + 创建员工 Stage 1（选择 Assistant 对话创建 / 表单自己创建）
    await go(`/w/${WORKSPACE_ID}/my-ai/agents/new`);
    const stage1Box = page.locator("textarea:visible").first();
    if (await stage1Box.count()) {
      await stage1Box.fill(
        zh
          ? "帮我创建一位「HR 员工关系合规顾问」，依据已发布的《员工手册》和标准模板起草调岗通知与绩效沟通函，每条结论附制度条款出处，外发前必须交 HRBP 人工审批。"
          : "Create an HR Relations & Compliance Advisor that drafts transfer notices and PIP letters from published policies, cites exact clauses, and stops for HRBP sign-off before sending.",
      );
      await page.waitForTimeout(200);
    }
    await annotateAndCapture(
      page,
      [
        {
          step: "1",
          label: zh ? "切换：Assistant 对话创建 / 表单自己创建" : "Switch: Create with Assistant / Form",
          placement: "right",
          measure: (p) => boxOf(p.locator('[data-slot="creation-composer-header"] [role="tablist"]').first()),
        },
        {
          step: "2",
          label: zh ? "自然语言描述岗位目标，自动生成草稿" : "Describe goal to auto-draft role",
          placement: "left",
          measure: (p) => boxOf(p.locator("textarea:visible").first()),
        },
        {
          step: "3",
          label: zh ? "快捷模板一键带入创建" : "One-click starter suggestions",
          placement: "bottom",
          measure: (p) => boxOf(p.locator('main [aria-label*="快捷入口"], main [aria-label*="Quick"]').first()),
        },
      ],
      path.join(outBase, locale, "employee-create-mode.png"),
    );

    // 2. 表单创建三步向导（1 教它做事 → 2 接入系统 → 3 试做验收）
    await go(`/w/${WORKSPACE_ID}/my-ai/agents/new?method=form&step=teach`);
    await page.locator("#employee-teach-name").fill(zh ? "HR 员工关系合规顾问" : "HR Relations & Compliance Advisor");
    await page.locator("#employee-teach-responsibility").fill(
      zh
        ? "依据已发布《员工手册》起草调岗、绩效改进及协商解除沟通文书"
        : "Draft compliant transfer notices, PIP letters, and policy memos from published handbooks",
    );
    await page.locator("#employee-teach-prompt").fill(
      zh
        ? "【角色定位】你是一名企业员工关系合规顾问。\n【必查来源】动笔前必须检索 HR 部门知识库中的现行版本；未授权文件不得推断。\n【处理动作】对照《员工手册》条款先梳理客观事实清单与风控要点，再按标准模板起草。\n【边界禁忌】严禁私自承诺补偿倍数或代发任何通知邮件，重要事项须在收件箱等待人工确认。"
        : "[Role] You are an HR Relations & Compliance Advisor.\n[Required Sources] Query published HR Knowledge Bases before drafting; never infer from unauthorized files.\n[Actions] Check factual inputs against handbook clauses, then generate the formal notice with risk notes.\n[Boundaries] Never calculate binding payouts or send emails automatically; stop for HRBP sign-off in Inbox.",
    );
    // 让底部的「使用模型」与「下一步，选择 MCP」也完整留在 1440×860 视口内
    await page.evaluate(() => {
      const editor = document.querySelector('[data-slot="employee-teach-editor"]');
      if (editor) {
        editor.style.gap = "12px";
      }
      const promptEl = document.getElementById("employee-teach-prompt");
      if (promptEl) {
        promptEl.style.minHeight = "102px";
        promptEl.style.height = "102px";
        promptEl.rows = 4;
      }
      const field = promptEl?.closest('[class*="min-h-64"]');
      if (field) {
        field.style.minHeight = "0";
        field.style.flex = "0 0 auto";
      }
    });
    await page.waitForTimeout(250);

    await annotateAndCapture(
      page,
      [
        {
          step: "1",
          label: zh ? "教它做事 → 接入系统 → 验收（可选）" : "Teach → Systems → Review (optional)",
          placement: "top-right",
          measure: (p) => boxOf(p.locator('main [role="tablist"]').first()),
        },
        {
          step: "2",
          label: zh ? "填写员工名称与负责的工作" : "Set employee name & responsibility",
          placement: "top-right",
          measure: (p) =>
            unionBoxes([
              p.locator("#employee-teach-name"),
              p.locator("#employee-teach-responsibility"),
            ]),
        },
        {
          step: "3",
          label: zh ? "填入角色 Prompt 并勾选 Skills（+ 编写新 Skill）" : "Paste Role Prompt & attach Skills",
          placement: "top-right",
          measure: (p) =>
            unionBoxes([
              p.locator("#employee-teach-prompt"),
              p.locator('[data-slot="employee-teach-editor"] a[href*="marketplace"]').first(),
              p.locator("main").getByRole("button", { name: /选择 Skills|Select Skills/i }).first(),
            ]),
        },
        {
          step: "4",
          label: zh ? "选定模型并进入下一步，选择 MCP" : "Choose Model, click Next: choose MCP",
          placement: "left",
          measure: (p) =>
            unionBoxes([
              p.locator("main").getByRole("button", { name: /下一步|Next: choose MCP/i }).first(),
              p.locator("main").getByRole("combobox").last(),
            ]),
        },
      ],
      path.join(outBase, locale, "employee-create-form.png"),
    );

    await context.close();
  }
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
