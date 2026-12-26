import assert from "node:assert/strict";
import sharp from "sharp";
import { screenshotAssets } from "./screenshot-assets.mjs";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const origin = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const errors = [];
const button = (parent, name) => parent.getByRole("button", { name, exact: true });

function routePath(href) {
  return href.startsWith("/") ? href.replace(/\/(?=[?#]|$)/, "") : href;
}

async function previewImage(frame, pseudo = null) {
  return frame.evaluate(async (node, pseudo) => {
    const image = new Image();
    image.src = getComputedStyle(node, pseudo).backgroundImage.slice(5, -2);
    await image.decode();
    return { path: new URL(image.src).pathname, width: image.naturalWidth, height: image.naturalHeight };
  }, pseudo);
}

const roots = { harness: "/sites/fusion", solir: "/sites/fusion", lyra: "/sites/fusion" };
const products = ["harness", "ai-gateway", "solir"];
const productNames = { harness: "Harness", "ai-gateway": "AI-Gateway", solir: "Solir" };
const selectedPhases = ["3", "0", "0"];
const gatewayViews = ["overview", "logs", "detail", "timeline"];
const solirViews = ["project", "session", "tasks", "thread"];
const chapterLabels = {
  "ai-gateway": { zh: ["用量总览", "调用日志", "模型协作", "耗时分析"], en: ["Usage", "Call logs", "Model DAG", "Timeline"] },
  solir: { zh: ["项目工作区", "主会话", "任务总览", "推送审批"], en: ["Project", "Chat", "Tasks", "Approval"] },
};

function chaptersFor(hero, language, product) {
  const name = product === "ai-gateway" ? "Lyra" : productNames[product];
  return hero.getByRole("group", { name: name + (language === "zh" ? " 演示场景" : " demo scenes"), exact: true });
}

const harnessChapters = (hero, language) => chaptersFor(hero, language, "harness");

async function checkChapters(hero, language, product, phase) {
  const chapters = chaptersFor(hero, language, product);
  const buttons = chapters.getByRole("button");
  assert.equal(await buttons.count(), 4);
  for (const [index, label] of chapterLabels[product][language].entries()) {
    const chapter = button(chapters, label);
    assert.equal(await chapter.getAttribute("data-scene"), String(index));
    assert.equal(await chapter.getAttribute("aria-pressed"), String(index === phase), `${product} ${label}`);
  }
}

async function checkNeighbors(hero, language, dark, current) {
  const screen = hero.locator('[data-screen][data-phase] button[aria-haspopup="dialog"]');
  assert.equal(await screen.locator("[data-slot]").count(), 5);
  for (const [direction, offset] of [["previous", -1], ["next", 1]]) {
    const product = products[(current + offset + products.length) % products.length];
    const neighbor = hero.locator(`button[data-neighbor="${direction}"]`);
    const label = neighbor.locator("[data-preview-label]");
    const slot = screen.locator(`[data-slot="${offset}"]`);
    await waitWindow(slot);
    const active = slot.locator('[data-view][data-active="true"]');
    assert.equal(await neighbor.count(), 1);
    assert.equal(await neighbor.getAttribute("aria-label"), language === "zh" ? `切换到 ${productNames[product]}` : `Switch to ${productNames[product]}`);
    assert(await label.isVisible());
    assert((await label.innerText()).includes(productNames[product]));
    assert.equal(await slot.getAttribute("data-product"), product);
    if (product === "ai-gateway") await active.and(slot.locator('[data-view="detail"]')).waitFor();
    if (product === "solir") await active.and(slot.locator('[data-view="tasks"]')).waitFor();
    const view = await active.getAttribute("data-view");
    if (product === "harness") {
      assert(["request", "response", "delivery"].includes(view));
      assert.deepEqual(await previewImage(active), {
        path: `${roots.harness}/home/harness/${language}-${view}${dark ? "-dark" : ""}.webp`, width: 3600, height: 3150,
      });
    } else if (product === "ai-gateway") {
      assert.equal(view, "detail");
      const image = await previewImage(active, "::before");
      const size = image.path.match(/-(portrait|tablet|standard|desktop|laptop|wide)(?:-dark)?\.webp$/)?.[1];
      const sizes = { portrait: [1280, 1584], tablet: [1856, 1480], standard: [2368, 1480], desktop: [2592, 1312], laptop: [2912, 1312], wide: [3280, 1312] };
      assert(size, image.path);
      assert.deepEqual(image, {
        path: `${roots.lyra}/home/lyra/${language}-${size}${dark ? "-dark" : ""}.webp`,
        width: sizes[size][0], height: sizes[size][1],
      });
    } else {
      assert.equal(view, "tasks");
      const image = await previewImage(active);
      const suffix = image.path.match(/(-compact|-window)?(?:-dark\.webp|\.png)$/)?.[1] || "";
      const size = suffix === "-compact" ? [1200, 1648] : suffix === "-window" ? [2800, 1750] : [2800, 1192];
      assert.deepEqual(image, {
        path: `${roots.solir}/home/solir/${language}/${view}${suffix}${dark ? "-dark.webp" : ".png"}`, width: size[0], height: size[1],
      });
    }
  }
}

async function waitWindow(slot) {
  await slot.evaluate(async node => {
    let transitions = node.getAnimations().filter(animation => animation.transitionProperty === "transform");
    while (transitions.length) {
      await Promise.all(transitions.map(animation => animation.finished.catch(() => {})));
      transitions = node.getAnimations().filter(animation => animation.transitionProperty === "transform");
    }
  });
}

async function checkWindowMotion(hero, direction, reduced = false) {
  const screen = hero.locator('[data-screen][data-phase] button[aria-haspopup="dialog"]');
  await Promise.all([
    waitWindow(screen.locator('[data-slot="0"]')),
    waitWindow(screen.locator(`[data-slot="${direction === "next" ? 1 : -1}"]`)),
  ]);
  const result = await hero.evaluate(async (hero, { direction, reduced }) => {
    const screen = hero.querySelector('[data-screen][data-phase] button[aria-haspopup="dialog"]');
    const windows = [screen.querySelector('[data-slot="0"]'), screen.querySelector(`[data-slot="${direction === "next" ? 1 : -1}"]`)];
    const snapshot = () => ({
      screen: screen.getBoundingClientRect().toJSON(),
      windows: windows.map(node => ({ box: node.getBoundingClientRect().toJSON(), slot: node.dataset.slot, product: node.dataset.product, connected: node.isConnected })),
      sameScreen: hero.querySelector('[data-screen][data-phase] button[aria-haspopup="dialog"]') === screen,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    });
    const before = snapshot();
    hero.querySelector(`button[data-neighbor="${direction}"]`).click();
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    const animations = windows.map(node => node.getAnimations().find(item => item.transitionProperty === "transform"));
    if (reduced) return { before, end: snapshot(), transitions: animations.filter(Boolean).length };
    if (animations.some(item => !item)) return { error: "未检测到两个窗口的 transform 过渡" };
    for (const item of animations) item.pause();
    const seek = fraction => {
      for (const item of animations) {
        const { delay, duration } = item.effect.getTiming();
        if (typeof duration !== "number" || !Number.isFinite(duration) || duration <= 0) throw new Error("窗口过渡时长无效");
        item.currentTime = delay + duration * fraction;
      }
      return snapshot();
    };
    const start = seek(0);
    const middle = seek(0.5);
    const end = seek(1);
    for (const item of animations) item.finish();
    return { before, start, middle, end };
  }, { direction, reduced });
  assert(!result.error, result.error);
  const { before, end } = result;
  const snapshots = reduced ? [before, end] : [before, result.start, result.middle, end];
  for (const state of snapshots) {
    assert(state.sameScreen && state.windows.every(node => node.connected) && !state.overflow, `轮播窗口节点或页面溢出异常 ${direction}`);
    for (const field of ["x", "width"]) {
      assert(Math.abs(state.screen[field] - before.screen[field]) < 1, `中心按钮位置或尺寸变化 ${direction}`);
    }
    assert(Math.abs(state.screen.bottom - before.screen.bottom) < 1, `中心按钮底部移动 ${direction}`);
  }
  assert.deepEqual(before.windows.map(node => node.slot), ["0", direction === "next" ? "1" : "-1"]);
  assert.deepEqual(end.windows.map(node => node.slot), [direction === "next" ? "-1" : "1", "0"]);
  assert.notEqual(before.windows[0].product, before.windows[1].product);
  assert.deepEqual(end.windows.map(node => node.product), before.windows.map(node => node.product));
  const center = box => box.x + box.width / 2;
  assert(Math.abs(center(end.windows[1].box) - center(end.screen)) < 1, `进入窗口未居中 ${direction}`);
  if (reduced) {
    assert.equal(result.transitions, 0, `减少动态时仍有窗口过渡 ${direction}`);
    return;
  }
  const sign = direction === "next" ? -1 : 1;
  for (const index of [0, 1]) {
    const start = center(result.start.windows[index].box);
    const middle = center(result.middle.windows[index].box);
    const finish = center(end.windows[index].box);
    assert(Math.abs(start - center(before.windows[index].box)) < 1, `窗口起点不连续 ${direction} ${index}`);
    assert((middle - start) * sign > 1 && (finish - middle) * sign > 1, `窗口未向同一方向连续移动 ${direction} ${index}`);
  }
  const currentShift = center(end.windows[0].box) - center(result.start.windows[0].box);
  const incomingShift = center(end.windows[1].box) - center(result.start.windows[1].box);
  assert(Math.abs(currentShift - incomingShift) < 1, `窗口移动距离不一致 ${direction}`);
}

async function checkNeighborLayout(hero, frame, width, height, label) {
  for (const direction of ["previous", "next"]) {
    const neighbor = hero.locator(`button[data-neighbor="${direction}"]`);
    const name = neighbor.locator("[data-preview-label]");
    const box = await name.boundingBox();
    assert(await neighbor.isVisible() && await neighbor.isEnabled() && box, `侧边入口不可用 ${direction} ${label}`);
    assert(box.x + box.width <= frame.x + 1 || box.x >= frame.x + frame.width - 1 ||
      box.y + box.height <= frame.y + 1 || box.y >= frame.y + frame.height - 1,
      `侧边入口遮挡中心画面 ${direction} ${label}`);
    if (width >= 1200 && height >= 700) {
      assert(direction === "previous" ? box.x + box.width <= frame.x + 1 : box.x >= frame.x + frame.width - 1,
        `侧边入口未位于画面两侧 ${direction} ${label}`);
    }
    await name.click({ trial: true });
  }
}

async function swipeHero(hero, start, end) {
  await hero.evaluate((element, [start, end]) => {
    for (const [type, x] of [["touchstart", start], ["touchend", end]]) {
      const touch = new Touch({ identifier: 1, target: element, clientX: x, clientY: 210 });
      element.dispatchEvent(new TouchEvent(type, { bubbles: true, touches: type === "touchstart" ? [touch] : [], changedTouches: [touch] }));
    }
  }, [start, end]);
}

async function checkWorkspace(screen, language, dark) {
  for (const view of ["request", "response", "delivery"]) {
    const frame = screen.locator(`[data-view="${view}"]`);
    const image = await previewImage(frame);
    assert.equal(image.path, `${roots.harness}/home/harness/${language}-${view}${dark ? "-dark" : ""}.webp`);
    assert.deepEqual([image.width, image.height], [3600, 3150]);
  }
  const active = screen.locator('[data-active="true"]');
  assert.equal(await active.getAttribute("data-view"), "delivery");
  await active.scrollIntoViewIfNeeded();
  const { x, y, width, height } = await active.boundingBox();
  const clip = {
    x: x + width * 0.18,
    y: y + height - width * 0.095,
    width: width * 0.39,
    height: width * 0.09,
  };
  const pixels = async style => sharp(await screen.page().screenshot({ clip, style })).raw().toBuffer();
  const composer = await pixels();
  const uncropped = await pixels('[data-screen="harness"] [data-view="delivery"]::after { clip-path: none !important; }');
  const changed = composer.filter((value, index) => Math.abs(value - uncropped[index]) > 12).length;
  assert(changed < composer.length * 0.001, `SkyBot 输入框或底部状态栏被裁切 ${language} ${dark ? "dark" : "light"}`);
}

async function checkHarnessImages(parent, language, names) {
  const images = await parent.locator("img:visible").evaluateAll(async nodes => Promise.all(nodes.map(async img => {
    await img.decode();
    if (!img.naturalWidth || !img.naturalHeight) throw new Error("Harness 截图未加载");
    return new URL(img.currentSrc).pathname;
  })));
  assert.deepEqual(images, names.map(name => `${roots.harness}/product/${language}/${name}.webp`));
}

async function checkHarnessWalkthrough(dialog, language, compact = false) {
  const zh = language === "zh";
  const steps = [
    ["select-im", "select-small", "配置飞书", "Configure Feishu"],
    ["bind-im", "bind-small", "查看绑定结果", "Check the binding"],
    ["bound-im", "bound-small", "打开群概览", "Open group overview"],
    ["group-overview", "group-overview-small", "查看驻群智能体", "See group agents"],
    ["group-agents", "group-agents-small", "查看群消息", "Read the conversation"],
    ["chatlog", "chatlog-small", "核对委派结果", "See the outcome"],
    ["group-delegations", "group-delegations-small", "重新演示", "Replay"],
  ];
  const tutorial = dialog.locator("[data-step]");
  const zoom = dialog.locator("[data-zoomed]");
  for (const [index, [full, small, zhAction, enAction]] of steps.entries()) {
    assert.equal(await tutorial.getAttribute("data-step"), String(index));
    assert.equal(await zoom.getAttribute("data-zoomed"), "false");
    await checkHarnessImages(dialog, language, [compact ? small : full]);
    assert.equal(await tutorial.locator("small").innerText(), (zh ? "示例数据" : "Sample data") + (index >= 3 ? (zh ? " · 企业版" : " · Enterprise") : ""));
    if (index === 0) {
      await button(dialog, zh ? "切换缩放" : "Toggle zoom").click();
      assert.equal(await zoom.getAttribute("data-zoomed"), "true");
      await checkHarnessImages(dialog, language, [full]);
      assert(await zoom.evaluate(node => node.scrollWidth > node.clientWidth && node.scrollHeight > node.clientHeight));
      await zoom.evaluate(node => node.scrollTo(node.scrollWidth, node.scrollHeight));
      if (compact) {
        await button(dialog, zh ? "切换缩放" : "Toggle zoom").click();
        await swipeHero(zoom, 245, 40);
      } else {
        await dialog.page().keyboard.press("ArrowRight");
      }
      assert(await zoom.evaluate(node => node.scrollLeft === 0 && node.scrollTop === 0));
    } else {
      await button(dialog, zh ? zhAction : enAction).click();
    }
    assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
  }
  assert.equal(await tutorial.getAttribute("data-step"), "0");
  await button(dialog, zh ? "上一步" : "Previous step").click();
  assert.equal(await tutorial.getAttribute("data-step"), "6");
}

async function checkGateway(screen, language, dark, current = "detail") {
  await waitWindow(screen);
  const frame = screen.locator(`[data-current="${current}"]`);
  const active = frame.locator('[data-active="true"]');
  assert.equal(await active.getAttribute("data-view"), current);
  const { image, box, stage } = await active.evaluate(async node => {
    const frame = node.parentElement;
    const image = new Image();
    image.src = getComputedStyle(node, "::before").backgroundImage.slice(5, -2);
    const box = frame.getBoundingClientRect().toJSON();
    const stage = frame.parentElement.getBoundingClientRect().toJSON();
    await image.decode();
    return { image: { path: new URL(image.src).pathname, width: image.naturalWidth, height: image.naturalHeight }, box, stage };
  });
  const suffix = dark ? "-dark" : "";
  const view = image.path.match(/-(portrait|tablet|standard|desktop|laptop|wide)(?:-dark)?\.webp$/)?.[1];
  assert(view, image.path);
  const prefix = current === "detail" ? "" : current + "-";
  assert.equal(image.path, `${roots.lyra}/home/lyra/${language}-${prefix}${view}${suffix}.webp`);
  assert(Math.abs(box.width * image.height / image.width - box.height) < 1, "Lyra 截图比例失真");
  assert(Math.abs(box.left + box.right - stage.left - stage.right) < 1 &&
    Math.abs(box.top + box.bottom - stage.top - stage.bottom) < 1, "Lyra 控制台未居中");
  const scale = Math.min(stage.width / image.width, stage.height / image.height);
  assert(Math.abs(box.width - image.width * scale) < 1 && Math.abs(box.height - image.height * scale) < 1,
    "Lyra 控制台应完整显示并等比放到最大");
  assert(box.width >= stage.width * 0.75 && box.height >= stage.height * 0.75, "Lyra 截图未适配展示区域");
}

const dialogLabels = {
  "ai-gateway": { zh: ["总览", "调用日志", "依赖图", "时间线"], en: ["Overview", "Call Logs", "DAG", "Timeline"] },
  solir: { zh: ["项目工作区", "主会话", "任务总览", "线程详情"], en: ["Project", "Chat", "Tasks", "Thread"] },
};

function gatewayPicture(language, dark, view, compact) {
  const overview = view === "overview";
  const name = compact ? (overview ? "compact" : `${view}-compact`) : view;
  const size = compact ? [1280, overview ? 1728 : 1440] : [2880, overview ? 2032 : 1800];
  return [`${roots.lyra}/home/lyra/${language}-${name}${dark ? "-dark" : ""}.webp`, ...size];
}

function solirPicture(language, dark, view, variant) {
  const suffix = view === "thread" && variant !== "-compact" ? "-window" : variant;
  const size = suffix === "-compact" ? (view === "thread" ? [1680, 2100] : [1200, 1648]) : [2800, suffix ? 1750 : 1192];
  return [`${roots.solir}/home/solir/${language}/${view}${suffix}${dark ? "-dark.webp" : ".png"}`, ...size];
}

async function checkPicture(parent, expected, requireAlt = false) {
  const picture = parent.locator("picture img");
  await picture.waitFor({ state: "visible" });
  const element = await picture.elementHandle();
  try {
    await parent.page().waitForFunction(({ img, path }) => img.currentSrc === new URL(path, location.href).href,
      { img: element, path: expected[0] }).catch(async cause => {
      const source = await element.evaluate(img => img.currentSrc);
      throw new Error(`截图资源应为 ${expected[0]}，浏览器选择了 ${source || "空地址"}`, { cause });
    });
    const { source, alt } = await element.evaluate(async img => {
      await img.decode();
      return { source: [new URL(img.currentSrc).pathname, img.naturalWidth, img.naturalHeight], alt: img.alt };
    });
    assert.deepEqual(source, expected);
    if (requireAlt) assert(alt, expected[0]);
  } finally {
    await element.dispose();
  }
}

async function checkDialogPicture(dialog, language, product, phase, expected) {
  const label = dialogLabels[product][language][phase];
  assert.equal(await button(dialog, label).getAttribute("aria-pressed"), "true", label);
  assert.equal(await dialog.locator('[role="group"] [aria-pressed="true"]').count(), 1);
  await checkPicture(dialog, expected, true);
  assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth), label);
}

async function checkGatewayDialog(dialog, language, dark, compact = false, initial = 2) {
  const check = phase => checkDialogPicture(dialog, language, "ai-gateway", phase, gatewayPicture(language, dark, gatewayViews[phase], compact));
  await check(initial);
  for (const [phase, label] of dialogLabels["ai-gateway"][language].entries()) {
    await button(dialog, label).click();
    await check(phase);
  }
}

async function checkSolirFrame(frame, language, dark) {
  const image = await previewImage(frame);
  const { view, box, stage, size } = await frame.evaluate(node => ({
    view: node.dataset.view,
    box: node.getBoundingClientRect().toJSON(),
    stage: node.parentElement.getBoundingClientRect().toJSON(),
    size: getComputedStyle(node).backgroundSize,
  }));
  const ratio = stage.width / stage.height;
  const [suffix, width, height] = ratio < 1.08 ? ["-compact", 1200, 1648] :
    ratio > 1.94 ? ["", 2800, 1192] : ["-window", 2800, 1750];
  const path = `${roots.solir}/home/solir/${language}/${view}${suffix}${dark ? "-dark.webp" : ".png"}`;
  assert.deepEqual(image, { path, width, height });
  assert.equal(size, "contain", path);
  const scale = Math.min(stage.width / width, stage.height / height);
  assert(Math.abs(box.width - width * scale) < 1 && Math.abs(box.height - height * scale) < 1,
    `Solir 工具栏、摘要和输入区应完整等比显示 ${path}`);
  assert(Math.abs(box.left + box.right - stage.left - stage.right) < 1 &&
    Math.abs(box.top + box.bottom - stage.top - stage.bottom) < 1, `Solir 窗口未居中 ${path}`);
}

async function checkScreenshotZoom(dialog, language, thread = false) {
  const zh = language === "zh";
  const zoomIn = button(dialog, zh ? "放大查看" : "Zoom in");
  const fit = button(dialog, zh ? "适应窗口" : "Fit to window");
  await zoomIn.press("Enter");
  const zoom = dialog.locator('[data-zoomed="true"]');
  assert(await zoom.isVisible());
  assert.equal(await fit.getAttribute("aria-pressed"), "true");
  assert(await fit.evaluate(node => node === document.activeElement));
  assert(await zoom.evaluate(node => node.scrollWidth > node.clientWidth && node.scrollHeight > node.clientHeight));
  if (thread) {
    assert(await zoom.evaluate(node => node.scrollWidth >= 840 && Math.abs(node.scrollLeft + node.clientWidth - node.scrollWidth) <= 1),
      "放大线程详情时应直接看到右侧审批面板");
  }
  await fit.press("Space");
  assert.equal(await zoomIn.getAttribute("aria-pressed"), "false");
  assert(await zoomIn.evaluate(node => node === document.activeElement));
  assert(await dialog.locator('[data-zoomed="false"]').evaluate(node => node.scrollLeft === 0));
  assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
}

async function checkSolirDialog(dialog, language, dark, variant = "", initial = 2) {
  const check = phase => checkDialogPicture(dialog, language, "solir", phase, solirPicture(language, dark, solirViews[phase], variant));
  await check(initial);
  for (const [phase, label] of dialogLabels.solir[language].entries()) {
    await button(dialog, label).click();
    await check(phase);
  }
  await checkScreenshotZoom(dialog, language, true);
}

async function checkProductFrame(center, language, dark, product, phase) {
  await waitWindow(center);
  if (product === "ai-gateway" && phase > 0) {
    await checkGateway(center, language, dark, gatewayViews[phase]);
  } else if (product === "solir" && phase < 3) {
    const frame = center.locator(`[data-active="true"][data-view="${solirViews[phase]}"]`);
    await checkSolirFrame(frame, language, dark);
  } else {
    const extra = center.locator(`[data-extra="${product}"]`);
    assert.equal(await center.locator('[data-view][data-active="true"]').count(), 0);
    if (product === "ai-gateway") {
      const compact = await matchesMedia(center, "(max-width: 700px) and (orientation: portrait)");
      await checkPicture(extra, gatewayPicture(language, dark, "overview", compact));
    } else {
      const compact = await matchesMedia(center, "(max-width: 640px) and (orientation: portrait)");
      await checkPicture(extra, solirPicture(language, dark, "thread", compact ? "-compact" : ""));
      if (compact) {
        const { width, height } = await extra.locator("picture").boundingBox();
        assert(Math.abs(width * 5 / 4 - height) < 1, `推送审批裁剪框比例异常 ${language} ${width}×${height}`);
      }
    }
  }
}

function matchesMedia(locator, query) {
  return locator.page().evaluate(query => matchMedia(query).matches, query);
}

async function checkHomeChapters(hero, scene, screen, center, dialog, language, dark, product, touch = false) {
  const page = hero.page();
  const chapters = chaptersFor(hero, language, product);
  const copy = new Set();
  const zh = language === "zh";
  for (const [phase, label] of chapterLabels[product][language].entries()) {
    const chapter = button(chapters, label);
    if (touch) await chapter.tap();
    else await chapter.click();
    await checkChapters(hero, language, product, phase);
    assert.equal(await scene.getAttribute("data-screen"), product);
    assert.equal(await scene.getAttribute("data-phase"), String(phase));
    assert.equal(await scene.getAttribute("data-paused"), "true");
    const description = await hero.locator("h1 + p").innerText();
    assert(description.trim());
    if (!zh) assert.doesNotMatch(description, /\p{Script=Han}/u);
    copy.add(description);
    await checkProductFrame(center, language, dark, product, phase);
    if (touch) await screen.tap();
    else await screen.press("Enter");
    await dialog.waitFor();
    const close = button(dialog, zh ? "关闭详情" : "Close details");
    assert(await close.evaluate(node => node === document.activeElement));
    const expected = product === "ai-gateway" ? gatewayPicture(language, dark, gatewayViews[phase], touch) :
      solirPicture(language, dark, solirViews[phase], touch ? "-compact" : "");
    await checkDialogPicture(dialog, language, product, phase, expected);
    if (phase === 3) await checkScreenshotZoom(dialog, language, product === "solir");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert(await screen.evaluate(node => node === document.activeElement));
    assert.equal(await scene.getAttribute("data-phase"), String(phase));
  }
  assert.equal(copy.size, 4, product);
  const chapterAt = phase => chapters.locator(`[data-scene="${phase}"]`);
  let current = 3;
  for (const [key, next] of [["ArrowRight", 0], ["ArrowLeft", 3], ["Home", 0], ["End", 3]]) {
    await chapterAt(current).press(key);
    assert.equal(await scene.getAttribute("data-screen"), product);
    assert.equal(await scene.getAttribute("data-phase"), String(next));
    await checkChapters(hero, language, product, next);
    assert(await chapterAt(next).evaluate(node => node === document.activeElement && node.matches(":focus-visible")));
    current = next;
  }
}

async function checkCarouselTiming() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    page.setDefaultTimeout(12000);
    const start = Date.UTC(2026, 0, 1);
    await page.clock.install({ time: start });
    await page.clock.pauseAt(start + 10000);
    await page.goto(origin + "/", { waitUntil: "networkidle" });
    const hero = page.locator("#product-demo");
    const scene = hero.locator("[data-phase]");
    const playback = hero.locator("button[data-playback]");
    await hero.locator('button[data-neighbor="next"]').evaluate(node => node.click());
    await playback.evaluate(node => node.click());
    const delays = [4400, 4600, 5000, 4800];
    for (const product of products.slice(1)) {
      const chapters = chaptersFor(hero, "en", product);
      await chapters.locator('[data-scene="3"]').evaluate(node => node.click());
      await page.clock.runFor(18800);
      assert.equal(await scene.getAttribute("data-screen"), product);
      assert.equal(await scene.getAttribute("data-phase"), "3");
      assert.equal(await scene.getAttribute("data-paused"), "true");
      assert.equal(await playback.getAttribute("data-playback"), "selected");
      await chapters.locator('[data-scene="0"]').evaluate(node => node.click());
      await playback.evaluate(node => node.click());
      for (const [phase, delay] of delays.entries()) {
        const selector = `[data-screen="${product}"][data-phase="${phase}"][data-paused="false"]`;
        await scene.and(hero.locator(selector)).waitFor({ state: "attached" });
        await page.clock.runFor(delay - 1);
        assert(await scene.evaluate((node, selector) => node.matches(selector), selector), selector);
        await page.clock.runFor(1);
      }
    }
    await scene.and(hero.locator('[data-screen="harness"][data-phase="0"]')).waitFor({ state: "attached" });
  } finally {
    await page.close();
  }
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, hasTouch: true });
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400 && response.url().startsWith(origin)) errors.push(response.url());
  });
  page.setDefaultTimeout(12000);
  await page.goto(origin + "/zh/", { waitUntil: "networkidle" });
  const hero = page.locator("#product-demo");
  const title = hero.getByRole("heading", { level: 1 });
  const scene = hero.locator("[data-phase]");
  const screen = scene.locator("button[aria-haspopup=dialog]");
  const center = screen.locator('[data-slot="0"]');
  const playback = hero.locator("button[data-playback]");
  const dialog = hero.getByRole("dialog");
  const waitPhase = (product, phase) => scene.and(hero.locator(`[data-screen="${product}"][data-phase="${phase}"]`)).waitFor();
  const first = await previewImage(center.locator('[data-view="request"]'));
  if (process.env.GITHUB_PAGES === "true" || origin.startsWith("https://") || first.path.startsWith("/sites/fusion/harness/")) {
    for (const product of Object.keys(roots)) roots[product] = (await screenshotAssets("public/sites/fusion", product)).root;
  }
  const rolePaths = ["hr", "finance", "sales", "legal", "operations", "product", "engineering", "it-admin"];
  assert.equal(await title.innerText(), "SkyMythos Harness");
  assert.equal(await hero.getByRole("button").count(), 8);
  assert.equal(await button(hero, "暂停演示").count(), 1);
  await checkNeighbors(hero, "zh", false, 0);
  await checkWindowMotion(hero, "next");
  assert.equal(await scene.getAttribute("data-screen"), "ai-gateway");
  await checkWindowMotion(hero, "previous");
  assert.equal(await scene.getAttribute("data-screen"), "harness");
  await screen.focus();
  const screenHandle = await screen.elementHandle();
  for (const key of ["ArrowRight", "ArrowLeft"]) {
    await screen.press(key);
    assert(await screen.evaluate((node, original) => node === original && node === document.activeElement, screenHandle));
  }
  await page.goto(origin + "/zh/", { waitUntil: "networkidle" });
  for (const [shot, images] of [
    ["select-im", ["select-im"]], ["bind-im", ["select-im", "bind-im"]], ["bound-im", ["bound-im"]],
    ["group-agents", ["group-agents"]], ["chatlog", ["chatlog-wide"]],
  ]) {
    const frame = center.locator(`[data-shot="${shot}"]`);
    await frame.waitFor();
    await checkHarnessImages(frame, "zh", images);
    assert.equal(await harnessChapters(hero, "zh").locator('[aria-pressed="true"]').count(), 1);
  }
  for (const [phase, view] of gatewayViews.entries()) {
    await waitPhase("ai-gateway", phase);
    assert.equal(await title.innerText(), "AI-Gateway · Lyra");
    await checkChapters(hero, "zh", "ai-gateway", phase);
    await checkProductFrame(center, "zh", false, "ai-gateway", phase);
    if (phase > 0) {
      const state = await center.evaluate(async node => {
        await Promise.all(node.getAnimations({ subtree: true }).map(animation => animation.finished.catch(() => {})));
        const drawer = getComputedStyle(node.querySelector('[data-view="detail"]'), "::after");
        const timeline = getComputedStyle(node.querySelector('[data-view="timeline"]'));
        return { open: drawer.transform === "none", timeline: timeline.opacity === "1" };
      });
      assert.deepEqual(state, { open: view !== "logs", timeline: view === "timeline" });
    }
    await screen.click();
    assert.equal(await scene.getAttribute("data-paused"), "true");
    await checkDialogPicture(dialog, "zh", "ai-gateway", phase, gatewayPicture("zh", false, view, false));
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert(await screen.evaluate(node => document.activeElement === node));
    await page.mouse.move(0, 0);
    await screen.blur();
    assert.equal(await scene.getAttribute("data-paused"), "false");
  }
  await waitPhase("solir", 0);
  await checkChapters(hero, "zh", "solir", 0);
  await screen.press("ArrowLeft");
  assert.equal(await scene.getAttribute("data-screen"), "ai-gateway");
  assert.equal(await scene.getAttribute("data-phase"), "0");
  await screen.press("ArrowRight");
  assert.equal(await title.innerText(), "Solir");
  assert(await screen.evaluate(node => document.activeElement === node));
  assert.equal(await scene.getAttribute("data-phase"), "0");
  assert.equal(await scene.getAttribute("data-paused"), "true");
  assert.equal(await button(hero, "播放演示").count(), 1);
  await page.waitForTimeout(1200);
  assert.equal(await title.innerText(), "Solir");
  assert.equal(await scene.getAttribute("data-phase"), "0");
  await playback.click();
  assert.equal(await scene.getAttribute("data-phase"), "0");
  assert.equal(await button(hero, "暂停演示").count(), 1);
  await playback.click();
  assert.equal(await scene.getAttribute("data-paused"), "true");
  assert.equal(await button(hero, "继续演示").count(), 1);
  await page.waitForTimeout(4600);
  assert.equal(await scene.getAttribute("data-phase"), "0");
  await playback.click();
  assert.equal(await button(hero, "暂停演示").count(), 1);
  await screen.hover();
  assert.equal(await scene.getAttribute("data-paused"), "true");
  await page.waitForTimeout(4600);
  assert.equal(await scene.getAttribute("data-phase"), "0");
  await page.mouse.move(0, 0);
  assert.equal(await scene.getAttribute("data-paused"), "false");
  for (const phase of solirViews.keys()) {
    await waitPhase("solir", phase);
    await checkChapters(hero, "zh", "solir", phase);
    await checkProductFrame(center, "zh", false, "solir", phase);
  }
  const solir = button(hero, "放大查看 Solir 工作区");
  await solir.click();
  await checkSolirDialog(dialog, "zh", false, "", 3);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await solir.evaluate(node => document.activeElement === node));
  await page.mouse.move(0, 0);
  await screen.blur();
  await scene.and(hero.locator('[data-screen="harness"]')).waitFor();
  await screen.press("ArrowLeft");
  assert.equal(await scene.getAttribute("data-screen"), "solir");
  assert.equal(await scene.getAttribute("data-phase"), "0");
  await checkNeighbors(hero, "zh", false, 2);
  for (const [direction, index] of [["next", 0], ["previous", 2], ["previous", 1], ["next", 2]]) {
    await hero.locator(`button[data-neighbor="${direction}"]`).click();
    assert.equal(await scene.getAttribute("data-screen"), products[index]);
    assert.equal(await scene.getAttribute("data-phase"), selectedPhases[index]);
    assert.equal(await scene.getAttribute("data-paused"), "true");
    assert.equal(await button(hero, "播放演示").count(), 1);
    await checkNeighbors(hero, "zh", false, index);
  }
  await swipeHero(hero, 40, 245);
  assert.equal(await scene.getAttribute("data-screen"), "ai-gateway");
  assert.equal(await scene.getAttribute("data-phase"), "0");
  assert.equal(await scene.getAttribute("data-paused"), "true");
  assert.equal(await button(hero, "播放演示").count(), 1);
  await swipeHero(hero, 245, 40);
  assert.equal(await scene.getAttribute("data-screen"), "solir");
  assert.equal(await scene.getAttribute("data-phase"), "0");
  assert.equal(await scene.getAttribute("data-paused"), "true");
  await page.mouse.move(0, 0);
  await playback.focus();
  await playback.press("ArrowRight");
  assert.equal(await scene.getAttribute("data-screen"), "harness");
  assert.equal(await scene.getAttribute("data-phase"), "3");
  assert.equal(await button(hero, "播放演示").count(), 1);
  assert(await playback.evaluate(node => node === document.activeElement));
  await playback.press("Enter");
  assert.equal(await scene.getAttribute("data-phase"), "3");
  assert(await playback.evaluate(node => node === document.activeElement));
  await title.filter({ hasText: "AI-Gateway" }).waitFor({ timeout: 22000 });
  assert(await playback.evaluate(node => node === document.activeElement));

  await page.goto(origin + "/", { waitUntil: "networkidle" });
  assert.equal(await hero.getByRole("button").count(), 8);
  assert.equal(await button(hero, "Pause demo").count(), 1);
  await checkNeighbors(hero, "en", false, 0);
  const imSetup = button(harnessChapters(hero, "en"), "IM setup");
  await imSetup.press("Enter");
  assert.equal(await imSetup.getAttribute("aria-pressed"), "true");
  assert.equal(await scene.getAttribute("data-paused"), "true");
  await screen.click();
  await checkHarnessWalkthrough(dialog, "en");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await screen.evaluate(node => node === document.activeElement));
  await imSetup.press("ArrowRight");
  const groupAgents = button(harnessChapters(hero, "en"), "Group agents");
  assert.equal(await groupAgents.getAttribute("aria-pressed"), "true");
  assert(await groupAgents.evaluate(node => node === document.activeElement));
  await screen.press("Enter");
  assert.equal(await dialog.locator("[data-step]").getAttribute("data-step"), "4");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await screen.blur();
  await page.keyboard.press("ArrowLeft");
  assert.equal(await scene.getAttribute("data-screen"), "solir");
  assert.equal(await scene.getAttribute("data-phase"), "0");
  assert.equal(await button(hero, "Play demo").count(), 1);
  await playback.click();
  assert.equal(await scene.getAttribute("data-phase"), "0");
  assert.equal(await button(hero, "Pause demo").count(), 1);
  await playback.click();
  assert.equal(await scene.getAttribute("data-paused"), "true");
  assert.equal(await button(hero, "Resume demo").count(), 1);
  await playback.click();
  assert.equal(await button(hero, "Pause demo").count(), 1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const urls = new Set();
  for (const path of ["/zh/", "/"]) {
    const zh = path === "/zh/";
    await page.goto(origin + path, { waitUntil: "networkidle" });
    if (zh) {
      await checkWindowMotion(hero, "next", true);
      await checkWindowMotion(hero, "previous", true);
      await button(harnessChapters(hero, "zh"), "项目工作区").click();
    }
    if (!zh) assert.doesNotMatch(await page.locator("main").innerText(), /\p{Script=Han}/u);
    for (const id of ["products", "platform", "solutions", "work", "governance", "pricing-overview-title", "security-timeline-heading", "developers", "about", "contact"]) {
      assert.equal(await page.locator("#" + id).count(), 1);
    }
    const nav = page.getByRole("navigation", { name: zh ? "主导航" : "Main navigation", exact: true });
    assert.deepEqual(
      await nav.locator(":scope > [data-menu] > button, :scope > a").evaluateAll(nodes => nodes.map(node => node.textContent.trim())),
      ["Harness", "AI-Gateway", "Solir", zh ? "解决方案" : "Solutions", zh ? "定价" : "Pricing", zh ? "安全合规" : "Security"],
    );
    const productMenus = [
      {
        id: "fusion-products", product: "harness", next: "menu-ai-gateway",
        links: ["harness", "product/skybot", "product/employees", "product/flows", "product/automations", "product/knowledge", "product/environments", "docs", "docs/architecture", "docs/getting-started", "whitepaper", "harness#editions", "poc"],
      },
      {
        id: "menu-ai-gateway", product: "ai-gateway", next: "menu-solir",
        links: ["ai-gateway", "ai-gateway#gw-routing", "ai-gateway#gw-finops", "https://apigo.ai", "docs/lyra", "ai-gateway/whitepaper", "https://github.com/skymythos/lyra"],
      },
      {
        id: "menu-solir", product: "solir", next: "fusion-solutions-menu",
        links: ["solir", "solir#solir-arch-heading", "solir#solir-boundary-heading", "docs/solir", "https://github.com/skymythos/Solir"],
      },
    ];
    for (const { id, product, next, links } of productMenus) {
      const productTrigger = nav.locator(`[aria-controls="${id}"]`);
      const productMenu = page.locator(`#${id}`);
      const productLinks = productMenu.getByRole("link");
      await productTrigger.press("Enter");
      await productMenu.waitFor();
      const menuPaths = (await productLinks.evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))).map(routePath);
      assert.equal(menuPaths.filter(href => href === path + product).length, 1);
      assert.deepEqual(
        menuPaths,
        links.map(link => link.startsWith("https://") ? link : path + link),
      );
      await page.keyboard.press("Tab");
      assert(await productLinks.first().evaluate(link => link.matches(":focus-visible")));
      await page.keyboard.press("Escape");
      await productMenu.waitFor({ state: "hidden" });
      assert(await productTrigger.evaluate(trigger => trigger === document.activeElement));
      await page.keyboard.press("Enter");
      await productMenu.waitFor();
      await productLinks.last().press("Tab");
      await productMenu.waitFor({ state: "hidden" });
      assert(await nav.locator(`[aria-controls="${next}"]`).evaluate(node => node === document.activeElement));
    }
    const solutionTrigger = nav.locator('[aria-controls="fusion-solutions-menu"]');
    const solutionMenu = page.locator("#fusion-solutions-menu");
    const solutionLinks = solutionMenu.getByRole("link");
    assert(await solutionTrigger.evaluate(node => node === document.activeElement));
    await solutionTrigger.press("Enter");
    await solutionMenu.waitFor();
    assert.deepEqual(
      (await solutionLinks.evaluateAll(links => links.map(link => link.getAttribute("href")))).map(routePath),
      [...rolePaths.map(slug => path + "solutions/" + slug), path + "solutions", path + "poc?enquiry=enterprise#main-content"],
    );
    await page.keyboard.press("Tab");
    assert(await solutionLinks.first().evaluate(node => node.matches(":focus-visible")));
    await page.keyboard.press("Escape");
    await solutionMenu.waitFor({ state: "hidden" });
    assert(await solutionTrigger.evaluate(node => node === document.activeElement));
    await solutionTrigger.press("Space");
    await solutionMenu.waitFor();
    await solutionLinks.last().press("Tab");
    await solutionMenu.waitFor({ state: "hidden" });
    assert(await nav.getByRole("link", { name: zh ? "定价" : "Pricing", exact: true }).evaluate(node => node === document.activeElement));
    assert.deepEqual(
      (await page.locator("#products nav a").evaluateAll(links => links.map(link => link.getAttribute("href")))).map(routePath),
      products.map(product => path + product),
    );
    await page.setViewportSize({ width: 1120, height: 320 });
    const productTrigger = nav.locator('[aria-controls="fusion-products"]');
    const productMenu = page.locator("#fusion-products");
    const productLinks = productMenu.getByRole("link");
    await productTrigger.hover();
    await productMenu.waitFor();
    const triggerBox = await productTrigger.boundingBox();
    const panelBox = await productMenu.boundingBox();
    assert(triggerBox && panelBox);
    await page.mouse.move(triggerBox.x + triggerBox.width / 2, panelBox.y + 10, { steps: 10 });
    await page.waitForTimeout(210);
    assert(await productMenu.evaluate(node => node.matches(":hover")), "鼠标无法从导航直接移入产品菜单");
    const productPanel = await productMenu.boundingBox();
    assert(productPanel && productPanel.x >= 0 && productPanel.y >= 0 && productPanel.x + productPanel.width <= 1120 && productPanel.y + productPanel.height <= 320, "短窗口下产品菜单超出视口");
    await productTrigger.focus();
    for (const link of await productLinks.all()) {
      await page.keyboard.press("Tab");
      assert(await link.evaluate(node => node === document.activeElement), "短窗口下产品菜单键盘焦点顺序异常");
    }
    assert(await productMenu.evaluate(node => node.scrollHeight > node.clientHeight && node.scrollTop > 0), "短窗口下产品菜单未随焦点滚动");
    const shortcuts = await productLinks.last().boundingBox();
    assert(shortcuts && shortcuts.y >= productPanel.y && shortcuts.y + shortcuts.height <= productPanel.y + productPanel.height, "短窗口下产品菜单底部链接不可见");
    await page.keyboard.press("Escape");
    await productMenu.waitFor({ state: "hidden" });
    assert(await productTrigger.evaluate(trigger => trigger === document.activeElement));
    await page.setViewportSize({ width: 1691, height: 1083 });
    await button(page, zh ? "切换到深色主题" : "Switch to dark theme").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    const language = zh ? "zh" : "en";
    assert.equal(await hero.getByRole("button").count(), 8);
    assert.equal(await playback.count(), 0);
    await checkNeighbors(hero, language, true, 0);
    await checkWorkspace(center, language, true);
    await screen.click();
    assert.equal(await dialog.locator("img").getAttribute("src"), `${roots.harness}/home/harness/${language}-dark.webp`);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.setViewportSize({ width: 390, height: 844 });
    await button(harnessChapters(hero, language), zh ? "IM 绑定" : "IM setup").click();
    await checkHarnessImages(center, language, ["select-small"]);
    const viewDemo = button(hero, zh ? "放大查看" : "View demo");
    await viewDemo.press("Enter");
    await checkHarnessWalkthrough(dialog, language, true);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert(await viewDemo.evaluate(node => node === document.activeElement));
    for (const [width, height] of [[844, 390], [480, 320], [667, 375]]) {
      await page.setViewportSize({ width, height });
      await button(harnessChapters(hero, language), zh ? "群内协作" : "Group chat").click();
      await screen.press("Enter");
      const outcome = button(dialog, zh ? "核对委派结果" : "See the outcome");
      await outcome.waitFor();
      assert.equal(await dialog.locator("[data-step]").getAttribute("data-step"), "5");
      assert(await outcome.evaluate(node => {
        const frame = node.closest("dialog");
        const { top, bottom, x, width } = node.getBoundingClientRect();
        return top >= 0 && bottom <= Math.min(innerHeight, frame.getBoundingClientRect().bottom) &&
          frame.scrollTop === 0 && node.contains(document.elementFromPoint(x + width / 2, bottom - 2));
      }), `横屏弹窗底部操作未完整显示 ${language} ${width}×${height}`);
      await outcome.click();
      assert.equal(await dialog.locator("[data-step]").getAttribute("data-step"), "6");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert(await screen.evaluate(node => node === document.activeElement));
    }
    await page.setViewportSize({ width: 1691, height: 1083 });
    await screen.press("ArrowRight");
    await checkNeighbors(hero, language, true, 1);
    assert.equal(await scene.getAttribute("data-phase"), "0");
    await checkHomeChapters(hero, scene, screen, center, dialog, language, true, "ai-gateway");
    await screen.click();
    await checkGatewayDialog(dialog, language, true, false, 3);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await screen.press("ArrowRight");
    await checkNeighbors(hero, language, true, 2);
    assert.equal(await scene.getAttribute("data-phase"), "0");
    await checkHomeChapters(hero, scene, screen, center, dialog, language, true, "solir");
    await screen.click();
    await checkSolirDialog(dialog, language, true, "", 3);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await button(page, zh ? "切换到浅色主题" : "Switch to light theme").click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await checkNeighbors(hero, language, false, 2);
    await screen.press("ArrowLeft");
    await checkNeighbors(hero, language, false, 1);
    await checkProductFrame(center, language, false, "ai-gateway", 0);
    await screen.press("ArrowLeft");
    await checkNeighbors(hero, language, false, 0);
    await button(harnessChapters(hero, language), zh ? "项目工作区" : "Workspace").click();
    await checkWorkspace(center, language, false);
    const actions = zh ? ["查看工作区", "查看控制台"] : ["View workspace", "View console"];
    for (const [index, label] of actions.entries()) {
      if (index > 0) await screen.press("ArrowRight");
      const trigger = button(hero, label);
      await trigger.click();
      assert(await dialog.locator("img").evaluate(async img => { await img.decode(); return img.naturalWidth >= 1440; }));
      if (index === 1) await checkGatewayDialog(dialog, language, false, false, 0);
      await button(dialog, zh ? "放大查看" : "Zoom in").click();
      assert(await dialog.locator('[data-zoomed="true"]').isVisible());
      await button(dialog, zh ? "关闭详情" : "Close details").click();
      await dialog.waitFor({ state: "hidden" });
      assert(await trigger.evaluate(node => node === document.activeElement));
    }
    await screen.press("ArrowLeft");
    assert.equal(await scene.getAttribute("data-screen"), "harness");
    const diagram = page.locator("#platform");
    assert(await diagram.isHidden());
    await page.locator('#about a[href="#platform"]').click();
    await diagram.waitFor();
    const collapse = diagram.locator('a[href="#products"]');
    await collapse.click();
    await diagram.waitFor({ state: "hidden" });
    const explore = button(page, zh ? "体验客户反馈处理流程" : "Try the feedback workflow");
    await explore.click();
    await page.locator("#work").waitFor();
    await page.keyboard.press("Escape");
    await page.waitForURL(url => url.hash === "#products");
    await page.waitForFunction(() => document.activeElement === document.querySelector("#products button"));
    const roles = page.locator("#solutions").getByRole("tab");
    assert.equal(await roles.count(), 8);
    for (const role of await roles.all()) {
      await role.click();
      assert.equal(await role.getAttribute("aria-selected"), "true");
      urls.add(await page.locator("#solutions").getByRole("tabpanel").getByRole("link").evaluate(node => node.href));
    }
    for (const id of ["employees", "knowledge", "work"]) {
      await page.evaluate(hash => { location.hash = hash; }, id);
      await page.waitForFunction(hash => document.querySelector("#work [role=tab][aria-selected=true]")?.id.includes(hash), id);
      assert(await page.locator("#work").isVisible());
      for (const url of await page.locator("#work a").evaluateAll(nodes => nodes.map(node => node.href))) urls.add(url);
    }
    await page.keyboard.press("Escape");
    await page.locator("#work").waitFor({ state: "hidden" });
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    const sizes = [
      [2436, 1364], [1920, 1080], [1691, 1083], [1440, 900], [1366, 768], [1280, 720],
      [3440, 1440], [1280, 1080], [1101, 844], [961, 844], [901, 844], [768, 1024], [1024, 768],
      [1200, 700], [1840, 900], [2560, 800], [1280, 640], [844, 390], [480, 320], [641, 844], [390, 844], [320, 568],
    ];
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      if (width >= 1920) {
        const solutions = page.locator('header [aria-controls="fusion-solutions-menu"]');
        const menu = page.locator("#fusion-solutions-menu");
        await solutions.hover();
        await menu.waitFor();
        const trigger = await solutions.boundingBox();
        const panel = await menu.boundingBox();
        await page.mouse.move(trigger.x + trigger.width / 2, panel.y + 10);
        await page.waitForTimeout(210);
        assert(await page.locator("#fusion-solutions-menu:hover").isVisible(), "鼠标无法从导航直接移入解决方案菜单 " + width);
        await page.keyboard.press("Escape");
        await menu.waitFor({ state: "hidden" });
      }
      let gatewayFrame;
      for (const [index, product] of products.entries()) {
        if (await scene.getAttribute("data-screen") !== product) await screen.press("ArrowRight");
        assert.equal(await scene.getAttribute("data-screen"), product);
        if (index === 0) await button(harnessChapters(hero, language), zh ? "项目工作区" : "Workspace").click();
        assert.equal(await hero.getByRole("button").count(), 8);
        assert.equal(await hero.locator("button[aria-pressed], [data-playback]").count(), 4);
        assert.equal(await scene.getAttribute("data-phase"), index === 0 ? "2" : selectedPhases[index]);
        if (index > 0) {
          await checkChapters(hero, language, product, 0);
          await checkProductFrame(center, language, false, product, 0);
        }
        if (index === 2) {
          for (const view of ["project", "session", "tasks"]) {
            await checkSolirFrame(center.locator(`[data-view="${view}"]`), language, false);
          }
        }
        const label = `${path} ${product} ${width}×${height}`;
        assert.equal(await hero.getByRole("list", { name: zh ? "演示中的功能" : "Features in this demo" }).count(), 0, "首屏不应附加功能标注 " + label);
        assert.equal(routePath(await hero.getByRole("link").getAttribute("href")), path + product, label);
        if (index === 1) assert.equal(await title.innerText(), "AI-Gateway · Lyra", label);
        const frame = await screen.boundingBox();
        assert.equal((await hero.boundingBox()).height, height, "首屏高度不等于视口 " + label);
        assert.equal(await page.locator("#about").evaluate(node => Math.round(node.getBoundingClientRect().top + scrollY)), height, label);
        if (index === 1) gatewayFrame = frame;
        if (index === 2) assert.deepEqual(frame, gatewayFrame, "AI-Gateway 和 Solir 切换导致画面移动 " + label);
        assert(frame.y >= 68 && frame.y + frame.height <= height, "产品画面超出首屏 " + label);
        if (index === 0 && width <= 700) {
          const bottom = await center.locator("[data-visible]").last().boundingBox();
          assert(bottom && bottom.y + bottom.height <= frame.y + frame.height, "紧凑工作区底部被裁切 " + label);
        }
        await checkNeighborLayout(hero, frame, width, height, label);
        if (width >= 1200 && height >= 700) {
          const heading = await title.boundingBox();
          const action = await hero.getByRole("link").boundingBox();
          const detail = await button(hero, actions[index === 1 ? 1 : 0]).boundingBox();
          assert(Math.abs(heading.x * 2 + heading.width - width) < 1, "标题未居中 " + label);
          assert(Math.abs(action.x + detail.x + detail.width - width) < 1, "操作按钮未居中 " + label);
          assert.equal(action.height, detail.height, label);
          assert(Math.abs(frame.x * 2 + frame.width - width) < 1, "产品画面未居中 " + label);
          assert(frame.width <= 1320 && frame.width >= Math.min(1000, width * 0.74) - 1, "产品画面宽度异常 " + label);
          assert(frame.height <= frame.width * 5 / 8 + 1, "产品窗口过高导致侧栏被裁切 " + label);
          if (width >= 1920 && height >= 1080) {
            assert.equal(frame.width, 1320, label);
            if (height >= 1364) assert(frame.height >= 800 && height - frame.y - frame.height < 150, "原型偏矮或底部留白过大 " + label);
            assert(action.y > heading.y + heading.height, "操作按钮未置于文案下方 " + label);
            assert(frame.y - action.y - action.height >= 48 && frame.height >= 560, "首屏留白或产品高度不足 " + label);
          }
        }
        const chapters = await chaptersFor(hero, language, product).boundingBox();
        assert(chapters && chapters.x >= 0 && chapters.x + chapters.width <= width && chapters.y + chapters.height <= height, label);
        assert(chapters.x + chapters.width <= frame.x || chapters.y + chapters.height <= frame.y, `场景按钮与画面重叠 ${label}`);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, label);
        if (width === 390) {
          if (index > 0) await checkHomeChapters(hero, scene, screen, center, dialog, language, false, product, true);
          await screen.tap();
          await dialog.waitFor();
          if (index === 1) await checkGatewayDialog(dialog, language, false, true, 3);
          if (index === 2) await checkSolirDialog(dialog, language, false, "-compact", 3);
          await page.keyboard.press("Escape");
          await dialog.waitFor({ state: "hidden" });
        } else if (index > 0 && [320, 480, 844].includes(width)) {
          for (const [phase, name] of chapterLabels[product][language].entries()) {
            await button(chaptersFor(hero, language, product), name).tap();
            await checkChapters(hero, language, product, phase);
            await checkProductFrame(center, language, false, product, phase);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, label);
          }
        } else if (index === 1) {
          await button(chaptersFor(hero, language, product), chapterLabels[product][language][2]).click();
          await checkGateway(center, language, false);
        }
        for (const url of await hero.locator("a").evaluateAll(nodes => nodes.map(node => node.href))) urls.add(url);
      }
    }
    await swipeHero(hero, 245, 40);
    await title.filter({ hasText: "Harness" }).waitFor();
    assert.equal(await scene.getAttribute("data-phase"), "3");
    await button(page, zh ? "打开导航" : "Open navigation").click();
    const mobileNav = page.getByRole("dialog");
    assert.equal(routePath(await mobileNav.locator('a[href$="#editions"]').getAttribute("href")), path + "harness#editions");
    for (const slug of rolePaths) {
      assert.equal(await mobileNav.locator(`a[href="${path}solutions/${slug}"], a[href="${path}solutions/${slug}/"]`).count(), 1);
    }
    await mobileNav.locator('a[href="#about"]').click();
    await page.waitForURL(url => url.hash === "#about");
    assert.equal(await page.locator("dialog[open]").count(), 0);
    for (const url of await page.locator('main a[href^="/"]').evaluateAll(nodes => nodes.map(node => node.href))) urls.add(url);
    await page.setViewportSize({ width: 1440, height: 900 });
  }
  for (const language of ["en", "zh"]) {
    const zh = language === "zh";
    await page.goto(origin + (zh ? "/zh/ai-gateway/" : "/ai-gateway/"), { waitUntil: "networkidle" });
    const launch = button(page, zh ? "放大查看 Lyra 控制台" : "Enlarge Lyra console");
    const preview = page.getByRole("dialog");
    for (const width of [2440, 1440, 1024, 320]) {
      await page.setViewportSize({ width, height: width === 2440 ? 1360 : 800 });
      assert(await launch.evaluate(button => {
        const figure = button.parentElement.querySelector("figure");
        const frame = figure.getBoundingClientRect();
        const image = [...figure.querySelectorAll("img")].find(img => img.clientWidth);
        const hit = button.getBoundingClientRect();
        return !figure.querySelector("figcaption") && !button.querySelector("svg") &&
          image && Math.abs(image.clientWidth / image.clientHeight - 1.6) < 0.02 &&
          frame.left >= 0 && frame.right <= window.innerWidth &&
          (window.innerWidth < 2400 || image.clientWidth >= 1000) &&
          ["left", "right", "top", "bottom"].every(edge => Math.abs(hit[edge] - frame[edge]) < 1);
      }), `Lyra ${language} ${width}px`);
      await launch.focus();
      await launch.press("Enter");
      await preview.waitFor();
      await checkGatewayDialog(preview, language, false, width === 320);
      await page.keyboard.press("Escape");
      await preview.waitFor({ state: "hidden" });
      assert(await launch.evaluate(node => document.activeElement === node));
    }
    await page.goto(origin + (zh ? "/zh/solir/" : "/solir/"), { waitUntil: "networkidle" });
    const workspace = button(page, zh ? "放大查看 Solir 工作区" : "Enlarge Solir workspace");
    for (const [width, variant] of [[1440, ""], [1024, "-window"], [320, "-compact"]]) {
      await page.setViewportSize({ width, height: 800 });
      const cover = workspace.locator("..").locator("figure img:visible");
      const expected = `${roots.solir}/home/solir/${language}/tasks${width === 320 ? "-compact" : "-window"}.png`;
      await page.waitForFunction(({ img, path }) => img.complete && img.currentSrc === new URL(path, location.href).href,
        { img: await cover.elementHandle(), path: expected });
      const image = await cover.evaluate(async img => {
        await img.decode();
        return [new URL(img.currentSrc).pathname, img.naturalWidth, img.naturalHeight];
      });
      assert.deepEqual(image, [expected, ...(width === 320 ? [1200, 1648] : [2800, 1750])]);
      await workspace.press("Enter");
      await preview.waitFor();
      await checkSolirDialog(preview, language, false, variant);
      await page.keyboard.press("Escape");
      await preview.waitFor({ state: "hidden" });
      assert(await workspace.evaluate(node => document.activeElement === node));
    }
  }
  await checkCarouselTiming();
  await page.goto(origin + "/zh/#work", { waitUntil: "networkidle" });
  await page.locator("dialog[open] #work").waitFor();
  await page.keyboard.press("Escape");
  await page.goto(origin + "/#platform", { waitUntil: "networkidle" });
  await page.locator("#platform").waitFor();
  await page.goto(origin + "/zh/#foundation-heading", { waitUntil: "networkidle" });
  await page.locator("#platform").waitFor();
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto(origin + "/#knowledge", { waitUntil: "networkidle" });
  const selected = page.locator('#work [role="tab"][aria-selected="true"]');
  await selected.waitFor();
  assert.match(await selected.getAttribute("id"), /knowledge$/);
  assert((await selected.boundingBox()).x > 0);
  assert(await selected.evaluate(node => node.getBoundingClientRect().right <= window.innerWidth));
  for (const url of urls) assert.equal((await page.request.get(url)).status(), 200, url);
  assert.deepEqual(errors, []);
  console.log("首页轮播、详情、导航、双语、主题、岗位、能力锚点和移动端检查通过，站内链接数", urls.size);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser.close();
}
