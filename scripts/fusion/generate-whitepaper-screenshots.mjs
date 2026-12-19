#!/usr/bin/env node
import { cp, mkdir, mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import { tmpdir } from "node:os";
import sharp from "sharp";
import { captureConsole } from "./capture-doc-screenshots.mjs";

const destination = path.resolve(import.meta.dirname, "../../public/sites/fusion");
const output = await mkdtemp(path.join(tmpdir(), "harness-screens-"));
const display = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };

function configureWorkspace(fx, zh) {
  Object.assign(fx.flows[0], {
    createdBy: fx.identity.userId,
    updatedBy: fx.identity.userId,
    createdAt: fx.projects[0].createdAt,
    updatedAt: fx.projects[0].updatedAt,
  });
  const [inputs, implement, verify] = fx.flows[0].releases[0].spec.worknodes;
  implement.dependsOn = [inputs.id];
  verify.dependsOn = [implement.id];
  inputs.prompt = zh ? "阅读需求和仓库约定，记录改动范围、验收条件与风险。" : "Review the request and repository guidelines. List the scope, acceptance criteria, and risks.";
  const task = fx.acceptanceItems[0];
  fx.acceptanceItems.push({
    ...task,
    itemId: "accept-egress",
    sourceRef: { ...task.sourceRef, resourceId: "task-egress", requestId: "req-egress" },
    title: zh ? "核对生产环境的出站域名变更" : "Review changes to production egress rules",
    evidence: { ...task.evidence, name: zh ? "变更清单和连通性检查结果已提交" : "Change list and connectivity checks are ready" },
  });
  const question = fx.inboxItems[1];
  fx.inboxItems.push({
    ...question,
    id: "inbox-rollout",
    title: zh ? "请确认交付清单中的回滚负责人" : "Confirm the rollback owner for the rollout checklist",
    summary: zh ? "确认后可继续整理上线交付记录。" : "The handoff record is waiting for the owner's name.",
    sourceRef: { ...question.sourceRef, turnId: "turn-rollout" },
  });
  fx.projects[0].name = zh ? "私有化交付" : "Enterprise rollout";
  fx.conversations[0].title = zh ? "上线前安全检查" : "Pre-launch security review";
  const request = zh
    ? "参照《私有化安全与交付规范》，整理上线检查清单，附上原文出处。"
    : "Draft a go-live checklist from our rollout policy and cite the source for each check.";
  const reply = zh
    ? "已整理 **私有化交付检查清单**，依据《私有化安全与交付规范》v2.1。\n\n| 检查项 | 验收依据 | 来源 |\n| --- | --- | --- |\n| 网络出站策略 | 只允许清单内的目标域名 | § 3.2 |\n| 沙箱凭据隔离 | 运行日志中无明文凭据 | § 4.1 |\n| 备份与回滚 | 核对恢复点与回滚记录 | § 5.3 |\n\n已保存到 `rollout-checklist.md`。请确认生产域名清单。"
    : "Prepared the **rollout checklist** using the Enterprise Rollout Policy v2.1.\n\n| Check | Acceptance criteria | Source |\n| --- | --- | --- |\n| Network egress | Only approved hosts are reachable | § 3.2 |\n| Sandbox credentials | No secrets in logs | § 4.1 |\n| Rollback | Check the restore point and test record | § 5.3 |\n\nSaved as `rollout-checklist.md`. Please confirm the host list.";
  for (const [i, text] of [request, reply].entries()) {
    fx.conversationMessages[i].text = text;
    fx.conversationEvents[i].content = text;
  }
}

async function configureExamples(page, fx, zh) {
  const respond = (pattern, data) => page.route("**/api/v1/" + pattern, route =>
    route.fulfill({ json: { code: "ok", data } }));
  await respond("chat/session-files-list?*", {
    files: ["rollout-checklist.md", "approved-hosts.csv", "rollback-plan.md"].map((name, index) => ({
      name, path: name, kind: "file", size: 2150 + 450 * index, text: true, modifiedAt: fx.projects[0].updatedAt,
    })),
  });
  await respond("chat/project-ide/**/status*", { state: "stopped" });
  const material = {
    id: "review-guide", kind: "markdown", available: true,
    name: zh ? "反馈引用规范.md" : "Feedback citation guide.md",
    content: zh ? "提交周报前核对引用，记录原文链接和版本号。" : "Check each citation and include its URL and revision before submitting the report.",
  };
  await respond("cultivation/get?*", {
    employeeId: fx.employees[1].id,
    revision: 2,
    baseEmployeeRevision: fx.employees[1].revision,
    materials: [material],
    guidance: zh ? "引用产品规范时，标明来源和版本。缺少依据的结论需要人工确认。" : "Cite the source and version for each finding. Flag findings that need human review.",
    changes: [{
      id: "review-citations", target: "role", sources: [material.id], selected: true, verified: true,
      title: zh ? "补充周报引用检查" : "Check citations in weekly reports",
      before: zh ? "每周汇总客户反馈，按影响范围排序。" : "Summarize weekly feedback by impact.",
      after: zh ? "每周按影响范围汇总反馈。每条建议附上原文链接和版本号，未核实的建议单独列出。" : "Group feedback by impact. Include a link and revision for each recommendation and list unverified items separately.",
    }],
  });
  const hits = [
    [zh ? "私有化安全与交付规范" : "Enterprise rollout policy",
      zh ? "3.2 网络出站策略\n工作负载只能访问审批通过的目标域名。变更前需核对允许列表和实际访问记录。" : "3.2 Network egress\nWorkloads may only reach approved hosts. Compare the allowlist with access logs before rollout."],
    [zh ? "运行环境安全检查表" : "Runtime security checklist",
      zh ? "核对沙箱出站访问范围，检查凭据是否由受控代理注入。保存验证记录和审批结果。" : "Review sandbox egress rules and check credential injection. Retain the test results and approval record."],
    [zh ? "上线变更评审指南" : "Release review guide",
      zh ? "列出新增外部服务与负责人，附上目标主机、用途和有效期。上线前由网络管理员复核。" : "Record the owner, hostname, purpose and expiration for each new service. Request a network review before rollout."],
  ].map(([title, content], i) => ({
    knowledgeBaseId: fx.knowledgeBases[i === 2 ? 0 : 1].id,
    documentRevisionId: "v2." + (i + 1), documentId: "policy-" + i,
    chunkId: "sec-" + (3 + i), title, content, score: 0.965 - i * 0.047,
  }));
  await respond("knowledge-base/search*", hits);
}

async function render({ page, locale, zh, go, fx, workspaceId }, dark = false) {
  page.setDefaultTimeout(7500);
  const now = new Date("2026-11-26T10:10:00Z");
  fx.nowIso = () => now.toISOString();
  await page.clock.setFixedTime(now);
  configureWorkspace(fx, zh);
  await configureExamples(page, fx, zh);
  const visit = (route) => go(`/w/${workspaceId}/${route}`);
  const label = (cn, en) => page.getByText(zh ? cn : en, { exact: true }).first();
  const save = async (file, dirName = "whitepaper") => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(450);
    const home = dirName === "home/harness";
    const dir = path.join(output, home || dark ? "home/harness" : path.join(dirName, locale));
    await mkdir(dir, { recursive: true });
    const text = await page.locator("body").innerText();
    if (/当前页面暂时无法显示|正在加载|同步目录|无法读取|加载失败|could not be displayed|synchronizing directory|failed to load|loading…/i.test(text)) {
      throw new Error(`Unexpected console state: ${locale}/${file}`);
    }
    const filename = home
      ? `${locale}-${file}${dark ? "-dark" : ""}.webp`
      : dark ? `${locale}-dark.webp` : file + ".png";
    const target = path.join(dir, filename);
    const screenshot = await page.screenshot({ animations: "disabled" });
    const image = sharp(screenshot);
    if (dark || home) await image.webp({ quality: 94, smartSubsample: true }).toFile(target);
    else await image.png({ compressionLevel: 9 }).toFile(target);
    console.log(`Captured ${target}`);
  };

  const chat = () => visit("chat?mode=agent&conversation=conv-feedback-01");
  await page.setViewportSize({ width: 1800, height: 1575 });
  const reply = fx.conversationMessages.pop();
  await chat();
  await page.getByText(/私有化安全与交付规范|go-live checklist/).first().waitFor();
  await save("request", "home/harness");
  fx.conversationMessages.push(reply);
  await chat();
  await label("§ 3.2", "§ 3.2").waitFor();
  await save("response", "home/harness");
  await label("工作区", "Workspace").click();
  await label("产物", "Artifacts").click();
  await page.getByRole("tree").getByText("rollout-checklist.md").waitFor();
  await save("delivery", "home/harness");
  await page.setViewportSize(display.viewport);
  await save("skybot-project-workspace");
  if (dark) return;

  await visit("flows");
  await label("标准研发交付流程", "Standard Engineering Delivery Flow").click();
  await page.getByText("#understand", { exact: true }).first().waitFor();
  await save("tasks-execution-dag");

  await visit("agents/sessions/sess-ops-01");
  await page.getByText("sentry.issue.resolve", { exact: true }).first().waitFor();
  await page.locator('main [data-slot="page-section"]').first().evaluate(el => el.scrollIntoView({ block: "start" }));
  await save("autopilot-mcp-approval");

  await visit("my-ai?section=employees");
  await label("客户反馈归因专员", "Customer Feedback Analyst").click();
  await label("训练", "Training").click();
  await label("反馈引用规范.md", "Feedback citation guide.md").waitFor();
  await save("employees-skill-upgrade");

  await visit("knowledge/search");
  await label("直接片段检索", "Direct Chunk Retrieval").click();
  const input = page.locator('[data-slot="knowledge-direct-search-pane"] input');
  await input.fill(zh ? "上线前如何核对网络出站策略？" : "How do we check network egress before rollout?");
  await input.press("Enter");
  await page.locator('[data-slot="knowledge-direct-hit-card"]').nth(2).waitFor();
  await save("knowledge-lightrag-citation");

  await visit("inbox");
  await page.getByText(/Git Diff/i).first().waitFor();
  await save("vault-inbox-governance");

  await visit("development-environments");
  await page.getByText("dev-alex-personal").first().waitFor();
  await save("cloud-pc", "product");

  await visit("agents/flows");
  await page.getByText("auto-weekly-digest", { exact: true }).first().waitFor();
  await save("automations", "product");
}

try {
  await captureConsole(render, display);
  await captureConsole((session) => render(session, true), { ...display, theme: "dark" });
  await cp(output, destination, { recursive: true });
} finally {
  await rm(output, { recursive: true, force: true });
}
