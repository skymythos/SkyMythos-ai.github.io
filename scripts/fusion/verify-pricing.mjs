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
const report = { baseURL, errors: [], viewports: [] };
page.on("pageerror", (error) => report.errors.push(error.message));

async function verifyComparison(prefix) {
  await page.goto(`${origin}${prefix}/pricing/#comparison`, { waitUntil: "networkidle" });
  const section = page.locator("#comparison");
  const cards = section.getByRole("article");
  assert.equal(await cards.count(), 2);
  const community = cards.first();
  const enterprise = cards.last();
  const shared = prefix ? "一对一对话与多轮会话" : "Direct messages and multi-turn sessions";
  const extra = prefix ? "多智能体群聊协作" : "Multi-agent group chats";
  for (const card of [community, enterprise]) {
    assert.equal(await card.locator("h3").count(), 5);
    assert.match(await card.locator("li").filter({ hasText: shared }).innerText(), /^(包含|Included)/);
  }
  assert.match(await community.locator("li").filter({ hasText: extra }).innerText(), /^(不包含|Not included)/);
  assert.match(await enterprise.locator("li").filter({ hasText: extra }).innerText(), /^(包含|Included)/);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    const [left, right] = await cards.evaluateAll((nodes) => nodes.map((card) => ({
      rect: card.getBoundingClientRect().toJSON(),
      actions: [...card.querySelectorAll("a")].map((link) => link.getBoundingClientRect().top),
      rows: [...card.querySelectorAll("h3, li")].map((row) => ({
        label: (row.querySelector("a span:last-child") ?? row).textContent,
        top: row.getBoundingClientRect().top,
      })),
    })));
    assert(left.rect.right < right.rect.left && right.rect.right <= width);
    assert.deepEqual(left.actions, right.actions);
    assert.deepEqual(left.rows, right.rows, `Comparison alignment at ${prefix || "en"} ${width}px`);
  }

  const links = await cards.evaluateAll((nodes) => nodes.map((card) =>
    [...card.querySelectorAll("li a")].map((link) => link.href)
  ));
  assert.equal(links[0].length, 30);
  for (const [index, anchor] of ["built-in-roles", "custom-roles", "idp-mappings"].entries()) {
    const item = (card) => card.locator(`li:has(a[href$="roles-permissions#${anchor}"]), li:has(a[href$="roles-permissions/#${anchor}"])`);
    assert.match(await item(community).innerText(), index ? /^(不包含|Not included)/ : /^(包含|Included)/);
    assert.match(await item(enterprise).innerText(), /^(包含|Included)/);
  }
  assert.deepEqual(links[0], links[1]);
  const openSource = await page.locator('[aria-labelledby="oss-pricing-title"] li a')
    .evaluateAll((nodes) => nodes.map((link) => link.href));
  assert.equal(openSource.length, 6);
  const targets = new Map();
  for (const href of [...links[0], ...openSource]) {
    const url = new URL(href);
    assert.equal(url.origin, origin);
    assert(url.pathname.startsWith(`${prefix}/docs/`) && url.hash, href);
    if (!targets.has(url.pathname)) targets.set(url.pathname, new Set());
    targets.get(url.pathname).add(url.hash);
  }
  for (const [path, hashes] of targets) {
    const response = await page.goto(origin + path, { waitUntil: "domcontentloaded" });
    assert.equal(response.status(), 200, path);
    for (const hash of hashes) {
      assert.equal(await page.locator(`#nd-page ${hash}`).count(), 1, path + hash);
    }
  }
}

try {
  await verifyComparison("");
  await verifyComparison("/zh");
  await page.goto(`${baseURL}/pricing`, { waitUntil: "networkidle" });
  assert(
    await page
      .getByRole("heading", { name: "Skyloom 社区版", exact: true })
      .isVisible(),
  );
  assert(
    await page
      .getByRole("heading", { name: "Skyloom 企业版", exact: true })
      .isVisible(),
  );
  assert(
    await page
      .getByRole("heading", { name: "Harness 版本对比", exact: true })
      .isVisible(),
  );
  assert(
    await page
      .getByRole("heading", { name: "规划私有化部署与定制", exact: true })
      .isVisible(),
  );
  assert.doesNotMatch(await page.locator("main").innerText(), /SaaS|BYOC/i);
  assert.match(
    await page.getByRole("link", { name: "查看社区版使用范围" }).getAttribute("href"),
    /^\/zh\/docs\/licensing-and-support\/?#editions$/,
  );
  assert.match(
    await page
      .getByRole("link", { name: "咨询私有化部署与定制", exact: true })
      .getAttribute("href"),
    /^\/zh\/poc\/?\?enquiry=enterprise$/,
  );
  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {})),
      );
    });
    const dimensions = await page.evaluate(() => ({
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
    }));
    assert.equal(dimensions.width, dimensions.documentWidth);
    report.viewports.push(dimensions);
    if ([390, 1440].includes(width))
      await page.screenshot({
        path: `docs/design-references/fusion/pricing-${width}-light.png`,
        fullPage: true,
      });
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole("button", { name: "切换到深色主题", exact: true }).click();
  await page.screenshot({
    path: "docs/design-references/fusion/pricing-desktop-dark.png",
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "咨询私有化部署与定制", exact: true })
    .click();
  await page.waitForURL(/enquiry=enterprise/);
  assert(
    (await page.getByRole("heading", { level: 1 }).innerText()).includes(
      "咨询企业部署与报价",
    ),
  );
  await page.getByLabel("姓名", { exact: false }).fill("示例申请人");
  await page.getByLabel("公司 / 组织", { exact: false }).fill("示例企业");
  await page.getByLabel("工作邮箱", { exact: false }).fill("quote@example.com");
  await page
    .getByLabel("关注方向", { exact: false })
    .selectOption("多场景综合评估");
  await page
    .getByLabel("企业项目希望实现什么", { exact: false })
    .fill("希望评估企业部署、模型接入与服务范围，申请项目报价。");
  await page.getByRole("checkbox").check();
  await page.evaluate(() => {
    window.__mailtoClicks = [];
    document.addEventListener("click", (event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="mailto:"]') : null;
      if (anchor) {
        window.__mailtoClicks.push(anchor.getAttribute("href") || "");
        event.preventDefault();
      }
    }, true);
  });
  await page.getByRole("button", { name: "通过邮件发送项目询价", exact: true }).click();
  await page.getByRole("status").filter({ hasText: "avatr@skymythos.ai" }).waitFor();
  assert.equal(await page.locator("textarea[readonly]").count(), 0);
  const mailHref = await page
    .locator('a[href^="mailto:avatr@skymythos.ai?"]')
    .getAttribute("href");
  assert(
    mailHref &&
      mailHref.includes(encodeURIComponent("企业项目询价")) &&
      mailHref.includes("quote%40example.com"),
  );
  const triggered = await page.evaluate(() => window.__mailtoClicks);
  assert(triggered.some((href) => href.startsWith("mailto:avatr@skymythos.ai?")));
  const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
  assert(clipboardText.includes("示例企业") && clipboardText.includes("quote@example.com"));
  assert.equal(
    await page.getByLabel("工作邮箱", { exact: false }).inputValue(),
    "quote@example.com",
  );
  report.enterpriseIntentPreserved = true;
  await page.goto(`${baseURL}/poc`, { waitUntil: "networkidle" });
  assert(
    await page
      .getByRole("button", { name: "通过邮件发送 POC 申请", exact: true })
      .isVisible(),
  );
  assert.deepEqual(report.errors, []);
  fs.writeFileSync(
    "docs/research/fusion/pricing-verification.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(JSON.stringify(report));
} finally {
  await browser.close();
}
