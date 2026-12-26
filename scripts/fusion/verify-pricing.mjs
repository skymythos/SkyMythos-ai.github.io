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
await page.route("**/*", async (route) => {
  if (route.request().method() === "POST") {
    report.errors.push(`Blocked POST: ${route.request().url()}`);
    await route.abort();
    return;
  }
  await route.continue();
});

async function verifyComparison(prefix) {
  await page.goto(`${origin}${prefix}/pricing/#comparison`, { waitUntil: "networkidle" });
  const comparison = page.locator("#comparison");
  const features = page.locator("#features");
  assert.equal(await comparison.evaluate((section) => {
    const sections = [...document.querySelectorAll("main section")];
    return sections[sections.indexOf(section) + 1]?.id;
  }), "features");
  const cards = comparison.getByRole("article");
  assert.equal(await cards.count(), 2);
  assert.equal(await cards.locator("img").count(), 2);
  const illustrations = await cards.locator("img").evaluateAll((images) =>
    Promise.all(images.map(async (image) => {
      await image.decode();
      return [new URL(image.currentSrc).pathname, image.getAttribute("alt"), image.naturalWidth > 0];
    })),
  );
  assert.deepEqual(illustrations, ["community", "enterprise"].map((id) => [
    `/sites/fusion/pricing/${id}.svg`, "", true,
  ]));
  const community = cards.first();
  const enterprise = cards.last();
  const labels = prefix ? {
    names: ["Skyloom 社区版", "Skyloom 企业版"],
    prices: ["免费自用", "按项目报价"],
    actions: [["查看许可范围", "阅读使用指南"], ["咨询部署与定制", "申请场景试点"]],
    groups: ["智能体与团队协作", "安全与审计", "研发与交付", "知识库与数字员工", "部署与支持"],
    columns: ["社区版", "企业版"],
    all: "全部功能",
    differences: "仅看差异",
    included: "包含",
    excluded: "不包含",
    shared: "一对一对话与多轮会话",
    extra: "多智能体群聊协作",
  } : {
    names: ["Skyloom Community", "Skyloom Enterprise"],
    prices: ["Free for internal use", "Custom quote"],
    actions: [["License terms", "Read the guide"], ["Get a quote", "Request a pilot"]],
    groups: ["Agents and collaboration", "Security and auditing", "Engineering and delivery", "Knowledge and digital employees", "Deployment and support"],
    columns: ["Community", "Enterprise"],
    all: "All features",
    differences: "Differences",
    included: "Included",
    excluded: "Not included",
    shared: "Direct messages and multi-turn sessions",
    extra: "Multi-agent group chats",
  };
  for (const [index, card] of [community, enterprise].entries()) {
    assert(await card.getByRole("heading", { name: labels.names[index], exact: true }).isVisible());
    assert(await card.getByText(labels.prices[index], { exact: true }).isVisible());
    assert.equal(await card.getByRole("link").count(), 2);
    for (const action of labels.actions[index]) {
      assert(await card.getByRole("link", { name: action, exact: true }).isVisible());
    }
  }
  const enterpriseHref = await enterprise.getByRole("link", { name: labels.actions[1][0], exact: true }).getAttribute("href");
  const enterpriseUrl = new URL(enterpriseHref, origin);
  assert.match(enterpriseUrl.pathname, new RegExp(`^${prefix}/poc/?$`));
  assert.equal(enterpriseUrl.search, "?enquiry=enterprise");

  const tables = features.locator("table");
  assert.equal(await tables.count(), 5);
  const expectedRows = [6, 10, 4, 5, 5];
  const expectedDifferences = [3, 6, 0, 3, 3];
  let totalDifferences = 0;
  for (let index = 0; index < expectedRows.length; index++) {
    const table = tables.nth(index);
    const columns = table.locator("thead th");
    const toggle = table.locator("thead button[aria-expanded]");
    const body = table.locator("tbody");
    assert.equal(await columns.count(), 3);
    assert.equal(await toggle.count(), 1);
    assert(await toggle.getByText(labels.groups[index], { exact: true }).isVisible());
    assert.equal((await columns.nth(1).innerText()).trim(), labels.columns[0]);
    assert.equal((await columns.nth(2).innerText()).trim(), labels.columns[1]);
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
    const controlledId = await toggle.getAttribute("aria-controls");
    assert(controlledId && controlledId === await body.getAttribute("id"));
    assert(await body.isVisible());
    const rows = body.locator("tr");
    assert.equal(await rows.count(), expectedRows[index]);
    let differences = 0;
    for (const row of await rows.all()) {
      assert.equal(await row.locator("th a").count(), 1);
      const cells = row.locator("td");
      assert.equal(await cells.count(), 2);
      const communityStatus = (await cells.nth(0).textContent()).trim();
      const enterpriseStatus = (await cells.nth(1).textContent()).trim();
      assert([labels.included, labels.excluded].includes(communityStatus));
      assert.equal(enterpriseStatus, labels.included);
      const different = communityStatus === labels.excluded;
      differences += Number(different);
      assert.equal(await row.getByRole("cell", { name: labels.included, exact: true }).count(), different ? 1 : 2);
      assert.equal(await row.getByRole("cell", { name: labels.excluded, exact: true }).count(), different ? 1 : 0);
    }
    assert.equal(differences, expectedDifferences[index]);
    totalDifferences += differences;
  }
  assert.equal(totalDifferences, 15);
  for (const [label, communityStatus] of [[labels.shared, labels.included], [labels.extra, labels.excluded]]) {
    const row = features.locator("tbody tr").filter({ has: page.getByRole("link", { name: label, exact: true }) });
    assert.equal(await row.count(), 1);
    assert.equal((await row.locator("td").first().textContent()).trim(), communityStatus);
    assert.equal((await row.locator("td").last().textContent()).trim(), labels.included);
  }

  const all = features.getByRole("button", { name: labels.all, exact: true });
  const differences = features.getByRole("button", { name: labels.differences, exact: true });
  assert.equal(await features.locator("button[aria-pressed]").count(), 2);
  assert.equal(await all.getAttribute("aria-pressed"), "true");
  assert.equal(await differences.getAttribute("aria-pressed"), "false");
  const firstToggle = tables.first().locator("thead button[aria-expanded]");
  const firstBody = tables.first().locator("tbody");
  await firstToggle.focus();
  await page.keyboard.press("Enter");
  assert.equal(await firstToggle.getAttribute("aria-expanded"), "false");
  assert(await firstBody.isHidden());
  assert(await firstToggle.evaluate((button) => button === document.activeElement));
  await page.keyboard.press("Space");
  assert.equal(await firstToggle.getAttribute("aria-expanded"), "true");
  assert(await firstBody.isVisible());
  await page.keyboard.press("Enter");
  assert(await firstBody.isHidden());
  await all.focus();
  await page.keyboard.press("Tab");
  assert(await differences.evaluate((button) => button === document.activeElement));
  await page.keyboard.press("Space");
  assert.equal(await all.getAttribute("aria-pressed"), "false");
  assert.equal(await differences.getAttribute("aria-pressed"), "true");
  assert.equal(await features.locator("table:visible").count(), 4);
  assert.equal(await features.locator("table:visible tbody tr:visible").count(), 15);
  for (const row of await features.locator("table:visible tbody tr:visible").all()) {
    assert.equal((await row.locator("td").first().textContent()).trim(), labels.excluded);
    assert.equal((await row.locator("td").last().textContent()).trim(), labels.included);
  }
  assert.equal(await firstToggle.getAttribute("aria-expanded"), "true");
  await firstToggle.focus();
  await page.keyboard.press("Space");
  assert.equal(await firstToggle.getAttribute("aria-expanded"), "false");
  assert(await firstBody.isHidden());
  assert.equal(await features.locator("table:visible tbody tr:visible").count(), 12);
  await page.keyboard.press("Enter");
  assert.equal(await firstToggle.getAttribute("aria-expanded"), "true");
  assert(await firstBody.isVisible());
  assert.equal(await features.locator("table:visible tbody tr:visible").count(), 15);
  await all.focus();
  await page.keyboard.press("Enter");
  assert.equal(await all.getAttribute("aria-pressed"), "true");
  assert.equal(await differences.getAttribute("aria-pressed"), "false");
  assert.equal(await features.locator("table:visible").count(), 5);
  assert.equal(await features.locator("table:visible tbody tr:visible").count(), 30);
  assert.equal(await features.locator('thead button[aria-expanded="true"]').count(), 5);
  await firstToggle.click();
  assert(await firstBody.isHidden());
  await all.click();
  assert(await firstBody.isVisible());

  for (const width of [320, 390, 760, 761, 768, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const [first, second] = await cards.evaluateAll((nodes) => nodes.map((card) => ({
      rect: card.getBoundingClientRect().toJSON(),
      actions: [...card.querySelectorAll("a")].map((link) => link.getBoundingClientRect().toJSON()),
    })));
    for (const card of [first, second]) {
      assert(card.rect.left >= 0 && card.rect.right <= width);
      assert.equal(card.actions.length, 2);
      assert(card.actions.every((action) => action.left >= card.rect.left && action.right <= card.rect.right));
    }
    if (width <= 760) {
      assert(first.rect.bottom <= second.rect.top);
    } else {
      assert(first.rect.right < second.rect.left);
      assert(Math.abs(first.rect.top - second.rect.top) < 1);
      assert(Math.abs(first.rect.bottom - second.rect.bottom) < 1);
      assert(Math.abs(first.actions[0].top - second.actions[0].top) < 1);
    }
    const columns = await tables.evaluateAll((nodes) => nodes.map((table) =>
      [...table.querySelectorAll("thead th")].map((cell) => ({
        left: cell.getBoundingClientRect().left,
        right: cell.getBoundingClientRect().right,
        fits: cell.scrollWidth <= cell.clientWidth + 1,
      }))
    ));
    for (const group of columns) {
      assert(group.every((column) => column.left >= 0 && column.right <= width && column.fits));
      for (const [index, column] of group.entries()) {
        assert(Math.abs(column.left - columns[0][index].left) < 1);
        assert(Math.abs(column.right - columns[0][index].right) < 1);
      }
    }
  }

  const links = await features.locator("tbody tr th a").evaluateAll((nodes) => nodes.map((link) => link.href));
  assert.equal(links.length, 30);
  for (const [index, anchor] of ["built-in-roles", "custom-roles", "idp-mappings"].entries()) {
    const row = features.locator(`tbody tr:has(a[href$="roles-permissions#${anchor}"]), tbody tr:has(a[href$="roles-permissions/#${anchor}"])`);
    assert.equal(await row.count(), 1);
    assert.equal((await row.locator("td").first().textContent()).trim(), index ? labels.excluded : labels.included);
    assert.equal((await row.locator("td").last().textContent()).trim(), labels.included);
  }
  const openSource = await page.locator('[aria-labelledby="oss-pricing-title"] li a')
    .evaluateAll((nodes) => nodes.map((link) => link.href));
  assert.equal(openSource.length, 6);
  const targets = new Map();
  for (const href of [...links, ...openSource]) {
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
      .getByRole("heading", { name: "Harness 版本与定价", exact: true })
      .isVisible(),
  );
  assert(
    await page
      .getByRole("heading", { name: "规划私有化部署与定制", exact: true })
      .isVisible(),
  );
  assert.doesNotMatch(await page.locator("main").innerText(), /SaaS|BYOC/i);
  assert.match(
    await page.getByRole("link", { name: "查看许可范围" }).getAttribute("href"),
    /^\/zh\/docs\/licensing-and-support\/?#editions$/,
  );
  assert.match(
    await page
      .getByRole("link", { name: "咨询部署与定制", exact: true })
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
    .getByRole("link", { name: "咨询部署与定制", exact: true })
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
