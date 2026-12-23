import { existsSync } from "node:fs";
import { createServer } from "node:http";
import { copyFile, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const consolePath = "lyra-gateway/control-plane/console/dist/client";
const staticRoot = path.resolve(
  process.env.LYRA_CONSOLE_DIST ||
    [path.join(root, "..", consolePath), path.join(root, "../..", consolePath)].find(dir => existsSync(path.join(dir, "index.html"))) ||
    path.join(root, "..", consolePath),
);
const outputRoot = path.join(root, "public/sites/fusion/lyra-whitepaper");
const homeRoot = path.join(root, "public/sites/fusion/home/lyra");
const selected = process.env.LYRA_CAPTURE_NAMES?.split(",");
const homeViews = {
  overview: { width: 1440, height: 1016 },
  desktop: { width: 1280, height: 648 },
  laptop: { width: 1440, height: 648 },
  wide: { width: 1624, height: 648 },
  compact: { width: 640, height: 864 },
  detail: { width: 1440, height: 900 },
  "detail-compact": { width: 640, height: 720 },
};
const shots = [
  ["console-overview", "overview"],
  ["providers-ledger", "providers"],
  ["model-catalog-v1", "models"],
  ["api-keys-quotas", "api-keys"],
  ["billing-audit-health", "billing"],
  ["lyra-orchestration-detail", "lyra-executions"],
  ["execution-dark", "lyra-executions"],
  ...Object.keys(homeViews).flatMap(view =>
    ["", "-dark"].map(theme => [`home-${view}${theme}`, view.startsWith("detail") ? "lyra-executions" : "overview"]),
  ),
].filter(
  ([name]) =>
    !selected || selected.includes(name) || (selected.includes("home") && name.startsWith("home-")),
);
if (!shots.length) throw new Error("No matching capture names");
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
await readFile(path.join(staticRoot, "index.html"));
const stageRoot = await mkdtemp(path.join(os.tmpdir(), "lyra-shots-"));
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
};
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const relative = pathname.startsWith("/workspace")
    ? "index.html"
    : pathname.slice(1) || "index.html";
  const target = path.resolve(staticRoot, relative);
  if (!target.startsWith(staticRoot + path.sep)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const data = await readFile(target);
    response.writeHead(200, {
      "content-type": mime[path.extname(target)] || "application/octet-stream",
    });
    response.end(data);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });
  const paged = (items) => ({
    items,
    total: items.length,
    page: 1,
    page_size: 50,
    has_next: false,
  });
  const execution = {
    execution_id: "exec_example_01",
    model: "lyra/code-review-pro",
    mode: "Composition",
    status: "succeeded",
    api_key_id: "demo-key",
    actor_user_id: "demo",
    started_at: "2026-12-01T09:00:00Z",
    finished_at: "2026-12-01T09:00:04Z",
    input_tokens: 4200,
    output_tokens: 860,
    total_tokens: 5060,
    cost_usd: "0.041820",
  };
  const keys = ["Team workspace", "Development", "Analytics"].map(
    (name, i) => ({
      id: `key${i}`,
      scope_type: "personal",
      user_id: "demo",
      name,
      owner_name: "Demo Admin",
      use: "",
      day_spend_usd: 12 + i,
      d7_spend_usd: 68 + i,
      d30_spend_usd: 245 + i,
      day_limit_usd: 50,
      d7_limit_usd: 200,
      d30_limit_usd: 1000,
      status: "active",
      request_prefix: `sk-example-${i}`,
      created_at: "2026-12-01T00:00:00Z",
      auto_created: true,
    }),
  );
  const providers = ["OpenAI", "Anthropic", "Gemini"].map((name, i) => ({
    id: `p${i}`,
    name,
    slug: name.toLowerCase(),
    vendor: name.toLowerCase(),
    protocol: i === 1 ? "anthropic" : "openai",
    protocols: [i === 1 ? "anthropic" : "openai"],
    base_url: "https://example.test",
    base_urls: {
      [i === 1 ? "anthropic" : i === 2 ? "gemini" : "openai"]:
        "https://example.test",
    },
    api_key_configured: true,
    enabled: true,
    available_balance: `${1000 + i * 250}`,
    created_at: "2026-12-01T00:00:00Z",
    updated_at: "2026-12-01T00:00:00Z",
  }));
  const models = ["gpt-example", "claude-example", "gemini-example"].map(
    (id, i) => ({
      id,
      model_id: `m${i}`,
      display_name: id,
      protocols: ["openai_chat_completions"],
      context_window: 128000,
      modalities: ["text"],
      manufacturer: providers[i].vendor,
      providers: [{ id: `p${i}`, name: providers[i].name, enabled: true }],
      provider_count: 1,
      max_input_tokens: 128000,
      max_output_tokens: 8192,
      employee_input_price: "1.00",
      employee_output_price: "4.00",
      employee_cached_input_price: "0.10",
      enabled: true,
    }),
  );
  for (const locale of ["zh", "en"]) {
    await mkdir(path.join(stageRoot, locale), { recursive: true });
    for (const [name, url] of shots) {
      const isCatalog = name === "model-catalog-v1";
      const isDark = name.endsWith("-dark");
      const home = name.startsWith("home-");
      const view = name.replace(/^home-/, "").replace(/-dark$/, "");
      const isExecution = url === "lyra-executions";
      const page = await browser.newPage({
        timezoneId: "Asia/Shanghai",
        viewport: home ? homeViews[view] : isCatalog
          ? { width: 2160, height: 1350 }
          : { width: 1440, height: 900 },
        deviceScaleFactor: isCatalog ? 4 / 3 : 2,
      });
      if (isCatalog) {
        const session = await page.context().newCDPSession(page);
        await session.send("Page.setFontSizes", { fontSizes: { standard: 23 } });
      }
      await page.addInitScript(
        ({ lang, theme }) => {
          localStorage.setItem("tidemind.locale", lang);
          localStorage.setItem("apigo.theme", theme);
        },
        { lang: locale, theme: isDark ? "dark" : "light" },
      );
      await page.route("**/*", async (route) => {
        const u = new URL(route.request().url());
        if (u.origin !== origin) return route.abort();
        if (!u.pathname.startsWith("/api/")) return route.continue();
        let d = paged([]);
        const p = u.pathname;
        if (p.endsWith("/auth/refresh"))
          d = { access_token: "local-demo", expires_in: 3600 };
        else if (p.endsWith("/account/me"))
          d = {
            id: "demo",
            name: "Demo Admin",
            email: "demo@example.test",
            locale: locale === "zh" ? "zh-CN" : "en-US",
            locale_confirmed: true,
          };
        else if (p.endsWith("/platform/context"))
          d = { user_id: "demo", role: "admin", is_admin: true };
        else if (p.endsWith("/platform/settings"))
          d = { label: "Demo", timezone: "Asia/Shanghai" };
        else if (p.endsWith("/apikey/list")) d = paged(keys);
        else if (p.endsWith("/supply/provider-templates"))
          d = { templates: [] };
        else if (p.endsWith("/supply/providers")) d = { items: providers };
        else if (p.endsWith("/supply/models"))
          d = {
            items: models.map((m, i) => ({
              id: m.model_id,
              slug: m.id,
              display_name: m.display_name,
              offers: [
                {
                  id: `offer${i}`,
                  provider_id: `p${i}`,
                  enabled: true,
                  weight: 1,
                  upstream_model: m.id,
                  protocols: m.protocols,
                },
              ],
            })),
          };
        else if (p.endsWith("/platform/models")) d = { items: models };
        else if (p.endsWith("/supply/manufacturers")) d = { manufacturers: [] };
        else if (p.endsWith("/usage/model_metrics"))
          d = {
            items: models.map((m, i) => ({
              model: home ? ["gpt-5.2", "claude-sonnet-4-5", "gemini-2.5-pro"][i] : m.id,
              requests: 1200,
              input_tokens: 100000,
              output_tokens: 40000,
              cost_usd: home ? [429.21, 255.87, 140.32][i] : [300, 275, 250.4][i],
            })),
          };
        else if (p.endsWith("/member/list"))
          d = paged([
            {
              user_id: "demo",
              name: "Demo Admin",
              email: "demo@example.test",
              role: "admin",
              month_spend_usd: home ? 421.6 : 825.4,
              access_status: "active",
            },
            ...(home ? ["Alex", "Kai", "Sam"].map((name, index) => ({
              user_id: name.toLowerCase(),
              name,
              email: `${name.toLowerCase()}@example.test`,
              role: "member",
              month_spend_usd: [217.2, 122.8, 63.8][index],
              access_status: "active",
            })) : []),
          ]);
        else if (p.endsWith("/usage/summary"))
          d = {
            requests: 12340,
            input_tokens: 350000,
            output_tokens: 120000,
            cost_usd: 825.4,
            fallback_request_count: 0,
            range: { from: "2026-12-01T00:00:00Z", to: "2026-12-12T00:00:00Z" },
          };
        else if (p.endsWith("/usage/trend"))
          d = {
            points: home ? [
              125, 98, 112, 82, 76, 104, 148, 226, 488, 692, 628, 813,
              616, 508, 776, 936, 864, 957, 725, 594, 716, 561, 362, 275,
            ].map((value, hour) => ({
              ts: new Date(Date.UTC(2026, 11, 12, hour - 8)).toISOString(),
              value,
            })) : Array.from({ length: 12 }, (_, i) => ({
              ts: new Date(Date.UTC(2026, 11, 12, i)).toISOString(),
              value: 100 + i * 25,
            })),
            unit: "requests",
          };
        else if (p.endsWith("/billing/records"))
          d = paged([
            {
              period_start: "2026-12-01",
              period_end: "2026-12-31",
              timezone: "Asia/Shanghai",
              requests: 12340,
              input_tokens: 350000,
              output_tokens: 120000,
              amount_usd: "825.40",
              currency: "USD",
            },
          ]);
        else if (p.endsWith("/lyra/executions")) d = paged([execution]);
        else if (p.endsWith("/lyra/executions/detail")) d = { execution };
        else if (p.endsWith("/console/config")) d = {};
        await route.fulfill({ json: { code: 0, message: "ok", data: d } });
      });
      await page.goto(`${origin}/workspace/${url}`);
      if (home) {
        await page.getByText(isExecution ? execution.model : "gpt-5.2", { exact: true }).first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(900);
      } else {
        await page.waitForTimeout(2500);
      }
      if (isExecution) {
        const details = page.getByRole("button", {
          name: locale === "zh" ? "详情" : "Details",
        });
        if (!(await details.count()))
          throw new Error(`Missing execution detail button for ${locale}`);
        await details.first().click();
        await page.waitForTimeout(800);
      }
      if (isCatalog) {
        const switcher = page.getByRole("radiogroup", { name: locale === "zh" ? "视图切换" : "View switcher" });
        await switcher.waitFor();
        const fits = await switcher.getByRole("radio").evaluateAll(buttons =>
          buttons.length === 2 && buttons.every(button => button.scrollHeight <= button.clientHeight && button.scrollWidth <= button.clientWidth),
        );
        if (!fits) throw new Error(`Model list view switcher overflow: ${locale}`);
      }
      const body = await page.locator("body").innerText();
      if (body.includes("Page unavailable") || body.includes("页面暂时不可用"))
        throw new Error(`Failed to render ${locale}/${name}`);
      if (home && isExecution) {
        const cost = page.getByText(execution.cost_usd, { exact: true });
        await cost.waitFor();
        const bounds = await cost.boundingBox();
        if (bounds.y + bounds.height > page.viewportSize().height)
          throw new Error(`Cost outside screenshot: ${locale}/${name}`);
      }
      await page.screenshot({
        path: path.join(stageRoot, locale, `${name}.png`),
      });
      await page.close();
    }
  }
  for (const locale of ["zh", "en"]) {
    for (const [name] of shots) {
      const src = path.join(stageRoot, locale, `${name}.png`);
      if (name === "execution-dark" || name.startsWith("home-")) {
        const suffix = name === "execution-dark" ? "dark" : name.slice(5);
        const { default: sharp } = await import("sharp");
        await mkdir(homeRoot, { recursive: true });
        await sharp(src)
          .webp({ quality: 90 })
          .toFile(path.join(homeRoot, `${locale}-${suffix}.webp`));
      } else {
        await copyFile(src, path.join(outputRoot, locale, `${name}.png`));
      }
    }
  }
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
  await rm(stageRoot, { recursive: true, force: true });
}
