import assert from "node:assert/strict";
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
const desktopExecution = { width: 1440, height: 900 };
const compactExecution = { width: 640, height: 720 };
const carouselViews = {
  portrait: { width: 640, height: 792 },
  tablet: { width: 928, height: 740 },
  standard: { width: 1184, height: 740 },
  desktop: { width: 1296, height: 656 },
  laptop: { width: 1456, height: 656 },
  wide: { width: 1640, height: 656 },
};
const homeViews = {
  ...carouselViews,
  ...Object.fromEntries(
    Object.entries(carouselViews).flatMap(([size, dimensions]) =>
      ["logs", "timeline"].map(view => [`${view}-${size}`, dimensions]),
    ),
  ),
  overview: { width: 1440, height: 1016 },
  compact: { width: 640, height: 864 },
  detail: desktopExecution,
  "detail-compact": compactExecution,
  logs: desktopExecution,
  "logs-compact": compactExecution,
  timeline: desktopExecution,
  "timeline-compact": compactExecution,
};
const shots = [
  ["console-overview", "overview"],
  ["providers-ledger", "providers"],
  ["model-catalog-v1", "models"],
  ["api-keys-quotas", "api-keys"],
  ["billing-audit-health", "billing"],
  ["lyra-orchestration-detail", "logs"],
  ["execution-dark", "logs"],
  ...Object.keys(homeViews).flatMap(view =>
    ["", "-dark"].map(theme => [
      `home-${view}${theme}`,
      view === "overview" || view === "compact" ? "overview" : "logs",
    ]),
  ),
].filter(
  ([name]) =>
    !selected || selected.includes(name) || (selected.includes("home") && name.startsWith("home-")),
);
if (!shots.length) throw new Error("No matching capture names");

const captureTime = new Date("2026-12-12T15:55:00Z");
const executionStart = Date.parse("2026-12-12T09:00:00Z");
const demoCopy = {
  zh: {
    request: "审查缓存刷新改动，指出可能的陈旧读取，并给出回归测试建议。",
    review: "检查缓存刷新时的并发和异常处理。",
    merge: "汇总候选回答，优先说明风险最高的问题。",
    answers: [
      "刷新成功后再原子替换缓存。延迟加载过程，验证并发读取只看到完整的缓存版本。",
      "刷新失败时保留现有缓存。注入加载错误，验证读取继续返回上一个有效值。",
      "刷新成功后再原子替换缓存，失败时保留上一个有效值。补充并发读取及加载失败两类回归测试。",
    ],
    dialog: "执行详情",
    group: "组合",
    orchestration: "执行编排",
    dag: "依赖图",
    timeline: "时间线",
    input: "输入",
    output: "输出",
    billing: "计费明细",
    charge: "实际扣费",
  },
  en: {
    request: "Review the cache refresh change. Flag stale reads and suggest a regression test.",
    review: "Check concurrency and error handling during cache refresh.",
    merge: "Combine the candidate findings and lead with the highest-risk issue.",
    answers: [
      "Publish the new cache atomically after refresh. Delay the loader and verify that concurrent reads see only a complete version.",
      "Keep the existing cache when refresh fails. Inject a loader error and verify that reads return the last valid value.",
      "Publish the refreshed cache atomically and retain the last valid value on failure. Test concurrent reads and loader failures.",
    ],
    dialog: "Execution details",
    group: "Composition",
    orchestration: "Orchestration",
    dag: "DAG",
    timeline: "Timeline",
    input: "Input",
    output: "Output",
    billing: "Billing breakdown",
    charge: "Actual charge",
  },
};

function usd(micros) {
  return (micros / 1_000_000).toFixed(6);
}

function logFixture(locale, key) {
  const copy = demoCopy[locale];
  const at = offset => new Date(executionStart + offset).toISOString();
  const executionId = "exec_example_01";
  const parentId = "req_example_01";
  const steps = [
    { model: "claude-example", role: "panel", start: 0, end: 1740, input: 1000, output: 240, inputRate: 3, outputRate: 15 },
    { model: "gemini-example", role: "panel", start: 80, end: 2220, input: 1100, output: 260, inputRate: 5, outputRate: 22 },
    { model: "gpt-example", role: "synthesizer", start: 2300, end: 4000, input: 2100, output: 360, inputRate: 8, outputRate: 20 },
  ];
  const cost = ({ input, inputRate, output, outputRate }) => input * inputRate + output * outputRate;

  function row(id, model, { start, end, input, output, cost }) {
    return {
      id,
      model,
      time: at(start),
      user_name: "Demo Admin",
      user_id: "demo",
      api_key_name: key.name,
      api_key_id: key.id,
      response_model: null,
      client_ip: null,
      is_stream: false,
      request_path: "/v1/chat/completions",
      route_trace: null,
      first_token_ms: 120,
      duration_ms: end - start,
      original_cost_usd: null,
      cost_usd: Number(usd(cost)),
      cost_usd_exact: usd(cost),
      billing_status: "settled",
      ok: true,
      error_code: null,
      is_fallback: false,
      tokens: { input, output, cached: 0, reasoning: 0 },
    };
  }

  const input = steps.reduce((total, step) => total + step.input, 0);
  const output = steps.reduce((total, step) => total + step.output, 0);
  const totalCost = steps.reduce((total, step) => total + cost(step), 0);
  const end = steps.at(-1).end;
  const execution = {
    execution_id: executionId,
    model: "lyra/review",
    mode: "composition_v1",
    status: "completed",
    attempt_count: steps.length,
    started_at: at(0),
    finished_at: at(end),
    input_tokens: input,
    output_tokens: output,
    total_tokens: input + output,
    cost_usd: usd(totalCost),
  };
  const calls = steps.map((step, index) => ({
    ...row(`req_example_call_${index + 1}`, step.model, { ...step, cost: cost(step) }),
    lyra_execution_id: executionId,
    lyra_parent_request_id: parentId,
    lyra_attempt: {
      role: step.role,
      status: "succeeded",
      started_at: at(step.start),
      ended_at: at(step.end),
    },
  }));
  const parent = {
    ...row(parentId, execution.model, { start: 0, end, input, output, cost: totalCost }),
    lyra_execution_id: executionId,
    lyra_parent_request_id: parentId,
    lyra_execution: execution,
    billing_status: "not_applicable",
  };
  const directCalls = Array.from({ length: 4 }, (_, index) => {
    const start = -(index + 1) * 43_000;
    const step = {
      ...steps[index % steps.length],
      input: 580 + index * 113,
      output: 180 + index * 27,
    };
    return row(`req_example_direct_${index + 1}`, step.model, {
      ...step, start, end: start + 490 + index * 110, cost: cost(step),
    });
  });
  const originalRequest = {
    messages: [{ content: copy.request, role: "user" }],
    model: execution.model,
  };
  const candidates = calls.slice(0, -1).map((call, index) => ({
    request_id: call.id,
    model: call.model,
    output: copy.answers[index],
  }));
  const details = calls.map((call, index) => {
    const step = steps[index];
    const synthesizing = step.role === "synthesizer";
    const request = {
      model: step.model,
      messages: [
        { role: "system", content: synthesizing ? copy.merge : copy.review },
        {
          role: "user",
          content: synthesizing
            ? [copy.request, ...candidates.map(({ model, output }) => `${model}: ${output}`)].join("\n\n")
            : copy.request,
        },
      ],
    };
    const items = [
      { item_id: "input_tokens", quantity: step.input, rate: step.inputRate },
      { item_id: "output_tokens", quantity: step.output, rate: step.outputRate },
    ].map(({ item_id, quantity, rate }) => {
      const amount = usd(quantity * rate);
      return {
        item_id,
        quantity,
        unit: "tokens",
        unit_price_usd_per_1m: rate,
        unit_price_usd_per_1m_exact: String(rate),
        original_cost_usd: Number(amount),
        original_cost_usd_exact: amount,
        cost_usd: Number(amount),
        cost_usd_exact: amount,
      };
    });
    return {
      ...call,
      request_snippet: "",
      response_snippet: "",
      request_headers: {},
      upstream_request_id: null,
      family: "",
      provider_usage: null,
      provider_usage_json: null,
      tool_facts: null,
      tool_billing: null,
      error_reason: null,
      routing_trace: [],
      settled: true,
      billing: {
        mode: "lyra_settlement",
        currency: "USD",
        original_cost_usd: call.cost_usd,
        original_cost_usd_exact: call.cost_usd_exact,
        subtotal_usd: call.cost_usd,
        subtotal_usd_exact: call.cost_usd_exact,
        charged_cost_usd: call.cost_usd,
        charged_cost_usd_exact: call.cost_usd_exact,
        items,
      },
      lyra_content: {
        request,
        request_json: JSON.stringify(request),
        output: copy.answers[index],
        redacted: true,
        expires_at: at(24 * 60 * 60 * 1000),
        ...(synthesizing ? {
          original_request: originalRequest,
          original_request_json: JSON.stringify(originalRequest),
          candidates,
        } : {}),
      },
    };
  });
  return { copy, execution, records: [parent, ...directCalls], calls, details };
}

async function frameOrchestration(drawer, heading, preview, text) {
  const body = drawer.locator('[data-slot="drawer-body"]');
  const bodyBounds = await body.boundingBox();
  const headerBounds = await body.locator("header").boundingBox();
  const headingBounds = await heading.boundingBox();
  const textBottom = await preview.evaluate((node, text) => {
    const content = node.firstChild;
    const start = content.textContent.indexOf(text);
    const range = document.createRange();
    range.setStart(content, start);
    range.setEnd(content, start + text.length);
    return range.getBoundingClientRect().bottom;
  }, text);
  const bottom = bodyBounds.y + bodyBounds.height - 16;
  if (textBottom <= bottom) return { textBottom, bottom };
  const clearHeader = headerBounds.y + headerBounds.height - bodyBounds.y + 4;
  const maxScroll = headingBounds.y - bodyBounds.y - 12;
  const scroll = Math.min(Math.max(textBottom - bottom, clearHeader), maxScroll);
  const moved = await body.evaluate((node, scroll) => {
    const start = node.scrollTop;
    node.scrollBy({ top: scroll, behavior: "instant" });
    return node.scrollTop - start;
  }, scroll);
  return { textBottom: textBottom - moved, bottom };
}

async function openExecution(page, entry, fixture, view) {
  const { copy, calls } = fixture;
  const carouselTimeline = view.startsWith("timeline-") &&
    Object.hasOwn(carouselViews, view.slice("timeline-".length));
  await entry.click();
  const drawer = page.getByRole("dialog", { name: copy.dialog });
  const dag = drawer.locator(".lyra-dag");
  const nodes = dag.locator(".lyra-dag-node");
  await dag.locator("svg > path").nth(3).waitFor({ state: "attached" });
  assert.equal(await nodes.count(), calls.length);
  for (const call of calls) {
    await nodes.filter({ hasText: call.model }).waitFor();
  }
  const synthesis = nodes.filter({ hasText: calls.at(-1).model });
  assert.equal(await synthesis.getAttribute("aria-pressed"), "true");
  await drawer.getByText("$0.04182", { exact: true }).waitFor();
  await drawer.getByText("5,060 Token", { exact: true }).waitFor();
  await drawer.getByText("4.00 s", { exact: true }).waitFor();

  const tab = name => drawer.getByRole("tab", { name, exact: true });
  const heading = drawer.getByRole("heading", { name: copy.orchestration });
  if (view.startsWith("timeline")) {
    const timelineTab = tab(copy.timeline);
    await timelineTab.click();
    assert.equal(await timelineTab.getAttribute("aria-selected"), "true");
    assert.equal(await dag.count(), 0);
    if (carouselTimeline) {
      const timelineRows = [];
      for (const call of calls) {
        const row = drawer.getByRole("button", { name: new RegExp(call.model) });
        await row.waitFor();
        timelineRows.push(row);
      }
      await page.evaluate(() => document.fonts.ready);
      const body = drawer.locator('[data-slot="drawer-body"]');
      await body.evaluate(node => node.scrollTo({ top: 0, behavior: "instant" }));
      const bodyBounds = await body.boundingBox();
      assert(bodyBounds, "Drawer body outside the capture");
      for (const item of [tab(copy.dag), timelineTab, ...timelineRows]) {
        const bounds = await item.boundingBox();
        assert(
          bounds && bounds.x >= bodyBounds.x && bounds.y >= bodyBounds.y &&
            bounds.x + bounds.width <= bodyBounds.x + bodyBounds.width + 1 &&
            bounds.y + bounds.height <= bodyBounds.y + bodyBounds.height + 1,
          "Timeline controls outside the capture",
        );
      }
    } else {
      const candidate = drawer.getByRole("button", { name: new RegExp(calls[0].model) });
      await candidate.click();
      assert.equal(await candidate.getAttribute("aria-pressed"), "true");
      await tab(copy.output).click();
      const output = drawer.locator("pre:visible").filter({ hasText: copy.answers[0] });
      await output.waitFor();
      await page.evaluate(() => document.fonts.ready);
      const { textBottom, bottom } = await frameOrchestration(drawer, heading, output, copy.answers[0]);
      assert(textBottom <= bottom + 1, "Candidate output outside the capture");
    }
  } else {
    assert.equal(await tab(copy.dag).getAttribute("aria-selected"), "true");
    await tab(copy.billing).click();
    const charge = drawer.getByRole("row").filter({ hasText: copy.charge });
    await charge.getByRole("cell", { name: "$0.024", exact: true }).waitFor();
    await tab(copy.input).click();
    const input = drawer.locator("pre:visible").filter({ hasText: copy.request });
    await input.waitFor();
    const viewport = page.viewportSize();
    if (Object.hasOwn(carouselViews, view)) {
      await drawer.locator('[data-slot="drawer-body"]').evaluate(node => node.scrollTo({ top: 0, behavior: "instant" }));
      await drawer.getByText(fixture.execution.model, { exact: true }).first().waitFor();
    } else if (viewport.width > compactExecution.width) {
      await page.evaluate(() => document.fonts.ready);
      const { textBottom, bottom } = await frameOrchestration(drawer, heading, input, copy.request);
      assert(textBottom <= bottom + 1, "Original request outside the capture");
    }
    const bounds = await dag.boundingBox();
    assert(bounds && bounds.y >= 0 && bounds.y + bounds.height <= viewport.height, "Dependency graph outside the capture");
  }
  assert.equal(await page.getByRole("dialog").count(), 1);
}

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
  const paged = (items, query) => ({
    items,
    total: items.length,
    page: 1,
    page_size: Number(query?.get("page_size") ?? 50),
    has_next: false,
  });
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
    const fixture = logFixture(locale, keys[0]);
    await mkdir(path.join(stageRoot, locale), { recursive: true });
    for (const [name, url] of shots) {
      const isCatalog = name === "model-catalog-v1";
      const isDark = name.endsWith("-dark");
      const home = name.startsWith("home-");
      const view = name.replace(/^home-/, "").replace(/-dark$/, "");
      const isLogs = url === "logs";
      const captureDrawer = isLogs && !view.startsWith("logs");
      const errors = [];
      const logRequests = [];
      const page = await browser.newPage({
        timezoneId: "Asia/Shanghai",
        serviceWorkers: "block",
        reducedMotion: "reduce",
        viewport: home ? homeViews[view] : isCatalog
          ? { width: 2160, height: 1350 }
          : desktopExecution,
        deviceScaleFactor: isCatalog ? 4 / 3 : 2,
      });
      page.setDefaultTimeout(12_000);
      page.on("pageerror", error => errors.push(error.message));
      await page.clock.setFixedTime(captureTime);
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
      const context = page.context();
      await context.routeWebSocket("**/*", socket => socket.close());
      await context.route("**/*", async (route) => {
        const u = new URL(route.request().url());
        if (u.origin !== origin) return route.abort();
        if (!u.pathname.startsWith("/api/")) return route.continue();
        let d = paged([]);
        const p = u.pathname;
        if (p.startsWith("/api/v1/logs/")) {
          logRequests.push(u);
        }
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
        else if (p === "/api/v1/logs/list" && u.searchParams.get("view") === "grouped")
          d = paged(fixture.records, u.searchParams);
        else if (p === "/api/v1/logs/list" && u.searchParams.get("view") === "lyra_calls" &&
          u.searchParams.get("execution_id") === fixture.execution.execution_id)
          d = paged(fixture.calls, u.searchParams);
        else if (p === "/api/v1/logs/detail")
          d = fixture.details.find(call =>
            call.id === u.searchParams.get("request_id") && call.api_key_id === u.searchParams.get("key_id"),
          );
        else if (p.endsWith("/console/config")) d = {};
        if (!d) {
          errors.push(`No fixture for ${p}${u.search}`);
          return route.fulfill({ status: 404, json: { code: 404, message: "No demo record" } });
        }
        await route.fulfill({ json: { code: 0, message: "ok", data: d } });
      });
      await page.goto(`${origin}/workspace/${url}`);
      if (isLogs) {
        const entry = page.getByRole("button", { name: fixture.execution.model, exact: true });
        const row = page.getByRole("row").filter({ has: entry });
        await row.getByText(fixture.copy.group, { exact: true }).waitFor();
        assert(logRequests.some(u => u.searchParams.get("view") === "grouped"));
        if (captureDrawer) {
          await openExecution(page, entry, fixture, view);
          assert(logRequests.some(u => u.searchParams.get("view") === "lyra_calls"));
          assert(logRequests.some(u => u.pathname === "/api/v1/logs/detail"));
        }
      } else {
        const readyText = {
          overview: home ? "gpt-5.2" : "gpt-example",
          providers: "Anthropic",
          models: "claude-example",
          "api-keys": keys[0].name,
          billing: "$825.40",
        };
        await page.getByText(readyText[url], { exact: true }).filter({ visible: true }).first().waitFor();
      }
      await page.evaluate(() => document.fonts.ready);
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
      await page.mouse.move(0, 0);
      await page.screenshot({
        animations: "disabled",
        path: path.join(stageRoot, locale, `${name}.png`),
      });
      assert.deepEqual(errors, [], `Browser errors for ${locale}/${name}`);
      console.log(`Captured ${locale}/${name}`);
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
