import assert from "node:assert/strict";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const origin = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const roles = ["hr", "finance", "sales", "legal", "operations", "product", "engineering", "it-admin"];
const features = ["skybot", "employees", "flows", "automations", "knowledge", "environments"];
const routes = [
  "harness", "ai-gateway", "solir", "pricing", "security", "solutions",
  "poc", "poc?enquiry=enterprise", "privacy", "docs", "whitepaper", "ai-gateway/whitepaper",
  ...roles.map(slug => "solutions/" + slug), ...features.map(slug => "product/" + slug),
];
const issues = [];

async function measureHeader(page) {
  const header = page.getByRole("banner").first();
  await header.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const positions = [];
  for (const [width, height] of [[390, 844], [1101, 720], [1440, 760], [1690, 1080]]) {
    await page.setViewportSize({ width, height });
    const entries = await header.locator("a:visible, button:visible").evaluateAll(nodes =>
      nodes.map(node => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return [node.getAttribute("aria-label") || node.innerText, x, y, width, height];
      }),
    );
    positions.push({ width, height, entries });
  }
  return positions;
}

async function verifyMenus(page, prefix) {
  const triggers = page.locator("header nav button[aria-controls]");
  for (const width of [1101, 1261, 1440]) {
    await page.setViewportSize({ width, height: 720 });
    assert.equal(await triggers.count(), 4);
    for (const trigger of await triggers.all()) {
      const menu = page.locator("#" + await trigger.getAttribute("aria-controls"));
      await trigger.press("Enter");
      await menu.waitFor();
      const rect = await menu.boundingBox();
      const available = await page.evaluate(() => document.documentElement.clientWidth);
      if (rect.x < 0 || rect.x + rect.width > available) {
        issues.push([prefix, width, await trigger.innerText(), rect]);
      }
      await page.keyboard.press("Tab");
      assert(await menu.getByRole("link").first().evaluate(link => link.matches(":focus-visible")));
      await page.keyboard.press("Escape");
      await menu.waitFor({ state: "hidden" });
      assert(await trigger.evaluate(node => node === document.activeElement));
    }
  }
  const solutions = page.locator('header [aria-controls="fusion-solutions-menu"]');
  await solutions.hover();
  const panel = page.locator("#fusion-solutions-menu");
  await panel.locator(`a[href="${prefix}solutions/finance"], a[href="${prefix}solutions/finance/"]`).click();
  await page.waitForURL(url => url.pathname.replace(/\/$/, "") === prefix + "solutions/finance");
  await panel.waitFor({ state: "hidden" });
  await page.setViewportSize({ width: 360, height: 780 });
  const open = page.getByRole("button", { name: prefix === "/" ? "Open navigation" : "打开导航", exact: true });
  await open.click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  const links = await dialog.locator('a[href*="/solutions/"]').evaluateAll(nodes =>
    nodes.map(node => new URL(node.href).pathname.replace(/\/$/, "")),
  );
  assert.deepEqual(links.filter(href => href !== prefix + "solutions").sort(), roles.map(role => prefix + "solutions/" + role).sort());
  assert.equal(await dialog.locator(`a[href="${prefix}poc?enquiry=enterprise#main-content"], a[href="${prefix}poc/?enquiry=enterprise#main-content"]`).count(), 1);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await open.evaluate(node => document.activeElement === node));
}

async function verifyDocsNavigation(page, prefix) {
  const originalUrl = page.url();
  const start = await page.evaluate(() => performance.timeOrigin);
  const docs = prefix === "/zh/" ? "产品文档" : "Docs";
  await page.getByRole("banner").first().getByRole("link", { name: docs, exact: true }).click();
  await page.waitForURL(url => url.pathname.replace(/\/$/, "") === prefix + "docs");
  await page.locator("#nd-sidebar").waitFor();
  assert.equal(await page.evaluate(() => performance.timeOrigin), start, "进入文档应保持客户端导航");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.getByRole("button", { name: /切换到浅色主题|Switch to light theme/ }).click();
  await page.keyboard.press(process.platform === "darwin" ? "Meta+k" : "Control+k");
  await page.getByRole("combobox").fill("Solir");
  await page.getByRole("option").first().waitFor();
  await page.keyboard.press("Escape");
  await page.goBack();
  await page.waitForURL(originalUrl);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
}

async function verifySolirDownload(page, zh) {
  const title = zh ? "下载 Solir" : "Download Solir";
  const triggers = page.getByRole("button", { name: title, exact: true });
  const dialog = page.getByRole("dialog", { name: title });
  const originalUrl = page.url();
  assert.equal(await triggers.count(), 2);
  await triggers.first().press("Enter");
  await dialog.waitFor();
  const options = dialog.getByRole("radio");
  assert.equal(await options.count(), 5);
  const mac = dialog.getByRole("radio", { name: /^macOS/ });
  await mac.click();
  assert(await mac.isChecked());
  const response = await page.request.get(`${origin}/solir-release.json`);
  assert(response.ok());
  const release = await response.json();
  const channel = release.prerelease ? (zh ? "预发布版" : "Pre-release") : (zh ? "正式版" : "Stable");
  assert.equal(await dialog.locator("#solir-download-status").innerText(), `${release.tag} · ${channel}`);
  const links = dialog.getByRole("link");
  assert.equal(await links.count(), release.checksumUrl ? 4 : 3);
  for (const [chip, arch] of [["Apple Silicon", "arm64"], ["Intel", "x86_64"]]) {
    const asset = release.installers.find(file => file.arch === arch);
    assert(asset);
    const installer = dialog.getByRole("link", { name: new RegExp(chip) });
    assert(await installer.isVisible());
    assert.equal(await installer.getAttribute("href"), asset.url);
    assert.equal(await installer.locator("small").innerText(), `DMG · ${(asset.size / 1_000_000).toFixed(1)} MB`);
  }
  const notes = dialog.getByRole("link", { name: zh ? "安装说明" : "Install notes" });
  assert.equal(await notes.getAttribute("href"), release.notesUrl);
  const checksum = dialog.getByRole("link", { name: "SHA-256" });
  if (release.checksumUrl) assert.equal(await checksum.getAttribute("href"), release.checksumUrl);
  else assert.equal(await checksum.count(), 0);
  for (const name of ["Windows", "Linux", "iOS", "Android"]) {
    const option = dialog.getByRole("radio", { name: new RegExp("^" + name) });
    await option.click();
    assert(await option.isChecked());
    assert.equal(await dialog.locator("a[href]").count(), 0);
    const label = zh ? name + " 版暂未开放下载" : name + " · Not yet available";
    assert(await dialog.getByRole("button", { name: label }).isDisabled());
  }
  await page.keyboard.press("ArrowUp");
  assert(await dialog.getByRole("radio", { name: "iOS" }).isChecked());
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await triggers.first().evaluate(button => document.activeElement === button));
  await page.setViewportSize({ width: 320, height: 568 });
  await triggers.last().click();
  await dialog.waitFor();
  assert(await dialog.getByRole("radio", { name: "iOS" }).isChecked());
  assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
  await mac.click();
  assert.equal(await dialog.locator('a[href$=".dmg"]').count(), 2);
  assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
  await dialog.getByRole("button", { name: zh ? "关闭" : "Close", exact: true }).click();
  await dialog.waitFor({ state: "hidden" });
  assert.equal(page.url(), originalUrl);
}

async function verifyHarness(page, prefix) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: prefix === "/" ? "Open navigation" : "打开导航", exact: true }).click();
  await page.getByRole("dialog").locator('a[href*="/harness"][href$="#editions"]').click();
  await page.locator("#editions[open]").waitFor();
  await page.locator("#editions > summary").click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('header [aria-controls="fusion-products"]').press("Enter");
  await page.locator('#fusion-products a[href$="#editions"]').click();
  await page.locator("#editions[open]").waitFor();
  await page.locator("#editions > summary").click();
  await page.setViewportSize({ width: 360, height: 780 });
  const highlights = page.locator("[data-highlight]");
  assert.equal(await highlights.count(), 5);
  await highlights.first().focus();
  await page.keyboard.press("ArrowRight");
  await page.locator('[data-platform="slack"]').click();
  assert.equal(await page.locator('[data-channel="slack"]').getAttribute("aria-pressed"), "true");
  for (const platform of ["dingtalk", "feishu", "lark", "wecom", "slack"]) {
    await page.locator(`[data-channel="${platform}"]`).click();
    const link = page.locator("#integrations a");
    assert.equal(new URL(await link.getAttribute("href"), page.url()).pathname.replace(/\/$/, ""), prefix + "docs/im-integration/" + platform);
    const screen = page.locator(`#integrations img[src$="/${platform}.webp"]`);
    await screen.scrollIntoViewIfNeeded();
    await screen.evaluate(node => node.decode());
  }
  const steps = page.locator("[data-case-step]");
  assert.equal(await steps.count(), 4);
  for (let i = 0; i < 4; i++) {
    await steps.nth(i).click();
    await page.locator(`#collaboration [data-current="${i}"] img`).evaluate(node => node.decode());
  }
  await page.locator("#scenes").getByRole("tab", { name: prefix === "/zh/" ? "项目协作" : "Projects", exact: true }).click();
}

async function checkProductPreview(page, product, language, dark) {
  const compact = await page.evaluate(query => matchMedia(query).matches,
    product === "ai-gateway" ? "(max-width: 700px) and (orientation: portrait)" : "(max-width: 640px) and (orientation: portrait)");
  const suffix = product === "ai-gateway"
    ? `/home/lyra/${language}-${compact ? "compact" : "overview"}${dark ? "-dark" : ""}.webp`
    : `/home/solir/${language}/tasks${compact ? "-compact" : "-window"}${dark ? "-dark.webp" : ".png"}`;
  const dimensions = product === "ai-gateway"
    ? compact ? [1280, 1728] : [2880, 2032]
    : compact ? [1200, 1648] : [2800, 1750];
  const image = page.locator("main [data-product-preview] picture img");
  assert.equal(await image.count(), 1);
  await page.waitForFunction(suffix => {
    const img = document.querySelector("main [data-product-preview] picture img");
    return img?.complete && img.currentSrc && new URL(img.currentSrc).pathname.endsWith(suffix);
  }, suffix);
  const result = await image.evaluate(async img => {
    await img.decode();
    const frame = img.closest("[data-product-preview]").getBoundingClientRect();
    const box = img.getBoundingClientRect();
    return {
      path: new URL(img.currentSrc).pathname,
      dimensions: [img.naturalWidth, img.naturalHeight],
      frame: frame.toJSON(), box: box.toJSON(), viewport: innerWidth, fit: getComputedStyle(img).objectFit,
    };
  });
  assert(result.path.endsWith(suffix), result.path);
  assert.deepEqual(result.dimensions, dimensions);
  const { frame, box, viewport } = result;
  assert(frame.width > 0 && frame.left >= -1 && frame.right <= viewport + 1, `${product} 预览超出视口`);
  assert(box.width > 0 && box.height > 0 && box.left >= frame.left - 1 && box.right <= frame.right + 1 &&
    box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1, `${product} 首图被裁切`);
  if (compact) assert.equal(result.fit, "cover", `${product} 紧凑截图未按原型适配`);
  else assert(Math.abs(box.width * dimensions[1] / dimensions[0] - box.height) < 2, `${product} 首图比例失真`);
}

async function checkWidth(page, path, width) {
  await page.setViewportSize({ width, height: width < 768 ? 780 : 900 });
  const problems = await page.evaluate(() => {
    const available = document.documentElement.clientWidth;
    const out = [];
    if (document.documentElement.scrollWidth > available) out.push("page");
    for (const el of document.querySelectorAll("h1, h1 span, header nav > a, header nav button[aria-controls], main form, footer a, nav > button")) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.left < -1 || r.right > available + 1 || (el.clientWidth && el.scrollWidth > el.clientWidth + 2)) {
        out.push(el.innerText.slice(0, 38));
      }
    }
    return out;
  });
  if (problems.length) issues.push([path, width, problems]);
  const product = ["ai-gateway", "solir"].find(name => path.endsWith("/" + name));
  if (product) await checkProductPreview(page, product, path.startsWith("/zh/") ? "zh" : "en", false);
}

try {
  for (const prefix of ["/zh/", "/"]) {
    const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(8000);
    page.on("pageerror", error => issues.push([page.url(), error.message]));
    page.on("console", message => {
      if (message.type() === "error") issues.push([page.url(), message.text()]);
    });
    page.on("response", res => {
      if (res.url().startsWith(origin) && res.status() >= 400) issues.push([res.url(), res.status()]);
    });
    await page.goto(origin + prefix);
    const homeHeader = await measureHeader(page);
    await page.goto(origin + prefix + "harness", { waitUntil: "networkidle" });
    assert.deepEqual(homeHeader, await measureHeader(page), prefix + " 首页与 Harness 页导航不一致");
    await verifyMenus(page, prefix);
    for (const route of routes) {
      const path = prefix + route;
      const response = await page.goto(origin + path);
      assert(response.ok(), path);
      await page.locator("main h1").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (route.startsWith("product/")) {
        const image = page.locator('main a[href$=".png"] img').first();
        await image.evaluate(node => node.decode());
        assert(await image.evaluate(img => img.currentSrc === img.closest("a").href));
        if (route === "product/automations") assert.match(await image.getAttribute("src"), /\/automations\.png$/);
        if (route === "product/environments") assert.match(await image.getAttribute("src"), /\/cloud-pc\.png$/);
      }
      if (["solir", "harness", "ai-gateway", "product/skybot"].includes(route)) {
        if (route === "harness") await verifyHarness(page, prefix);
        const productPreview = route === "solir" || route === "ai-gateway";
        const visible = productPreview ? null : page.locator(route === "product/skybot" ? "main a[target=_blank] img" :
          '#scenes [role="tabpanel"] img').filter({ visible: true }).first();
        if (productPreview) await checkProductPreview(page, route, prefix === "/zh/" ? "zh" : "en", false);
        else {
          await visible.evaluate(node => node.decode());
          assert.match(await visible.getAttribute("src"), /\.png$/);
        }
        await page.getByRole("button", { name: /切换到深色主题|Switch to dark theme/ }).click();
        if (productPreview) await checkProductPreview(page, route, prefix === "/zh/" ? "zh" : "en", true);
        else {
          await visible.evaluate(node => node.decode());
          assert.match(await visible.getAttribute("src"), /-dark\.webp$/);
        }
        if (route === "product/skybot") {
          assert(await visible.evaluate(img => img.currentSrc === img.closest("a").href));
        }
        if (route === "solir") {
          await verifyDocsNavigation(page, prefix);
          await verifySolirDownload(page, prefix === "/zh/");
        } else {
          await page.getByRole("button", { name: /切换到浅色主题|Switch to light theme/ }).click();
        }
      }
      if (route === "poc" || route.startsWith("poc?")) assert.equal(await page.locator("main form").count(), 1);
      if (route.endsWith("whitepaper")) {
        const print = page.getByRole("button", { name: /PDF/ }).first();
        await print.waitFor();
        const directory = route === "whitepaper" ? "whitepaper" : "lyra-whitepaper";
        const locale = prefix === "/zh/" ? "zh" : "en";
        const figures = page.locator(`main figure img[src^="/sites/fusion/"][src*="/${directory}/${locale}/"]`);
        assert.equal(await figures.count(), 6);
        const sources = await figures.evaluateAll(nodes => Promise.all(nodes.map(async img => {
          img.loading = "eager";
          await img.decode();
          if (img.naturalWidth !== 2880 || img.naturalHeight !== 1800 || !img.alt) throw Error(img.src);
          return img.currentSrc;
        })));
        assert.equal(new Set(sources).size, 6);
        await page.emulateMedia({ media: "print" });
        assert(await print.isHidden());
        assert.equal(await figures.filter({ visible: true }).count(), 6);
        await page.emulateMedia({ media: "screen" });
      }
      await page.mouse.move(5, 500);
      for (const width of [320, 390, 768, 1101, 1440]) await checkWidth(page, path, width);
    }
    await page.close();
  }
  assert.deepEqual(issues, []);
  console.log(`已验证中英文 ${routes.length * 2} 个内页地址、5 档宽度、文档跳转与搜索、Solir 下载弹窗、桌面及手机菜单、功能截图和白皮书打印视图。`);
} finally {
  await browser.close();
}
