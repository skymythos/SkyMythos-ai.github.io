import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { annotateAndCapture, captureConsole } from "./capture-doc-screenshots.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const enterprise = path.resolve(root, "../skyloom-enterprises");

async function readRoles() {
  const dir = await mkdtemp(path.join(tmpdir(), "skyloom-roles-"));
  try {
    const source = path.join(dir, "roles_test.go");
    const overlay = path.join(dir, "overlay.json");
    const target = path.join(enterprise, "components/control-plane/internal/rbac/website_roles_test.go");
    await writeFile(source, `package rbac
import (
  "encoding/json"
  "os"
  "testing"
)
func TestWebsiteRoles(t *testing.T) {
  data, err := json.Marshal(map[string]any{"roles": BuiltinRoleSeeds(EditionEE), "permissions": PermissionsForEdition(EditionEE)})
  if err != nil { t.Fatal(err) }
  if err = os.WriteFile(os.Getenv("WEBSITE_ROLES"), data, 0600); err != nil { t.Fatal(err) }
}
`);
    await writeFile(overlay, JSON.stringify({ Replace: { [target]: source } }));
    const output = path.join(dir, "roles.json");
    execFileSync("go", ["test", "-count=1", "-overlay", overlay, "-run", "^TestWebsiteRoles$", "./components/control-plane/internal/rbac"], {
      cwd: enterprise, env: { ...process.env, WEBSITE_ROLES: output },
    });
    return JSON.parse(await readFile(output, "utf8"));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

const seeds = await readRoles();
const englishRolesOnly = process.argv.includes("--english-roles");

await captureConsole(async ({ page, locale, zh, fx, go, workspaceId }) => {
  if (englishRolesOnly && zh) return;
  const text = (cn, en) => zh ? cn : en;
  const visit = (route) => go(`/w/${workspaceId}/${route}`);
  const button = (name) => page.getByRole("button", { name });
  const tab = (name) => page.getByRole("tab", { name });
  const dialog = page.getByRole("dialog");
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(8000);
  async function capture(name, marks) {
    for (const [target] of marks) await target.waitFor({ state: "visible" });
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    if (errors.length || /当前页面暂时无法显示|Failed to load|无法载入|加载失败/i.test(await page.locator("body").innerText())) {
      throw new Error(`Unexpected error in ${name}: ${errors.join(", ")}`);
    }
    if (!zh && name.startsWith("roles-")) {
      const content = await page.locator("body").innerText();
      if (/\p{Script=Han}/u.test(content)) throw new Error(`Unexpected Chinese text in ${name}`);
    }
    const specs = marks.map(([target, label, placement], i) => ({
      label, step: String(i + 1), placement, measure: () => target.boundingBox(),
    }));
    await annotateAndCapture(page, specs, path.join(root, "public/sites/fusion/docs", locale, name + ".png"));
    console.log(locale, name);
  }

  fx.identity.platformRole = "admin";
  const roles = seeds.roles.map((role) => ({
    id: role.ID, slug: role.Slug, scopeType: role.ScopeType, isSystem: role.IsSystem,
    isTemplate: role.IsTemplate, permissions: role.Permissions ?? [], lockedPermissions: role.LockedPermissions ?? [],
    revision: 1, workspaceId: "", displayName: role.DisplayName, description: role.Description,
  }));
  await page.route(/\/api\/v1\/(authz\/|workspaces\/[^/]+\/roles)/, (route) => {
    const url = new URL(route.request().url());
    const scope = url.searchParams.get("scopeType") || (url.pathname.includes("workspaces") ? "workspace" : null);
    const data = url.pathname.endsWith("permissions") ? seeds.permissions
      : url.pathname.endsWith("roles") ? roles.filter((r) => !scope || r.scopeType === scope) : [];
    return route.fulfill({ json: { code: "ok", data } });
  });
  const members = ["workspace_admin", "workspace_member"].map((slug, i) => ({
    userId: i ? "user-2" : fx.identity.userId, displayName: i ? text("陈思远", "Siyuan Chen") : fx.identity.displayName,
    email: i ? "siyuan@example.com" : fx.identity.email, role: slug, roles: roles.filter((role) => role.slug === slug),
    kind: "human", status: "active", joinedAt: "2026-11-26T09:30:00Z",
  }));
  await page.route("**/workspace-access/**", (route) => route.fulfill({
    json: { code: "ok", data: route.request().url().includes("access/get") ? { members, invitations: [] } : members },
  }));

  await visit("settings?section=platform-roles");
  const expectedLabels = seeds.permissions
    .filter((permission) => permission.scopeType === "workspace")
    .map((permission) => zh ? permission.labelZh : permission.labelEn);
  const matrix = page.locator('[data-slot="rbac-matrix-workbench"]');
  await matrix.getByRole("checkbox").first().waitFor();
  const labels = await matrix.getByRole("checkbox").evaluateAll((boxes) => boxes.map((box) => box.getAttribute("aria-label")));
  if (labels.length !== expectedLabels.length || expectedLabels.some((label) => !labels.includes(label))) {
    throw new Error(`Permission labels do not match the ${locale} catalog`);
  }
  await capture("roles-matrix", [
    [page.getByRole("main").getByRole("tablist"), text("管理范围与审计", "Scope and audit logs"), "right"],
    [button(/security_auditor/), text("全局角色模板", "Global role template"), "left"],
    [page.getByRole("searchbox"), text("查找权限", "Find permissions"), "right"],
  ]);
  await tab(/IdP/).click();
  await button(/新增映射规则|Add mapping/i).click();
  await dialog.getByRole("textbox").first().fill("dept-product");
  await dialog.getByRole("combobox").last().click();
  await page.getByRole("option", { name: /workspace_viewer/ }).click();
  await capture("roles-idp", [
    [dialog.getByRole("textbox").first(), text("外部组 ID", "External group ID"), "right"],
    [dialog.getByRole("combobox").last(), text("授予的角色", "Role to grant"), "right"],
  ]);
  await visit("workspace-settings?section=roles");
  await button(/新建自定义角色|Create custom role|New custom role/i).click();
  await dialog.getByRole("textbox").first().fill(text("交付评审员", "Delivery reviewer"));
  await dialog.getByRole("textbox").nth(1).fill("delivery_reviewer");
  await dialog.getByRole("combobox").click();
  await page.getByRole("option", { name: /workspace_viewer/ }).click();
  await capture("roles-create", [
    [dialog.getByRole("textbox").nth(1), text("角色标识", "Role slug"), "right"],
    [dialog.getByRole("combobox"), text("选择克隆模板", "Base role"), "right"],
  ]);
  await visit("workspace-settings?section=members");
  await button(/分配角色|Assign roles/i).last().click();
  await dialog.getByRole("checkbox").last().click();
  await capture("roles-assign", [
    [dialog.getByText(/支持叠加多个角色|Multiple roles can be combined/), text("权限合并规则", "Combined permissions"), "right"],
    [dialog.getByRole("checkbox", { name: /FinOps/ }), text("追加成本分析", "Add cost analysis"), "left"],
  ]);

  if (englishRolesOnly) return;

  const asset = fx.marketplaceCatalog.mcp[0];
  asset.status = "active";
  asset.releases[0].digest = "a".repeat(64);
  asset.releases[0].content.mcpServers = { github: { type: "http", url: "https://github.example.com/mcp", auth: { type: "oauth" } } };
  await visit("agents/managed/new");
  await page.getByRole("tablist").first().getByRole("tab").nth(1).click();
  await tab(/2 .*MCP/).click();
  await page.getByRole("tabpanel").getByRole("button").first().click();
  await dialog.getByRole("checkbox", { name: /GitHub Enterprise/ }).click();
  await dialog.getByRole("contentinfo").getByRole("button").last().click();
  await capture("managed-agent-mcp", [
    [tab(/2 .*MCP/), text("选择 MCP", "Choose MCP servers"), "bottom"],
    [page.getByRole("tabpanel").getByRole("combobox"), text("调用方委托", "Caller delegation"), "bottom"],
    [page.getByRole("tabpanel").getByRole("button", { name: /配置工具|Configure tools/i }), text("工具权限", "Tool permissions"), "bottom"],
  ]);

  const skill = fx.marketplaceCatalog.skill[1];
  const content = `---\nname: ${skill.name}\ndescription: ${skill.description}\n---\n\n# ${skill.displayName}\n\n${skill.description}\n`;
  const draft = {
    ...skill, owner: fx.identity.userId, ownerUserId: fx.identity.userId, ownerDisplayName: fx.identity.displayName,
    workspaceId, scope: "workspace_private", sourceKind: "zip", unpublished: true,
    files: [{ path: "SKILL.md", data: Buffer.from(content).toString("base64"), mode: 420 }],
    validation: { valid: true, warnings: [], errors: [] },
  };
  await page.route("**/api/v1/capability/skill-draft-**", (route) => route.fulfill({
    json: { code: "ok", data: route.request().url().includes("list") ? [draft] : draft },
  }));
  await visit("marketplace/skills/" + skill.id);
  await button(/^(编辑|Edit)$/).click();
  await button(/^(发布版本|Publish version)$/i).click();
  await capture("skill-publish", [
    [dialog.getByRole("textbox"), text("新版本号", "New version"), "right"],
    [dialog.getByRole("contentinfo").getByRole("button").last(), text("确认发布", "Publish"), "right"],
  ]);
});
