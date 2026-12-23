import assert from "node:assert/strict";
import fs from "node:fs";

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const origin = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
// 原有中文专项回归保持使用中文路由；默认英文与切换由verify-pages覆盖。
const baseURL = `${origin}/zh`;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  permissions: ["clipboard-read", "clipboard-write"],
});
const page = await context.newPage();
const report = { baseURL, routes: [], search: [], viewports: [], errors: [] };
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") report.errors.push(message.text());
});

async function shot(name) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].filter((image) => image.getClientRects().length)
        .map((image) => {
          image.loading = "eager";
          return image.decode();
        }),
    );
  });
  await page.screenshot({
    path: `docs/design-references/fusion/docs-framework-${name}.png`,
  });
}

try {
  const docSlugs = fs
    .readdirSync("content/docs/zh", { recursive: true })
    .map((entry) => String(entry).replaceAll("\\", "/"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) =>
      file
        .slice(0, -4)
        .split("/")
        .filter((seg) => !/^\(.+\)$/.test(seg))
        .join("/"),
    )
    .map((slug) => slug.replace(/(?:^|\/)index$/, ""));
  for (const slug of docSlugs) {
    const response = await page.goto(`${baseURL}/docs/${slug}`, {
      waitUntil: "networkidle",
    });
    assert.equal(response.status(), 200);
    const title = await page.getByRole("heading", { level: 1 }).innerText();
    assert(title.length > 0);
    report.routes.push({ slug, title });
  }
  await page.goto(`${baseURL}/docs/troubleshooting`, { waitUntil: "networkidle" });
  if ((await page.locator("html").getAttribute("data-theme")) !== "dark") {
    await page
      .getByRole("button", { name: "切换到深色主题", exact: true })
      .click();
  }
  await page.waitForFunction(
    () => document.documentElement.dataset.theme === "dark",
  );
  const token = page.locator('pre [style*="--shiki-dark"]').first();
  const colors = await token.evaluate((element) => {
    const computed = getComputedStyle(element);
    const probe = document.createElement("span");
    probe.style.color = computed.getPropertyValue("--shiki-dark");
    element.parentElement.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    return { actual: computed.color, expected };
  });
  assert.equal(colors.actual, colors.expected);
  report.darkCode = colors;
  const expectedClipboard = await page.locator("pre").first().innerText();
  await page
    .getByRole("button", { name: "复制代码", exact: true })
    .first()
    .click();
  assert.equal(
    (await page.evaluate(() => navigator.clipboard.readText())).trim(),
    expectedClipboard.trim(),
  );
  report.clipboard = true;
  await shot("deployment-dark");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.getByRole("button", { name: "切换到浅色主题", exact: true }).click();
  await page.waitForFunction(
    () => document.documentElement.dataset.theme === "light",
  );
  await page.goto(`${baseURL}/docs`, { waitUntil: "networkidle" });
  const sidebarText = await page.locator("#nd-sidebar").innerText();
  assert(!sidebarText.includes("环境与部署指南"));
  assert(sidebarText.includes("技术架构与安全边界"));
  await page.getByRole("button", { name: "功能说明" }).click();
  await page.getByRole("link", { name: "连接器（Connectors）" }).waitFor();
  const roles = page.locator('#nd-sidebar a[href$="/roles-permissions"]');
  await roles.waitFor();
  assert.match(await roles.innerText(), /角色与权限/);
  assert.match(await roles.innerText(), /含企业版/);
  await page.getByRole("button", { name: "IM 渠道接入" }).click();
  await page.getByRole("link", { name: "企业 IM 接入总览" }).waitFor();
  await page.getByRole("link", { name: "飞书（Feishu）接入指南" }).waitFor();
  await page.getByRole("link", { name: "企业微信（WeCom）接入指南" }).waitFor();
  await page.getByRole("link", { name: "钉钉（DingTalk）接入指南" }).waitFor();
  await page.getByRole("button", { name: "白皮书、版本与支持" }).click();
  await page.getByRole("link", { name: "企业接入准备与 POC 验收指南" }).waitFor();
  report.sidebarStructure = true;

  const feedbackSection = page.getByRole("region", { name: "文档反馈" });
  await feedbackSection.getByRole("button", { name: "需改进" }).click();
  await feedbackSection.locator("textarea").fill("建议补充示例参数说明");
  const issueLink = feedbackSection.getByRole("link", { name: "前往 GitHub 提交 Issue" });
  const issueHref = await issueLink.getAttribute("href");
  assert(issueHref?.startsWith("https://github.com/SkyMythos-ai/SkyMythos-ai.github.io/issues/new?"));
  const issueParams = new URL(issueHref).searchParams;
  assert.equal(issueParams.get("template"), "docs_feedback.md");
  assert(issueParams.get("title")?.includes("Harness 使用指南"));
  assert(issueHref.includes("https%3A%2F%2Fskymythos.ai%2Fzh%2Fdocs%2F"));
  assert(issueParams.get("body")?.includes("建议补充示例参数说明"));
  await issueLink.evaluate((anchor) => {
    anchor.addEventListener("click", (event) => event.preventDefault(), { once: true });
  });
  await issueLink.click();
  await feedbackSection.getByRole("status").waitFor();
  report.docFeedback = true;

  const selectedText = await page.evaluate(() => {
    const root = document.querySelector("[data-doc-selection-root]");
    const heading = root?.querySelector("#core-capabilities");
    const listItem = heading?.nextElementSibling?.querySelector("li");
    if (!listItem) throw new Error("Missing #core-capabilities list item");
    listItem.scrollIntoView({ block: "center", behavior: "instant" });
    const range = document.createRange();
    range.selectNodeContents(listItem);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    const text = selection.toString().trim();
    document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
    return text;
  });
  assert(selectedText.length > 5);
  const selectionTrigger = page.getByRole("button", { name: "划线评论" });
  await selectionTrigger.waitFor();
  await selectionTrigger.click();
  const selectionDialog = page.getByRole("dialog", { name: "划线评论" });
  await selectionDialog.waitFor();
  const dialogText = await selectionDialog.innerText();
  assert(dialogText.includes(selectedText));
  assert(dialogText.includes("§ 核心能力"));
  assert(!dialogText.includes("复制章节链接"));
  await selectionDialog.locator("textarea").fill("建议为此能力补充跳转示例");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: "docs/design-references/fusion/docs-selection-comment.png",
  });
  const selectionIssueLink = selectionDialog.getByRole("link", {
    name: "前往 GitHub 提交评论",
  });
  const selectionHref = await selectionIssueLink.getAttribute("href");
  assert(
    selectionHref?.startsWith(
      "https://github.com/SkyMythos-ai/SkyMythos-ai.github.io/issues/new?",
    ),
  );
  const selectionParams = new URL(selectionHref).searchParams;
  assert.equal(selectionParams.get("template"), "docs_feedback.md");
  assert(selectionParams.get("title")?.includes("[Docs Comment]"));
  assert(selectionParams.get("title")?.includes("Harness 使用指南"));
  assert(selectionParams.get("title")?.includes("核心能力"));
  const selectionBody = selectionParams.get("body") || "";
  assert(selectionBody.includes("https://skymythos.ai/zh/docs/#core-capabilities"));
  assert(selectionBody.includes("> "));
  assert(selectionBody.includes(selectedText));
  assert(selectionBody.includes("建议为此能力补充跳转示例"));
  await selectionIssueLink.evaluate((anchor) => {
    anchor.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
  });
  await selectionIssueLink.click();
  await selectionDialog.getByRole("status").waitFor();
  await page.keyboard.press("Escape");
  await selectionDialog.waitFor({ state: "hidden" });
  report.selectionComment = true;

  await shot("index-light");

  const indexResponse = await context.request.get(`${baseURL}/search-index.json`);
  assert.equal(indexResponse.status(), 200);
  assert.match(indexResponse.headers()["content-type"], /application\/json/);
  const index = await indexResponse.json();
  assert(["advanced", "simple", "i18n"].includes(index.type));
  report.searchIndex = index.type;

  for (const query of ["员工", "持久化", "飞书", "自定义角色", "紫晶鲸鱼"]) {
    await page.keyboard.press("Meta+k");
    await page.getByRole("combobox").fill(query);
    if (query === "紫晶鲸鱼") {
      await page.getByText("未找到相关内容", { exact: true }).waitFor();
      assert.equal(await page.getByRole("option").count(), 0);
    } else {
      await page.getByRole("option").first().waitFor();
      assert((await page.getByRole("option").count()) > 0);
    }
    report.search.push({ query, count: await page.getByRole("option").count() });
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
  }
  await page.keyboard.press("Meta+k");
  const search = page.getByRole("combobox");
  await search.fill("控制面与执行面的权责分层");
  await page.getByRole("option").first().waitFor();
  await shot("search");
  await search.press("ArrowDown");
  await search.press("Enter");
  await page.waitForURL(
    (url) => url.pathname.startsWith("/zh/docs/") && url.hash.length > 1,
  );
  const anchor = decodeURIComponent(new URL(page.url()).hash.slice(1));
  assert(
    await page
      .locator("[id]")
      .evaluateAll(
        (elements, id) => elements.some((element) => element.id === id),
        anchor,
      ),
  );
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  report.keyboardSearch = true;

  report.productGuides = [];
  for (const prefix of ["/zh", ""]) {
    await page.goto(`${origin}${prefix}/docs`, { waitUntil: "networkidle" });
    const tabs = page.locator("#nd-docs-layout > div > a");
    for (const [name, path, start] of [
      ["Harness", "", "getting-started"],
      ["AI-Gateway", "/lyra", "quick-start"],
      ["Solir", "/solir", "quick-start"],
    ]) {
      const home = `${prefix}/docs${path}`;
      const tab = tabs.filter({ hasText: new RegExp(`^${name}$`) });
      if (path) await tab.click();
      await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === home);
      const overview = page.locator(".docsOverview");
      await overview.getByRole("heading", { level: 1, name: new RegExp(path === "/lyra" ? "Lyra" : name) }).waitFor();
      const enlarge = overview.getByRole("button", { name: /^(放大查看|Enlarge)/ });
      await enlarge.focus();
      await page.keyboard.press("Enter");
      await overview.locator("dialog[open]").waitFor();
      await page.keyboard.press("Escape");
      await overview.locator("dialog[open]").waitFor({ state: "hidden" });
      assert(await enlarge.evaluate((button) => button === document.activeElement));
      const quickstart = overview.getByRole("link", { name: /^(快速入门|Quickstart)$/ });
      assert.equal((await quickstart.getAttribute("href")).replace(/\/$/, ""), `${home}/${start}`);
      if (name === "Solir") {
        await overview.locator('button[aria-controls="solir-download"]').click();
        const dialog = page.locator("#solir-download[open]");
        await dialog.locator("label").filter({ hasText: "macOS" }).click();
        assert.equal(await dialog.locator('a[href$=".dmg"]').count(), 2);
        await dialog.locator("label").filter({ hasText: "Windows" }).click();
        await dialog.locator("button:disabled").waitFor();
        await page.keyboard.press("Escape");
        await quickstart.click();
        await page.locator(".docsArticleHeading h1").waitFor();
        await page.locator('#nd-page button[aria-controls="solir-download"]').waitFor();
      }
      report.productGuides.push(home);
    }
  }

  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(`${baseURL}/docs/getting-started`, {
      waitUntil: "networkidle",
    });
    await page.waitForTimeout(350);
    const dimensions = await page.evaluate(() => ({
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      articleWidth: document.querySelector("#nd-page").getBoundingClientRect()
        .width,
    }));
    assert.equal(dimensions.documentWidth, width);
    assert(dimensions.articleWidth > Math.min(300, width - 32));
    report.viewports.push(dimensions);
    if (width === 390) await shot("mobile");
    if (width === 1440) await shot("desktop");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(350);
  const menu = page.getByRole("button", { name: "打开文档导航", exact: true });
  await menu.click();
  const drawer = page.locator("#nd-sidebar-mobile");
  await drawer.waitFor();
  for (
    let index = 0;
    index < 20 && (await drawer.getAttribute("data-state")) === "open";
    index++
  ) {
    await page.keyboard.press("Tab");
  }
  await drawer.waitFor({ state: "hidden" });
  report.mobileFocusDismiss = true;
  await menu.click();
  await page.keyboard.press("Escape");
  await drawer.waitFor({ state: "hidden" });
  report.mobileEscape = true;
  await page.goto(`${baseURL}/docs/workspace-guide`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /^放大查看/ }).first().click();
  const imageViewer = page.locator("#nd-page dialog[open]");
  const viewport = imageViewer.locator("[data-zoomed]");
  assert(await viewport.evaluate((area) => area.scrollWidth > area.clientWidth && area.scrollLeft > 0));
  await imageViewer.getByRole("button", { name: "查看全图" }).click();
  assert(await viewport.evaluate((area) => area.scrollWidth === area.clientWidth));
  await imageViewer.getByRole("button", { name: "放大图片" }).click();
  await imageViewer.getByRole("button", { name: "关闭大图" }).click();
  await imageViewer.waitFor({ state: "hidden" });
  report.mobileImageViewer = true;
  assert.deepEqual(report.errors, []);
  fs.writeFileSync(
    "docs/research/fusion/docs-framework-verification.json",
    `${JSON.stringify(report, null, 2)}\n`,
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  await context.close();
  await browser.close();
}
