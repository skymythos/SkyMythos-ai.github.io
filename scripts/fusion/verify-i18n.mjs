import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { parse } from "yaml";

async function openAPIRoutes(locale) {
  const routes = [];
  for (const [product, dir] of [["harness", "openapi"], ["lyra", "lyra/openapi"]]) {
    const spec = parse(await readFile(`public/openapi/${product}.yaml`, "utf8"));
    const entries = await readdir(`out/${locale === "zh" ? "zh/" : ""}docs/${dir}`, { recursive: true });
    const paths = entries.map((file) => file.replaceAll("\\", "/"))
      .filter((file) => file.endsWith("/index.html"))
      .map((file) => file.slice(0, -"/index.html".length));
    const operations = Object.values(spec.paths).flatMap((item) =>
      Object.values(item).filter((op) => op.operationId).map((op) => op.operationId));
    const names = paths.filter((slug) => slug.includes("/") && !slug.startsWith("schemas/"))
      .map((slug) => slug.split("/").at(-1));
    assert.deepEqual(names.sort(), operations.sort(), `${locale} ${product} 操作页不完整`);
    const schemas = paths.filter((slug) => slug.startsWith("schemas/")).map((slug) => slug.slice(8));
    assert.deepEqual(schemas.sort(), Object.keys(spec.components.schemas).sort(), `${locale} ${product} 数据结构页不完整`);
    routes.push(...paths.map((slug) => `${dir}/${slug}`));
  }
  return routes;
}

// 在静态服务器上验证；共享给Pages检查，不能用开发服务器代替静态能力。
export async function verifyBilingual(page, baseURL, report) {
  report.locales = [];
  report.viewports = [];
  const route = (locale, pathname) => `${baseURL}${locale === "zh" ? "/zh" : ""}${pathname}`;
  const languageLink = async (locale) => {
    await page.getByRole("button", { name: locale === "en" ? "Select language (current: English)" : "选择语言（当前：中文）", exact: true }).first().click();
    const link = page.locator("[data-language-menu]:visible a").filter({ hasText: locale === "en" ? /^中文$/ : /^English$/ });
    await link.waitFor({ state: "visible" });
    return link;
  };
  for (const locale of ["en", "zh"]) {
    const prefix = locale === "zh" ? "/zh" : "";
    const docs = (await readdir(`content/docs/${locale}`, { recursive: true }))
      .map(entry => String(entry).replaceAll("\\", "/"))
      .filter(file => file.endsWith(".mdx"))
      .map(file => file.slice(0, -4).split("/").filter(seg => !/^\(.+\)$/.test(seg)).join("/").replace(/(?:^|\/)index$/, ""));
    docs.push(...await openAPIRoutes(locale));
    const roles = ["hr", "finance", "sales", "legal", "operations", "product", "engineering", "it-admin"];
    const routes = ["/", "/solir/", "/ai-gateway/", "/harness/", "/solutions/", "/pricing/", "/security/", "/poc/", "/privacy/",
      ...roles.map(role => `/solutions/${role}/`),
      ...["skybot", "employees", "flows", "automations", "knowledge", "environments"].map(slug => `/product/${slug}/`),
      ...docs.map(slug => slug === "" ? "/docs/" : `/docs/${slug}/`),
    ];
    for (const pathname of routes) {
      const response = await page.request.get(route(locale, pathname));
      assert.equal(response.status(), 200, prefix + pathname);
      const html = await response.text();
      assert(html.includes(`lang="${locale === "en" ? "en" : "zh-CN"}"`), prefix + pathname);
      assert(html.includes('name="robots" content="index, follow"'), prefix + pathname);
      assert(html.includes('hrefLang="en"') && html.includes('hrefLang="zh-CN"'), `语言替代链接缺失：${pathname}`);
      if (["/", "/harness/", "/pricing/", "/docs/licensing-and-support/"].includes(pathname)) {
        assert.doesNotMatch(html, /\bSaaS\b|\bBYOC\b/i, prefix + pathname);
        assert.match(html, /Skyloom/, prefix + pathname);
      }
      if (["/harness/", "/docs/licensing-and-support/"].includes(pathname)) {
        assert(html.includes('id="editions"'), prefix + pathname);
      }
      if (pathname === "/docs/lyra/quick-start/") {
        assert(html.includes("lyra-compose.tar.gz") && html.includes("github.com/skymythos/lyra/releases"), prefix + pathname);
      }
      if (pathname.startsWith("/docs/lyra/") || pathname === "/ai-gateway/") {
        assert.doesNotMatch(html, /apigo-labs\/ai-gateway|AI_GATEWAY_MODE=combined|LYRA_REPORT_OUTBOX_DIR/, prefix + pathname);
      }
      report.routes.push(prefix + pathname);
    }
    const index = await page.request.get(route(locale, "/search-index.json"));
    assert.equal(index.status(), 200);
    assert.match(index.headers()["content-type"], /application\/json/);
    assert.equal((await index.json()).type, "advanced");

    await page.goto(route(locale, "/"), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const text = await page.locator("main").innerText();
    if (locale === "en") assert(!/\p{Script=Han}/u.test(text), "英文首页不能残留中文可见文案");
    else assert.match(text, /从一项真实任务开始/);
    const headerText = await page.locator("header").first().innerText();
    const pricingLabel = locale === "en" ? "Pricing" : "定价";
    const securityLabel = locale === "en" ? "Security" : "安全合规";
    const docsLabel = locale === "en" ? "Docs" : "产品文档";
    assert(headerText.indexOf(pricingLabel) !== -1 && headerText.indexOf(securityLabel) !== -1 && headerText.indexOf(docsLabel) !== -1, `页头导航缺失：${headerText}`);
    assert(headerText.indexOf(pricingLabel) < headerText.indexOf(securityLabel) && headerText.indexOf(securityLabel) < headerText.indexOf(docsLabel), `页头顺序不符：${headerText}`);
    const theme = page.getByRole("button", { name: locale === "en" ? "Switch to dark theme" : "切换到深色主题", exact: true });
    await theme.click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    await page.getByRole("button", { name: locale === "en" ? "Switch to light theme" : "切换到浅色主题", exact: true }).click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "light");

    await page.addInitScript(() => {
      window.__mailtoClicks = [];
      document.addEventListener("click", (event) => {
        const anchor = event.target instanceof Element ? event.target.closest('a[href^="mailto:"]') : null;
        if (anchor) {
          window.__mailtoClicks.push(anchor.getAttribute("href") || "");
          event.preventDefault();
        }
      }, true);
    });
    for (const enterprise of [false, true]) {
      await page.goto(route(locale, `/poc/${enterprise ? "?enquiry=enterprise#main-content" : ""}`), { waitUntil: "networkidle" });
      const title = await page.getByRole("heading", { level: 1 }).innerText();
      assert.equal(title, locale === "zh" ? enterprise ? "咨询企业部署与报价" : "预约演示，验证实际需求" : enterprise ? "Discuss deployment and pricing" : "Book a demo for your team");
      const submit = page.locator('button[type="submit"]');
      await submit.click();
      assert.equal(await page.locator('[name="name"]').getAttribute("aria-invalid"), "true");
      const errorId = await page.locator('[name="name"]').getAttribute("aria-describedby");
      const error = await page.locator(`[id="${errorId}"]`).innerText();
      assert(locale === "en" ? !/\p{Script=Han}/u.test(error) : /\p{Script=Han}/u.test(error));
      await page.locator('[name="name"]').fill("Example applicant");
      await page.locator('[name="company"]').fill("Example organization");
      await page.locator('[name="email"]').fill("static-check@example.com");
      await page.locator('[name="scenario"]').selectOption({ index: 5 });
      await page.locator('[name="needs"]').fill("Evaluate work delivery, integrations and acceptance criteria.");
      await page.getByRole("checkbox").check();
      await submit.click();
      await page.getByRole("status").filter({ hasText: "avatr@skymythos.ai" }).waitFor();
      assert.equal(await page.locator("textarea[readonly]").count(), 0, "不应保留手动复制文本框");
      const mailHref = await page.locator('a[href^="mailto:avatr@skymythos.ai?"]').getAttribute("href");
      assert(mailHref && mailHref.includes("Example%20organization") && mailHref.includes("static-check%40example.com"), "mailto 链接未预填关键信息");
      const triggered = await page.evaluate(() => window.__mailtoClicks);
      assert(triggered.some((href) => href.startsWith("mailto:avatr@skymythos.ai?")), "提交后未同步触发 mailto");
      const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
      assert(clipboardText.includes("Example organization") && clipboardText.includes("static-check@example.com"), `提交后剪贴板未自动复制：${clipboardText}`);
      assert.equal(await page.locator('[name="email"]').inputValue(), "static-check@example.com");
      report.enquiries.push({ locale, enterprise, mailtoReady: true, autoCopied: true, draftRetained: true });
      if (enterprise) {
        const link = await languageLink(locale);
        const target = new URL(await link.getAttribute("href"), baseURL);
        assert.equal(target.searchParams.get("enquiry"), "enterprise");
        assert.equal(target.hash, "#main-content");
        await link.click();
        await page.waitForURL(url => url.searchParams.get("enquiry") === "enterprise" && url.hash === "#main-content" && (locale === "en" ? url.pathname.startsWith("/zh/") : !url.pathname.startsWith("/zh/")));
        await page.getByRole("heading", { level: 1, name: locale === "en" ? "咨询企业部署与报价" : "Discuss deployment and pricing", exact: true }).waitFor();
      }
    }

    await page.goto(route(locale, "/docs/architecture/"), { waitUntil: "networkidle" });
    await page.keyboard.press(process.platform === "darwin" ? "Meta+k" : "Control+k");
    await page.getByRole("combobox").fill(locale === "en" ? "Control Plane & Execution Plane" : "控制面与执行面的权责分层");
    await page.getByRole("option").first().waitFor();
    report.search.push({ locale, results: await page.getByRole("option").count() });
    await page.getByRole("combobox").press("ArrowDown");
    await page.getByRole("combobox").press("Enter");
    await page.waitForURL(url => url.pathname.startsWith(`${prefix}/docs/`) && url.hash.length > 1);
    const current = new URL(page.url());
    const hash = current.hash;
    let link = await languageLink(locale);
    assert.equal(new URL(await link.getAttribute("href"), baseURL).hash, hash);
    const [newTab] = await Promise.all([
      page.context().waitForEvent("page"),
      link.click({ button: "middle" }),
    ]);
    await newTab.waitForURL(url => url.origin === baseURL && url.pathname.startsWith(locale === "en" ? "/zh/docs/" : "/docs/"));
    assert.equal(new URL(newTab.url()).hash, hash);
    await newTab.close();
    if (!await link.isVisible()) link = await languageLink(locale);
    await link.click();
    await page.waitForURL(url => url.hash === hash && (locale === "en" ? url.pathname.startsWith("/zh/docs/") : url.pathname.startsWith("/docs/")));
    assert.equal(await page.locator("html").getAttribute("lang"), locale === "en" ? "zh-CN" : "en");
    assert(await page.evaluate(id => !!document.getElementById(decodeURIComponent(id.slice(1))), hash), "切换后对应章节应存在");
    await page.goto(route(locale, "/docs/"), { waitUntil: "networkidle" });
    await page.keyboard.press(process.platform === "darwin" ? "Meta+k" : "Control+k");
    await page.getByRole("combobox").fill("purplewhaleunfindablexyz");
    await page.getByText(locale === "en" ? "No results found" : "未找到相关内容", { exact: true }).waitFor();
    assert.equal(await page.getByRole("option").count(), 0);
    await page.keyboard.press("Escape");

    for (const pathname of ["/", "/solir/", "/ai-gateway/", "/harness/", "/security/", "/solutions/", "/solutions/hr/", "/solutions/engineering/", "/pricing/", "/poc/", "/product/employees/", "/docs/solir/", "/docs/lyra/", "/docs/architecture/"]) {
      await page.goto(route(locale, pathname), { waitUntil: "networkidle" });
      if (locale === "en") {
        const mainText = await page.locator("main").innerText();
        assert(!/\p{Script=Han}/u.test(mainText), `英文路由残留中文：${pathname}`);
      }
      for (const width of [320, 390, 768, 1100, 1280, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        await page.evaluate(() => document.fonts.ready);
        const dimensions = await page.evaluate(() => ({ width: innerWidth, document: document.documentElement.scrollWidth }));
        assert.equal(dimensions.document, dimensions.width, `${locale}${pathname} ${width}`);
        if (pathname === "/") {
          const bounds = await page.locator("header").first().evaluate(header => [...header.querySelectorAll('a, button')].filter(el => el.getClientRects().length).map(el => ({ text: el.textContent, left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right })));
          assert(bounds.every(box => box.left >= 0 && box.right <= width), `页头控件裁切：${locale} ${width} ${JSON.stringify(bounds)}`);
        }
        report.viewports.push({ locale, pathname, width });
      }
      await page.setViewportSize({ width: 1440, height: 1000 });
    }
    report.locales.push({ locale, publicRoutes: routes.length, docs: docs.length });
    console.log(`${locale}: ${routes.length}条路由、搜索、询价、切换与布局通过`);
  }
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  report.defaultEnglish = true;
}
