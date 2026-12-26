import { verifyBilingual } from "./verify-i18n.mjs";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { screenshotAssets } from "./screenshot-assets.mjs";
import { access, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const root = path.resolve("out");
const mime = {
  ".html": "text/html; charset=utf-8", ".js": "application/javascript",
  ".css": "text/css", ".json": "application/json", ".txt": "text/plain",
  ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp",
  ".jpg": "image/jpeg", ".avif": "image/avif", ".woff2": "font/woff2",
};
const server = createServer(async (request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405).end();
      return;
    }
    const url = new URL(request.url, "http://localhost");
    let file = path.resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (file !== root && !file.startsWith(`${root}${path.sep}`)) throw new Error("path");
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      file = path.join(file, "index.html");
    }
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const baseURL = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: "zh-CN", permissions: ["clipboard-read", "clipboard-write"] });
const page = await context.newPage();
page.setDefaultTimeout(15000);
const report = { hosting: "纯静态本地HTTP服务", routes: [], search: [], enquiries: [], posts: [], errors: [] };
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("response", (response) => {
  if (response.status() >= 400) report.errors.push(`${response.status()} ${response.url()}`);
});
page.on("request", (request) => {
  if (request.method() === "POST") report.posts.push(request.url());
});

async function verifyWhitepaper(pathname) {
  const response = await page.goto(baseURL + pathname, { waitUntil: "load" });
  assert.equal(response.status(), 200, pathname);
  const sheets = page.locator("main[data-whitepaper] > article");
  const count = await sheets.count();
  assert(count > 1, pathname);
  assert(await page.locator("#page-1 header img").evaluate((image) =>
    image.loading === "eager" && image.complete && image.naturalWidth > 0,
  ), `${pathname} 从封面打印时品牌标志未加载`);
  const contents = await page.locator("#page-2 nav a").evaluateAll((links) =>
    links.map((link) => [link.hash, link.firstElementChild.textContent, link.lastElementChild.textContent]),
  );
  const chapters = await sheets.evaluateAll((articles) =>
    articles.slice(2).map((article) => [
      article.id,
      article.querySelector("h2").textContent,
      article.querySelector("figure, table")?.localName ?? "text",
    ]),
  );
  const expected = [];
  let part = 1;
  for (const [i, [id, title]] of chapters.entries()) {
    assert(title.trim(), pathname);
    if (id === `page-${expected.length + 3}`) {
      expected.push([`#${id}`, title, String(i + 3).padStart(2, "0")]);
      part = 1;
    } else {
      assert(expected.length > 0, pathname);
      assert.equal(id, `page-${expected.length + 2}-${++part}`, pathname);
    }
  }
  assert.deepEqual(contents, expected, pathname);
  const footers = await sheets.locator("footer span:last-child").allTextContents();
  for (let index = 1; index < count; index++) {
    assert.equal(footers[index], `${String(index + 1).padStart(2, "0")} / ${count}`, pathname);
  }
  const figures = page.locator('main figure img[src*="whitepaper/"]');
  assert.equal(await figures.count(), 6, pathname);
  const sources = await figures.evaluateAll((images) => images.map((image) => image.currentSrc));
  assert.equal(new Set(sources).size, 6, pathname);
  assert(await figures.evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)),
    `${pathname} 从封面打印时有截图未加载`);
  const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? [];
  assert.equal(pages.length, count, `${pathname} PDF 实际页数与页脚不一致`);
  return {
    count,
    chapters: chapters.map(([id, , kind]) => [id, kind]),
    images: sources.map((src) => new URL(src).pathname.split("/").at(-1)),
  };
}

try {
  for (const forbidden of ["reference", "api/poc", "sites/linear"]) {
    await assert.rejects(access(path.join(root, forbidden)));
  }
  await access(path.join(root, ".nojekyll"));
  const assets = path.join(root, "sites/fusion");
  const sources = "public/sites/fusion";
  const roots = {};
  for (const product of ["harness", "solir", "lyra"]) {
    const screens = await screenshotAssets(sources, product);
    assert.deepEqual(await readdir(path.join(assets, product)), [screens.version]);
    roots[product] = screens.root;
    for (const file of screens.files) {
      const published = await readFile(path.join(root, screens.root, file));
      assert(published.equals(await readFile(path.join(sources, file))), file);
    }
  }
  const papers = [];
  for (const locale of ["en", "zh"]) {
    const prefix = locale === "zh" ? "/zh" : "";
    for (const [route, image] of [
      ["getting-started", `${roots.harness}/docs/${locale}/inbox-management.png`],
      ...["access", "project", "session", "tasks", "thread"].flatMap(view =>
        [".png", "-dark.webp"].map(suffix => [
          view === "access" ? "solir/quick-start" : "solir/workspace-and-clis",
          `${roots.solir}/home/solir/${locale}/${view}-window${suffix}`,
        ]),
      ),
      ["lyra/quick-start", `${roots.lyra}/lyra-whitepaper/${locale}/console-overview.png`],
      ["lyra/lyra-models", `${roots.lyra}/lyra-whitepaper/${locale}/lyra-orchestration-detail.png`],
    ]) {
      const html = await readFile(path.join(root, prefix, "docs", route, "index.html"), "utf8");
      assert(html.includes(`src="${image}"`), `${prefix}/docs/${route} 未引用当前版本截图 ${image}`);
    }
    papers.push([
      await verifyWhitepaper(`${prefix}/whitepaper/`),
      await verifyWhitepaper(`${prefix}/ai-gateway/whitepaper/`),
    ]);
  }
  assert.deepEqual(papers[0], papers[1], "中英文白皮书的章节、页数、图表位置与配图顺序应一致");
  await verifyBilingual(page, baseURL, report);
  assert.deepEqual(report.posts, []);
  assert.deepEqual(report.errors, []);

  async function scan(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) await scan(file);
      else if (/\.(html|js|json|txt|css)$/.test(entry.name)) {
        const body = await readFile(file, "utf8");
        if (entry.name.endsWith(".html")) {
          assert.doesNotMatch(body, /\/sites\/fusion\/(?:docs|solutions|whitepaper|product|lyra-whitepaper|home\/(?:harness|solir|lyra))\//, file);
        }
        for (const marker of ["static-check@example.com", "static-secret-fixture", "private-static-fixture"]) {
          assert.equal(body.includes(marker), false, `${path.relative(root, file)}含测试私有标记`);
        }
      }
    }
  }
  await scan(root);
  report.artifacts = "无参考路由、POST服务端、Linear素材或测试个人资料/secret标记；保留.nojekyll";
  await writeFile("docs/research/fusion/pages-verification.json", JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
