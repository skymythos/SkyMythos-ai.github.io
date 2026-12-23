#!/usr/bin/env node
/**
 * 只读托管 ../skyloom-enterprises/components/console/web/dist，
 * 为 IM 渠道接入文档采集 10 组中英双语真实 Web Console 截图，
 * 并按真实 DOM 几何坐标叠加红框、编号圆标与深色胶囊标注。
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
const ORG_ID = "org-skymythos";
const STAMP = "2026-11-28T09:30:00Z";
const PUBLIC_BASE_URL = "https://console.example.com";
const SLACK_CONNECTION_ID = "aim_72b905ac941d0382";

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

function createStore(locale, activeOrgProvider = "feishu") {
  const zh = locale === "zh";
  const wsName = zh ? "产品与研发空间" : "Product & Engineering";
  const userName = zh ? "林枚" : "Alex Chen";
  const userId = "user-alex-chen";

  const identity = {
    userId,
    displayName: userName,
    email: "alex.chen@skymythos-demo.internal",
    status: "active",
    isAdmin: true,
    isSystemAdmin: true,
    platformRole: "admin",
    workspaceMemberships: [
      {
        workspaceId: WORKSPACE_ID,
        workspaceName: wsName,
        workspacePublic: false,
        role: "workspace_admin",
        organizationId: ORG_ID,
      },
    ],
    organizations: [
      { id: ORG_ID, name: "SkyMythos Enterprise", slug: "skymythos", status: "active", revision: 1 },
    ],
    organizationMemberships: [{ organizationId: ORG_ID, role: "organization_admin" }],
  };

  const configs = {
    feishu: {
      organizationId: ORG_ID,
      id: "feishu",
      name: zh ? "飞书" : "Feishu",
      region: "feishu",
      appId: "cli_a8f91c204e7a100d",
      capabilities: { accountLogin: true, documents: true, imChatBot: true, organizationIM: true, autoProvision: true },
      externalTenantId: "ou_skymythos_cn_01",
      secretConfigured: true,
      publicBaseUrl: PUBLIC_BASE_URL,
      loginCallbackUrl: `${PUBLIC_BASE_URL}/auth/enterprise/feishu/callback`,
      loginEnabled: true,
      contentEnabled: true,
      larkCLIEnabled: true,
      messageEnabled: true,
      autoProvision: false,
      revision: 4,
      active: activeOrgProvider === "feishu",
      policyRevision: 2,
    },
    lark: {
      organizationId: ORG_ID,
      id: "lark",
      name: "Lark",
      region: "lark",
      appId: "cli_b4d72e901a3c208e",
      capabilities: { accountLogin: true, documents: true, imChatBot: true, organizationIM: true, autoProvision: true },
      externalTenantId: "ou_skymythos_intl_01",
      secretConfigured: true,
      publicBaseUrl: PUBLIC_BASE_URL,
      loginCallbackUrl: `${PUBLIC_BASE_URL}/auth/enterprise/lark/callback`,
      loginEnabled: true,
      contentEnabled: true,
      larkCLIEnabled: true,
      messageEnabled: false,
      autoProvision: true,
      revision: 2,
      active: activeOrgProvider === "lark",
      policyRevision: 2,
    },
    slack: {
      organizationId: ORG_ID,
      id: "slack",
      name: "Slack",
      region: "global",
      appId: "491028374615.819203847561",
      capabilities: { accountLogin: true, documents: true, imChatBot: false, organizationIM: true, autoProvision: true },
      externalTenantId: "T08SKYMYTHOS",
      secretConfigured: true,
      publicBaseUrl: PUBLIC_BASE_URL,
      loginCallbackUrl: `${PUBLIC_BASE_URL}/auth/enterprise/slack/callback`,
      loginEnabled: true,
      contentEnabled: true,
      messageEnabled: false,
      autoProvision: false,
      revision: 2,
      active: activeOrgProvider === "slack",
      policyRevision: 2,
    },
    wecom: {
      organizationId: ORG_ID,
      id: "wecom",
      name: zh ? "企业微信" : "WeCom",
      region: "china",
      appId: "",
      capabilities: { accountLogin: false, documents: false, imChatBot: false, organizationIM: true, autoProvision: false },
      externalTenantId: "",
      secretConfigured: false,
      publicBaseUrl: PUBLIC_BASE_URL,
      loginCallbackUrl: "",
      loginEnabled: false,
      contentEnabled: false,
      messageEnabled: false,
      autoProvision: false,
      revision: 1,
      active: activeOrgProvider === "wecom",
      policyRevision: 2,
    },
    dingtalk: {
      organizationId: ORG_ID,
      id: "dingtalk",
      name: zh ? "钉钉" : "DingTalk",
      region: "china",
      appId: "",
      capabilities: { accountLogin: false, documents: false, imChatBot: false, organizationIM: true, autoProvision: false },
      externalTenantId: "",
      secretConfigured: false,
      publicBaseUrl: PUBLIC_BASE_URL,
      loginCallbackUrl: "",
      loginEnabled: false,
      contentEnabled: false,
      messageEnabled: false,
      autoProvision: false,
      revision: 1,
      active: activeOrgProvider === "dingtalk",
      policyRevision: 2,
    },
  };

  const roleContent = {
    agentKind: "fusion_managed_role",
    schemaVersion: "v1",
    name: zh ? "代码审查专员" : "Code Review Specialist",
    description: zh
      ? "依据团队错误码与单测基线检查改动范围并汇报进展。"
      : "Reviews diffs against error-code and unit test baselines.",
    version: "1.0.0",
    instructions: zh
      ? "核对变更影响面、边界条件与测试证据，不自动合并代码。"
      : "Audit change scope, edge cases, and test evidence without auto-merging.",
    roles: ["reviewer"],
    capabilityRefs: [],
  };

  const roleAsset = {
    id: "role-review",
    kind: "agent",
    name: "role-review",
    displayName: roleContent.name,
    description: roleContent.description,
    scope: "workspace",
    status: "active",
    maintenanceWorkspaceId: WORKSPACE_ID,
    authorUserId: userId,
    authorDisplayName: userName,
    maintainerUserIds: [userId],
    draft: { content: roleContent, revision: 1, updatedBy: userName, updatedAt: STAMP },
    latestVersion: "1.0.0",
    releases: [
      {
        id: "release-review",
        assetId: "role-review",
        version: "1.0.0",
        scope: "workspace",
        content: roleContent,
        digest: "a".repeat(64),
        publishedBy: userName,
        publishedAt: STAMP,
      },
    ],
    revision: 1,
    tagRevision: 0,
    createdAt: STAMP,
    updatedAt: STAMP,
  };

  const managedAgent = {
    id: "ma-ops-triage",
    workspaceId: WORKSPACE_ID,
    slug: "ops-triage",
    name: zh ? "线上值守与告警分诊智能体" : "Production Incident Triage Agent",
    responsibility: zh ? "7×24 接收企业 IM 群 @ 与私聊消息，检索知识库与受控工具后交付结论。" : "Respond to enterprise IM @mentions and DMs 7×24 with audited tool gates.",
    sourceMode: "direct",
    model: "claude-sonnet-4",
    instructions: zh ? "先检索发布版运维 Runbook，高危变更需人工审批。" : "Check published runbooks first and request approval before mutating actions.",
    environmentId: "env-prod-auto",
    revision: 3,
    publishedVersion: 2,
    hasDraftChanges: false,
    skills: [],
    knowledge: [],
    mcpBindings: [],
    memory: { keepPerUserHistory: true, extractSharedInsights: false },
    channels: {
      openApiEnabled: true,
      imEnabled: true,
      imVersionMode: "follow_latest",
      imBindings: [
        {
          connectionId: SLACK_CONNECTION_ID,
          provider: "slack",
          enabled: true,
          botName: "Ops Triage Bot",
          appId: "A08SKYMYTHOS",
          maskedAppId: "A08S••••THOS",
          health: "ready",
          statusText: zh ? "已就绪" : "Ready",
          webhookUrl: `${PUBLIC_BASE_URL}/api/v1/autopilot/im/connections/${SLACK_CONNECTION_ID}/events`,
          updatedAt: STAMP,
        },
      ],
    },
    createdAt: STAMP,
    updatedAt: STAMP,
  };

  return {
    zh,
    identity,
    configs,
    roleAsset,
    managedAgent,
    roleOrgProvider: activeOrgProvider,
    sync: {
      "enterprise-feishu": { documentSyncEnabled: true, revision: 2 },
      "enterprise-lark": { documentSyncEnabled: true, revision: 2 },
    },
  };
}

function storeProviders(store) {
  return ["lark", "feishu", "slack", "wecom", "dingtalk"].map((id) => {
    const cfg = store.configs[id];
    const loginEnabled = cfg.active && cfg.loginEnabled;
    const imOnlyEnabled = cfg.active && (id === "wecom" || id === "dingtalk");
    return {
      organizationId: ORG_ID,
      id,
      name: cfg.name,
      enabled: loginEnabled || cfg.contentEnabled || cfg.messageEnabled || imOnlyEnabled,
      loginEnabled,
      contentGrantEnabled: cfg.contentEnabled,
      messageEnabled: cfg.messageEnabled,
      active: cfg.active,
      capabilities: cfg.capabilities,
    };
  });
}

function resolveApi(pathname, search, store, locale) {
  const zh = locale === "zh";
  const providers = storeProviders(store);

  if (pathname === "/api/v1/auth/me") return { matched: true, data: store.identity };
  if (pathname === "/api/v1/workspace-access/member-directory") {
    const { userId, displayName, email, status } = store.identity;
    return { matched: true, data: [{ userId, displayName, email, status, role: "workspace_admin" }] };
  }
  if (pathname === "/api/v1/chat/model-list-available") {
    const gatewayId = "gw-enterprise";
    const model = store.managedAgent.model;
    return {
      matched: true,
      data: {
        models: [{ modelRef: { gatewayId, model }, gatewayId, modelId: model, displayName: "Claude Sonnet 4", supportedProtocols: ["anthropic-messages"] }],
      },
    };
  }
  if (pathname === "/api/v1/organization/list") {
    return {
      matched: true,
      data: [
        {
          id: ORG_ID,
          slug: "skymythos",
          name: "SkyMythos Enterprise",
          status: "active",
          revision: 1,
          createdAt: STAMP,
          updatedAt: STAMP,
          enterpriseProviders: providers,
        },
      ],
    };
  }
  if (pathname === "/api/v1/workspace/list") {
    return {
      matched: true,
      data: [
        {
          id: WORKSPACE_ID,
          organizationId: ORG_ID,
          name: zh ? "产品与研发空间" : "Product & Engineering",
          region: "ap-southeast-1",
          status: "active",
          revision: 1,
          public: false,
          createdAt: STAMP,
          updatedAt: STAMP,
        },
      ],
    };
  }
  if (pathname === "/api/v1/workspace/get") {
    return {
      matched: true,
      data: {
        id: WORKSPACE_ID,
        organizationId: ORG_ID,
        name: zh ? "产品与研发空间" : "Product & Engineering",
        description: zh ? "企业研发与协作空间" : "Enterprise engineering and collaboration workspace",
        revision: 4,
        status: "active",
      },
    };
  }
  if (pathname === "/api/v1/account/profile-get") {
    return {
      matched: true,
      data: {
        ...store.identity,
        title: zh ? "平台研发负责人" : "Staff Platform Engineer",
        department: zh ? "产品研发中心" : "Engineering",
        timezone: "Asia/Shanghai",
        language: zh ? "zh-CN" : "en",
        theme: "light",
        revision: 1,
        userRevision: 1,
        updatedAt: STAMP,
      },
    };
  }
  if (pathname === "/api/v1/account/onboarding-get") {
    return { matched: true, data: { version: 1, revision: 1, setupCompleted: true, tourCompleted: true, tourDismissed: true } };
  }
  if (pathname === "/api/v1/account/onboarding-requirements") {
    return { matched: true, data: { embeddingRequired: false } };
  }
  if (pathname === "/api/v1/account/onboarding-hidden-connectors") {
    return { matched: true, data: { ids: [] } };
  }
  if (pathname === "/api/v1/account/maas-get") {
    return { matched: true, data: { selected: true, state: "configured", canRetry: false } };
  }
  if (pathname === "/api/v1/enterprise-connector/get") {
    const p = search.get("provider") || "feishu";
    return { matched: true, data: store.configs[p] ?? store.configs.feishu };
  }
  if (pathname === "/api/v1/enterprise-connector/message-status") {
    const p = search.get("provider") || "feishu";
    return {
      matched: true,
      data: {
        provider: p,
        revision: store.configs[p]?.revision ?? 1,
        state: store.configs[p]?.messageEnabled ? "connected" : "disabled",
        updatedAt: STAMP,
      },
    };
  }
  if (pathname === "/api/v1/knowledge-sync/catalog") {
    return {
      matched: true,
      data: {
        canManage: true,
        canManageCapabilities: true,
        knowledgeBases: [],
        sources: ["feishu", "lark"].map((id) => {
          const cap = store.sync[`enterprise-${id}`];
          return {
            sourceType: id,
            connectorId: `enterprise-${id}`,
            name: id === "feishu" ? (zh ? "飞书" : "Feishu") : "Lark",
            enabled: Boolean(store.configs[id].contentEnabled),
            exposed: true,
            documentSyncEnabled: cap.documentSyncEnabled,
            available: Boolean(store.configs[id].contentEnabled && cap.documentSyncEnabled),
            revision: cap.revision,
          };
        }),
      },
    };
  }
  if (pathname === "/api/v1/marketplace/asset-get") {
    return { matched: true, data: store.roleAsset };
  }
  if (pathname === "/api/v1/marketplace/agent-role-tag-list") {
    return {
      matched: true,
      data: {
        items: [
          { id: "tag-eng", slug: "engineering", name: zh ? "软件研发" : "Engineering" },
          { id: "tag-ops", slug: "operations", name: zh ? "协同运营" : "Operations" },
        ],
      },
    };
  }
  if (pathname === "/api/v1/role-im-binding/get") {
    const p = store.roleOrgProvider;
    const cfg = store.configs[p];
    return {
      matched: true,
      data: {
        agentAssetId: "role-review",
        organization: {
          state: "configured",
          providerId: p,
          providerName: cfg.name,
        },
        capabilities: {
          canBind: true,
          canRotateCredentials: false,
          canEnable: false,
          canDisable: false,
          canUnbind: false,
          canVerify: false,
        },
        management: {
          bindingRevision: 0,
          configRevision: "p2.o1",
          bindingGeneration: 1,
          credentialConfigured: false,
          organizationChanged: false,
          managePath: "creator",
        },
      },
    };
  }
  if (pathname === "/api/v1/account/login-methods") {
    return { matched: true, data: { passwordEnabled: true, providers: [] } };
  }
  if (pathname.endsWith("/usage")) return { matched: true, data: [] };
  if (pathname === "/api/v1/autopilot/published-agents") return { matched: true, data: [{ agentId: "ma-ops-triage", version: 2, name: store.managedAgent.name, compatibility: "available" }] };
  const agentPath = `/api/v1/autopilot/agents/${store.managedAgent.id}`;
  if (pathname === "/api/v1/autopilot/agents") return { matched: true, data: [store.managedAgent] };
  if (pathname === agentPath) return { matched: true, data: store.managedAgent };
  if (pathname === `${agentPath}/group-bindings`) return { matched: true, data: [] };
  if (pathname === `${agentPath}/im-quota`) {
    return {
      matched: true,
      data: {
        workspaceId: WORKSPACE_ID, agentId: store.managedAgent.id, enabled: false,
        windowKind: "monthly", timezone: "Asia/Shanghai", maxTurns: 0, maxTokens: 0, maxCostMicros: 0, revision: 1,
      },
    };
  }
  if (pathname === "/api/v1/environment-config/environments") {
    return {
      matched: true,
      data: [
        {
          id: "env-prod-auto",
          workspaceId: WORKSPACE_ID,
          scope: "workspace",
          name: zh ? "企业自动化标准沙箱" : "Enterprise Automation Sandbox",
          runtimeImageId: "img-auto-v2.4",
          capabilities: [],
          capabilitiesConfigured: true,
          revision: 2,
          createdAt: STAMP,
          updatedAt: STAMP,
        },
      ],
    };
  }
  if (pathname === "/api/v1/environment-config/environments/details") {
    return {
      matched: true,
      data: [{ environmentId: "env-prod-auto", values: [], variables: [], users: [] }],
    };
  }
  if (pathname === "/api/v1/sandbox-runtime/options") {
    return {
      matched: true,
      data: {
        options: [{ runtimeId: "codex", displayName: "Codex Runtime", available: true }],
        defaultRuntimeId: "codex",
        images: [{ id: "img-auto-v2.4", name: "Automation Runtime v2.4", tag: "v2.4", default: true }],
      },
    };
  }
  if (pathname === "/api/v1/openapi-keys/scope-catalog") {
    return { matched: true, data: { workspaceId: WORKSPACE_ID, activeCount: 0, maxActive: 50, scopes: [] } };
  }
  if (pathname === "/api/v1/openapi-keys/list") {
    return { matched: true, data: [] };
  }
  if (pathname === "/api/v1/chat/inbox-list") {
    return { matched: true, data: { items: [], count: 0, coverage: "complete", asOf: STAMP, sources: [], missingItemIds: [] } };
  }
  if (pathname === "/api/v1/interactions/item-list") {
    return { matched: true, data: { items: [], coverage: "complete", count: 0, knownCount: 0, asOf: STAMP } };
  }
  if (pathname.endsWith("/list") || pathname.includes("-list") || pathname.endsWith("/status")) {
    return { matched: false, data: [] };
  }
  return { matched: false, data: {} };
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
  const viewport = page.viewportSize();
  for (const spec of specs) {
    const box = await spec.measure(page);
    if (!box || box.width <= 4 || box.height <= 4) {
      throw new Error(`Annotation ${spec.step} (${spec.label}) missing box on ${outPath}`);
    }
    if (box.x < 4 || box.y < 4 || box.x + box.width > viewport.width - 4 || box.y + box.height > viewport.height - 4) {
      throw new Error(`Annotation ${spec.step} (${spec.label}) outside viewport on ${outPath}`);
    }
    resolved.push({ step: spec.step, label: spec.label, placement: spec.placement || "auto", box });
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
      } else if (item.placement === "bottom-right") {
        candidates.push({ x: x + w - badgeW, y: y + h + 8 });
      } else if (item.placement === "top") {
        candidates.push({ x, y: y - badgeH - 8 });
      } else if (item.placement === "top-right") {
        candidates.push({ x: x + w - badgeW, y: y - badgeH - 8 });
      } else if (item.placement === "top-center") {
        candidates.push({ x: x + Math.round((w - badgeW) / 2), y: y - badgeH - 8 });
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
  await page.screenshot({ path: outPath, animations: "disabled", caret: "hide" });
}

async function boxOf(locator) {
  const count = await locator.count().catch(() => 0);
  if (!count) return null;
  return locator.first().boundingBox().catch(() => null);
}

async function unionBoxes(locators) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const loc of locators) {
    const b = await loc.boundingBox();
    if (!b || b.width <= 0 || b.height <= 0) return null;
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.width);
    maxY = Math.max(maxY, b.y + b.height);
  }
  if (!Number.isFinite(minX)) return null;
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

const { server, baseUrl } = await startStaticServer(distDir);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
});

try {
  for (const locale of ["zh", "en"]) {
    const zh = locale === "zh";
    let currentStore = createStore(locale, "feishu");
    const context = await browser.newContext({
      viewport: { width: 1620, height: 1100 },
      deviceScaleFactor: 1.5,
    });
    await context.addInitScript((lang) => {
      window.localStorage.setItem("fusion-theme", "light");
      window.localStorage.setItem("fusion-language", lang);
    }, zh ? "zh-CN" : "en");

    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.route("**/*", (route) => new URL(route.request().url()).origin === baseUrl ? route.continue() : route.abort());

    await page.route("**/auth/enterprise/**", async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname.endsWith("/providers")) {
        return route.fulfill({ json: { providers: storeProviders(currentStore) } });
      }
      return route.fulfill({ json: {} });
    });

    await page.route("**/auth/identity-link", async (route) => {
      return route.fulfill({
        json: {
          hasPassword: true,
          canUnbind: true,
          activeProvider: { id: "feishu", name: zh ? "飞书" : "Feishu" },
          linked: { provider: "feishu", providerName: zh ? "飞书" : "Feishu", createdAt: STAMP },
        },
      });
    });

    await page.route("**/auth/password", async (route) => {
      return route.fulfill({
        json: {
          hasPassword: true,
        },
      });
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
      const res = resolveApi(url.pathname, url.searchParams, currentStore, locale);
      return route.fulfill({ json: { code: "ok", info: "", data: res.data, ...(Array.isArray(res.data) ? { total: res.data.length } : {}) } });
    });

    async function go(routePath) {
      await page.goto(`${baseUrl}${routePath}`, { waitUntil: "domcontentloaded" });
      await page.locator('[data-slot="primary-rail"][data-expanded="false"]').waitFor();
    }

    async function captureTarget(name, routePath, specs, beforeAnnotate) {
      const hasBotSettings = ["im-feishu-settings", "im-lark-settings"].includes(name);
      await page.setViewportSize(hasBotSettings
        ? { width: 1782, height: 1540 }
        : { width: 1620, height: name === "im-slack-settings" ? 1400 : 1100 });
      await go(routePath);
      if (beforeAnnotate) await beforeAnnotate(page);
      await page.evaluate(async () => { await document.fonts.ready; });
      const outPath = path.join(outBase, locale, `${name}.png`);
      const bodyText = await page.locator("body").innerText();
      const hasErr = /无法读取|加载失败|暂不可用|无法载入|无法显示|无访问权限|could not be loaded|Failed to load|Unable to load|could not be displayed|Access denied/i.test(bodyText);
      const hasHan = !zh && /\p{Script=Han}/u.test(bodyText);
      if (hasErr || hasHan || errors.length) {
        throw new Error(`Quality gate failed for ${locale}/${name}.png: errBanner=${hasErr}, hanInEn=${hasHan}, errors=${errors.join(", ")}`);
      }
      await annotateAndCapture(page, specs, outPath);
      console.log(`  captured ${locale}/${name}.png (${specs.length} annotations)`);
    }

    console.log(`\n=== Capturing IM screenshots (${locale}) ===`);

    // 1. 组织企业 IM 总览列表
    currentStore = createStore(locale, "feishu");
    await captureTarget(
      "im-channels-overview",
      `/w/${WORKSPACE_ID}/settings?section=platform-im`,
      [
        {
          step: "1",
          label: zh ? "企业 IM 5 大渠道目录" : "5 Enterprise IM Channels",
          placement: "bottom",
          measure: (p) => boxOf(p.getByRole("main").getByRole("list").filter({ has: p.locator("#enterprise-channel-feishu") })),
        },
        {
          step: "2",
          label: zh ? "当前激活组织身份源" : "Active Org Identity Provider",
          placement: "right",
          measure: (p) => p.getByText(zh ? "当前组织身份源" : "Current organization identity provider", { exact: true }).evaluate((node) => {
            const range = document.createRange();
            range.selectNodeContents(node);
            return range.getBoundingClientRect().toJSON();
          }),
        },
        {
          step: "3",
          label: zh ? "进入单渠道详情配置" : "Open Channel Settings",
          placement: "top-right",
          measure: (p) => boxOf(p.locator("#enterprise-channel-feishu")),
        },
      ],
      async (p) => {
        await p.locator("#enterprise-channel-feishu").waitFor();
      },
    );

    // 2. 飞书配置详情
    currentStore = createStore(locale, "feishu");
    await captureTarget(
      "im-feishu-settings",
      `/w/${WORKSPACE_ID}/settings/enterprise-im/feishu`,
      [
        {
          step: "1",
          label: zh ? "应用凭据与租户自动识别" : "Credentials & Tenant Check",
          placement: "top-right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration")),
        },
        {
          step: "2",
          label: zh ? "唯一 OAuth 回调地址" : "Single OAuth Callback URL",
          placement: "bottom-right",
          measure: (p) => boxOf(p.locator('[data-slot="enterprise-provider-detail"] code').first().locator("..")),
        },
        {
          step: "3",
          label: zh ? "平台 Bot · 登录 · 内容授权" : "Bot, SSO & Content Grants",
          placement: "top-right",
          measure: (p) => boxOf(p.locator('[data-slot="enterprise-capabilities"]')),
        },
      ],
      async (p) => {
        await p.locator('[data-slot="enterprise-provider-detail"]').waitFor();
        await p.locator("#enterprise-document-sync-enabled").waitFor();
      },
    );

    // 3. Lark 配置详情
    currentStore = createStore(locale, "lark");
    currentStore.configs.feishu.messageEnabled = false;
    currentStore.configs.lark.messageEnabled = true;
    await captureTarget(
      "im-lark-settings",
      `/w/${WORKSPACE_ID}/settings/enterprise-im/lark`,
      [
        {
          step: "1",
          label: zh ? "国际版 Lark 应用凭据" : "Lark App Credentials",
          placement: "top-right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration")),
        },
        {
          step: "2",
          label: zh ? "Lark 专属回调路径" : "Lark OAuth Callback URL",
          placement: "bottom-right",
          measure: (p) => boxOf(p.locator('[data-slot="enterprise-provider-detail"] code').first().locator("..")),
        },
        {
          step: "3",
          label: zh ? "平台 Bot 与个人内容授权" : "Bot and personal content grants",
          placement: "top-right",
          measure: (p) => boxOf(p.locator('[data-slot="enterprise-capabilities"]')),
        },
      ],
      async (p) => {
        await p.locator('[data-slot="enterprise-provider-detail"]').waitFor();
        await p.locator("#enterprise-document-sync-enabled").waitFor();
      },
    );

    // 4. Slack 配置详情
    currentStore = createStore(locale, "slack");
    currentStore.configs.feishu.messageEnabled = false;
    await captureTarget(
      "im-slack-settings",
      `/w/${WORKSPACE_ID}/settings/enterprise-im/slack`,
      [
        {
          step: "1",
          label: zh ? "Client 凭据与 Workspace ID" : "Client Keys & Workspace ID",
          placement: "top-right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration")),
        },
        {
          step: "2",
          label: zh ? "Slack OAuth 回调地址" : "Slack OAuth Callback URL",
          placement: "bottom-right",
          measure: (p) => boxOf(p.locator('[data-slot="enterprise-provider-detail"] code').first().locator("..")),
        },
        {
          step: "3",
          label: zh ? "企业登录与个人授权" : "Enterprise SSO & Grants",
          placement: "top-right",
          measure: (p) => boxOf(p.locator('[data-slot="enterprise-capabilities"]')),
        },
      ],
      async (p) => {
        await p.locator('[data-slot="enterprise-provider-detail"]').waitFor();
        await p.locator("#enterprise-tenant-id").waitFor();
      },
    );

    // 5. Slack Managed Agent 独立 Bot 接入配置
    currentStore = createStore(locale, "slack");
    await captureTarget(
      "im-slack-managed-agent",
      `/w/${WORKSPACE_ID}/agents/managed/ma-ops-triage`,
      [
        {
          step: "1",
          label: zh ? "Slack 渠道配置" : "Slack Channel Configuration",
          placement: "right",
          measure: (p) => boxOf(p.getByRole("dialog").getByText(/Slack 配置|Slack configuration/i).first()),
        },
        {
          step: "2",
          label: zh ? "通道开关与回调地址" : "Channel toggle and callback",
          placement: "left",
          measure: (p) => unionBoxes([p.getByRole("dialog").getByRole("switch").first(), p.getByRole("dialog").getByRole("button", { name: /复制|Copy/i }).first().locator("..")]),
        },
        {
          step: "3",
          label: zh ? "App ID · Bot Token · Signing Secret" : "App ID, Bot Token & Signing Secret",
          placement: "left",
          measure: (p) => unionBoxes([
            p.locator('label[for="im-slack-appId"]'),
            p.locator("#im-slack-signingSecret"),
          ]),
        },
      ],
      async (p) => {
        await p.getByRole("main").getByRole("tab", { name: /^(概览|Overview)$/ }).click();
        await p.getByRole("main").getByRole("button", { name: /Slack/i }).click();
        await p.locator("#im-slack-appId").waitFor();
        await p.getByRole("dialog").getByText(currentStore.managedAgent.channels.imBindings[0].webhookUrl).waitFor();
        await p.locator("#im-slack-appId").fill("A08SKYMYTHOS");
        await p.locator("#im-slack-botToken").fill("xoxb-sample-bot-token");
        await p.locator("#im-slack-signingSecret").fill("sample-signing-secret");
        await p.waitForTimeout(500);
      },
    );

    // 6. 企业微信组织渠道详情
    currentStore = createStore(locale, "wecom");
    await captureTarget(
      "im-wecom-settings",
      `/w/${WORKSPACE_ID}/settings/enterprise-im/wecom`,
      [
        {
          step: "1",
          label: zh ? "企业微信组织 IM 渠道" : "WeCom Organization Channel",
          placement: "right",
          measure: (p) => boxOf(p.locator('[data-slot="page-header"] h1 span')),
        },
        {
          step: "2",
          label: zh ? "仅 IM 协同说明（无 SSO）" : "IM-Only Scope Notice",
          placement: "bottom-right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration p").first()),
        },
        {
          step: "3",
          label: zh ? "当前组织 IM 渠道状态" : "Active IM Channel Status",
          placement: "right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration button").first()),
        },
      ],
      async (p) => {
        await p.locator('[data-slot="enterprise-provider-detail"]').waitFor();
      },
    );

    // 7. 企业微信 Managed Agent 独立 Bot 绑定
    currentStore = createStore(locale, "wecom");
    await captureTarget(
      "im-wecom-managed-agent",
      `/w/${WORKSPACE_ID}/agents/managed/ma-ops-triage`,
      [
        {
          step: "1",
          label: zh ? "企业微信渠道配置" : "WeCom Channel Configuration",
          placement: "right",
          measure: (p) => boxOf(p.getByRole("dialog").getByText(/企业微信|WeCom/).first()),
        },
        {
          step: "2",
          label: zh ? "名称、版本模式与凭据" : "Name, version mode and credentials",
          placement: "left",
          measure: (p) => unionBoxes([
            p.locator('label[for="im-bot-name-wecom"]'),
            p.locator("#im-wecom-secret"),
          ]),
        },
        {
          step: "3",
          label: zh ? "校验并绑定通道" : "Verify and bind",
          placement: "right",
          measure: (p) => boxOf(p.getByRole("dialog").getByRole("button", { name: /校验并绑定通道|Verify.*bind|Bind.*channel/i }).first()),
        },
      ],
      async (p) => {
        await p.getByRole("main").getByRole("tab", { name: /^(概览|Overview)$/ }).click();
        await p.getByRole("main").getByRole("button", { name: /企业微信|WeCom/i }).click();
        await p.locator("#im-wecom-botId").waitFor();
        await p.locator("#im-bot-name-wecom").fill(zh ? "企业微信值守助手" : "WeCom Ops Bot");
        await p.locator("#im-wecom-botId").fill("wecom_aibot_01");
        await p.locator("#im-wecom-secret").fill("sample-wecom-secret");
        await p.waitForTimeout(500);
      },
    );

    // 8. 钉钉组织渠道详情
    currentStore = createStore(locale, "dingtalk");
    await captureTarget(
      "im-dingtalk-settings",
      `/w/${WORKSPACE_ID}/settings/enterprise-im/dingtalk`,
      [
        {
          step: "1",
          label: zh ? "钉钉组织 IM 渠道" : "DingTalk Organization Channel",
          placement: "right",
          measure: (p) => boxOf(p.locator('[data-slot="page-header"] h1 span')),
        },
        {
          step: "2",
          label: zh ? "仅 IM 协同说明（无 SSO）" : "IM-Only Scope Notice",
          placement: "bottom-right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration p").first()),
        },
        {
          step: "3",
          label: zh ? "当前组织 IM 渠道状态" : "Active IM Channel Status",
          placement: "right",
          measure: (p) => boxOf(p.locator("#enterprise-provider-configuration button").first()),
        },
      ],
      async (p) => {
        await p.locator('[data-slot="enterprise-provider-detail"]').waitFor();
      },
    );

    // 9. 钉钉 Managed Agent 独立 Bot 绑定
    currentStore = createStore(locale, "dingtalk");
    await captureTarget(
      "im-dingtalk-managed-agent",
      `/w/${WORKSPACE_ID}/agents/managed/ma-ops-triage`,
      [
        {
          step: "1",
          label: zh ? "钉钉渠道配置" : "DingTalk Channel Configuration",
          placement: "right",
          measure: (p) => boxOf(p.getByRole("dialog").getByText(/钉钉|DingTalk/).first()),
        },
        {
          step: "2",
          label: zh ? "钉钉应用凭据" : "DingTalk app credentials",
          placement: "left",
          measure: (p) => unionBoxes([
            p.locator('label[for="im-dingtalk-appKey"]'),
            p.locator("#im-dingtalk-robotCode"),
          ]),
        },
        {
          step: "3",
          label: zh ? "校验并绑定通道" : "Verify and bind",
          placement: "right",
          measure: (p) => boxOf(p.getByRole("dialog").getByRole("button", { name: /校验并绑定通道|Verify.*bind|Bind.*channel/i }).first()),
        },
      ],
      async (p) => {
        await p.getByRole("main").getByRole("tab", { name: /^(概览|Overview)$/ }).click();
        await p.getByRole("main").getByRole("button", { name: /钉钉|DingTalk/i }).click();
        await p.locator("#im-dingtalk-appKey").waitFor();
        await p.locator("#im-bot-name-dingtalk").fill(zh ? "钉钉值守助手" : "DingTalk Ops Bot");
        await p.locator("#im-dingtalk-appKey").fill("ding_app_key_01");
        await p.locator("#im-dingtalk-appSecret").fill("sample-dingtalk-secret");
        await p.locator("#im-dingtalk-robotCode").fill("ding_robot_code_01");
        await p.waitForTimeout(500);
      },
    );

    // 10. 个人账户 1:1 企业 IM 身份绑定
    currentStore = createStore(locale, "feishu");
    await captureTarget(
      "account-im-linking",
      `/account/profile#login-methods`,
      [
        {
          step: "1",
          label: zh ? "个人账户「登录方式」管理区" : "Account Profile Login Methods",
          placement: "top-center",
          measure: (p) => boxOf(p.locator("#login-methods")),
        },
        {
          step: "2",
          label: zh ? "1:1 企业 IM 身份绑定状态与换绑/解绑" : "1:1 Enterprise IM Link & Controls",
          placement: "bottom-right",
          measure: (p) => boxOf(p.locator("#login-methods").getByRole("button", { name: /更换绑定|解绑|Rebind|Unbind|绑定/i }).first().locator("..")),
        },
      ],
      async (p) => {
        await p.locator("#login-methods").waitFor();
        await p.locator("#login-methods").scrollIntoViewIfNeeded();
        await p.waitForTimeout(250);
      },
    );

    await context.close();
  }
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
