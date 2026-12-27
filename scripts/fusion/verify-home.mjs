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
const productTitles = { harness: "SkyMythos Harness", "ai-gateway": "AI-Gateway · Lyra", solir: "Solir" };
const chapterNames = { harness: "Harness", "ai-gateway": "Lyra", solir: "Solir" };
const productNames = { harness: "Harness", "ai-gateway": "AI-Gateway", solir: "Solir" };
const chapterDelays = [4400, 4600, 5000, 4800];
const phaseDelays = {
  harness: [730, 1360, 2110, 2000, 2950, 2250, 5100, 3600],
  "ai-gateway": chapterDelays,
  solir: chapterDelays,
};
const gatewayViews = ["overview", "logs", "detail", "timeline"];
const solirViews = ["project", "session", "tasks", "thread"];
const chapterLabels = {
  harness: { zh: ["项目工作区", "IM 绑定", "驻群智能体", "群内协作"], en: ["Workspace", "IM setup", "Group agents", "Group chat"] },
  "ai-gateway": { zh: ["用量总览", "调用日志", "模型协作", "耗时分析"], en: ["Usage", "Call logs", "Model DAG", "Timeline"] },
  solir: { zh: ["项目工作区", "主会话", "任务总览", "推送审批"], en: ["Project", "Chat", "Tasks", "Approval"] },
};

function chaptersFor(hero, product) {
  return hero.locator(`ol[data-sequence="${product}"]`);
}

async function checkChapters(hero, language, product, phase) {
  const chapters = chaptersFor(hero, product);
  const current = product === "harness" ? [0, 0, 0, 1, 1, 1, 2, 3][phase] : phase;
  assert.equal(await chapters.getAttribute("aria-label"), chapterNames[product] + (language === "zh" ? " 演示场景" : " demo scenes"));
  const items = chapters.locator(":scope > li");
  assert.equal(await items.count(), 4);
  for (const [index, label] of chapterLabels[product][language].entries()) {
    const chapter = items.nth(index);
    assert.equal((await chapter.textContent()).trim(), label);
    assert.equal(await chapter.getAttribute("data-scene"), String(index));
    assert.equal(await chapter.getAttribute("aria-current"), index === current ? "step" : null, `${product} ${label}`);
  }
}

async function checkCarouselControls(hero, screen) {
  assert.equal(await hero.locator("[data-playback], [role=tab]").count(), 0);
  assert.equal(await hero.locator("button").count(), 3);
  assert.equal(await hero.getByRole("button").count(), 3);
  assert(await screen.isVisible());
  assert.equal(await hero.getByRole("link").count(), 1);
  const language = await hero.page().locator("html").getAttribute("lang");
  const current = products.indexOf(await hero.locator("[data-screen][data-phase]").getAttribute("data-screen"));
  assert(current >= 0);
  for (const [direction, offset] of [["previous", -1], ["next", 1]]) {
    const name = productNames[products[(current + offset + products.length) % products.length]];
    const control = hero.locator(`button[data-neighbor="${direction}"]`);
    assert.equal(await control.count(), 1);
    assert.equal(await control.getAttribute("aria-label"), language.startsWith("zh") ? `切换到 ${name}` : `Switch to ${name}`);
    const label = control.locator("[data-preview-label]");
    assert(await control.isVisible() && await label.isVisible());
    assert.equal((await label.innerText()).trim(), name);
  }
}

async function checkNeighborPlayback(hero, scene, screen, compact) {
  const page = hero.page();
  const switches = [
    ["previous", "solir"], ["next", "harness"],
    ["next", "ai-gateway"], ["next", "solir"], ["next", "harness"],
  ];
  for (const [direction, product] of switches) {
    const label = hero.locator(`button[data-neighbor="${direction}"] [data-preview-label]`);
    if (compact) await label.tap();
    else await label.click();
    await waitScene(scene, product, 0, false);
    await checkCarouselControls(hero, screen);
    if (product === "solir") {
      await page.clock.runFor(chapterDelays[0]);
      await waitScene(scene, product, 1, false);
    }
  }
}

function sceneState(product, phase, paused) {
  return `[data-screen="${product}"][data-phase="${phase}"][data-paused="${paused}"]`;
}

function waitScene(scene, product, phase, paused) {
  return scene.and(scene.page().locator(sceneState(product, phase, paused))).waitFor({ state: "attached" });
}

async function checkScene(scene, product, phase, paused) {
  const selector = sceneState(product, phase, paused);
  assert(await scene.evaluate((node, selector) => node.matches(selector), selector), selector);
}

async function checkNeighbors(hero, language, dark, current) {
  const screen = hero.locator('[data-screen][data-phase] button[aria-haspopup="dialog"]');
  assert.equal(await screen.locator("[data-slot]").count(), 5);
  for (const offset of [-1, 1]) {
    const product = products[(current + offset + products.length) % products.length];
    const slot = screen.locator(`[data-slot="${offset}"]`);
    await waitWindow(slot);
    const active = slot.locator('[data-view][data-active="true"]');
    assert.equal(await slot.getAttribute("aria-hidden"), "true");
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
    screen.dispatchEvent(new KeyboardEvent("keydown", { key: direction === "next" ? "ArrowRight" : "ArrowLeft", bubbles: true }));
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

async function checkNeighborLayout(hero, screen, frame, label) {
  for (const offset of [-1, 1]) {
    const slot = screen.locator(`[data-slot="${offset}"]`);
    const box = await slot.boundingBox();
    assert(box && (offset < 0 ? box.x + box.width <= frame.x + 1 : box.x >= frame.x + frame.width - 1),
      `预览窗口遮挡中心画面 ${offset} ${label}`);
    const direction = offset < 0 ? "previous" : "next";
    const control = hero.locator(`[data-neighbor="${direction}"]`);
    const area = await control.boundingBox();
    assert(area && area.width >= 44 && area.height >= 44, `切换按钮过小 ${direction} ${label}`);
    assert(area.y >= frame.y + frame.height - 1 ||
      (offset < 0 ? area.x + area.width <= frame.x + 1 : area.x >= frame.x + frame.width - 1),
      `切换按钮遮挡中心画面 ${direction} ${label}`);
    assert(await control.evaluate(node => {
      const rect = node.querySelector("[data-preview-label]").getBoundingClientRect();
      return node.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
    }), `无法点击产品名 ${direction} ${label}`);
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
  await waitWindow(screen);
  await active.scrollIntoViewIfNeeded();
  await active.evaluate(async node => {
    const opacity = node.getAnimations().filter(animation => animation.transitionProperty === "opacity");
    await Promise.all(opacity.map(animation => animation.finished.catch(() => {})));
  });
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
  const visible = parent.locator("img:visible");
  await visible.nth(names.length - 1).waitFor({ state: "visible" });
  const images = await visible.evaluateAll(async nodes => Promise.all(nodes.map(async img => {
    await img.decode();
    if (!img.naturalWidth || !img.naturalHeight) throw new Error("Harness 截图未加载");
    return new URL(img.currentSrc).pathname;
  })));
  assert.deepEqual(images, names.map(name => `${roots.harness}/product/${language}/${name}.webp`));
}

const dingTalkRowBottom = {
  "select-im": { en: 1171, zh: 1144 },
  "bound-im": { en: 1144, zh: 1144 },
  "select-small": { en: 962, zh: 881 },
  "bound-small": { en: 881, zh: 854 },
};

async function checkChannelList(shot, language) {
  const image = shot.locator("img:visible").first();
  const { name, height, available } = await image.evaluate(async img => {
    await img.decode();
    const rect = img.getBoundingClientRect();
    const frame = img.closest("[data-shot]").getBoundingClientRect();
    return {
      name: new URL(img.currentSrc).pathname.split("/").pop().replace(/\.webp$/, ""),
      height: img.naturalHeight,
      available: (frame.bottom - rect.top) / rect.height * img.naturalHeight,
    };
  });
  const bottom = dingTalkRowBottom[name][language];
  assert(available >= bottom && bottom <= height, `${language} ${name} 的 DingTalk 行底部被裁切，可见至 ${available.toFixed(1)}px，需 ${bottom}px`);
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
  const { image, view, box, stage, size } = await frame.evaluate(async node => {
    const stage = node.parentElement.getBoundingClientRect().toJSON();
    const box = node.getBoundingClientRect().toJSON();
    const style = getComputedStyle(node);
    const size = style.backgroundSize;
    const img = new Image();
    img.src = style.backgroundImage.slice(5, -2);
    await img.decode();
    return {
      image: { path: new URL(img.src).pathname, width: img.naturalWidth, height: img.naturalHeight },
      view: node.dataset.view, box, stage, size,
    };
  });
  const variants = [
    { suffix: "-compact", width: 1200, height: 1648, minRatio: 0, maxRatio: 1.08 },
    { suffix: "-window", width: 2800, height: 1750, minRatio: 1.08, maxRatio: 1.94 },
    { suffix: "", width: 2800, height: 1192, minRatio: 1.94, maxRatio: Infinity },
  ];
  const variant = variants.find(({ width, height, minRatio, maxRatio }) =>
    stage.width + 1 >= stage.height * minRatio && stage.width - 1 <= stage.height * maxRatio &&
    Math.abs(box.width - box.height * width / height) < 1);
  assert(variant, `Solir 预览容器 ${stage.width}×${stage.height}，截图框 ${box.width}×${box.height}`);
  const { suffix, width, height } = variant;
  const path = `${roots.solir}/home/solir/${language}/${view}${suffix}${dark ? "-dark.webp" : ".png"}`;
  assert.deepEqual(image, { path, width, height }, `Solir 预览容器 ${stage.width}×${stage.height}`);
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

async function checkProductSections(page, language, product) {
  const scenarios = page.locator("main [data-scenarios] button");
  const preview = page.locator("main [data-product-preview]");
  const tour = page.locator("#tour");
  const steps = tour.locator("button[aria-pressed]");
  assert.equal(await scenarios.count(), 4);
  assert.equal(await steps.count(), 4);
  for (const id of ["breakdown", "lab", product === "ai-gateway" ? "gw-faq" : "faq"]) {
    assert.equal(await page.locator("#" + id).count(), 1, `${product} #${id}`);
  }
  const shots = product === "ai-gateway" ? [0, 1, 2, 3] : [2, 0, 1, 3];
  for (const [index, shot] of shots.entries()) {
    await scenarios.nth(index).click();
    assert.equal(await scenarios.nth(index).getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator('main [data-scenarios] button[aria-pressed="true"]').count(), 1);
    assert.equal(await preview.getAttribute("data-product-preview"), String(index));
    const expected = product === "ai-gateway" ? gatewayPicture(language, false, gatewayViews[shot], false) :
      solirPicture(language, false, solirViews[shot], "-window");
    await checkPicture(preview, expected);
  }
  await scenarios.first().click();
  await scenarios.first().press("ArrowRight");
  assert.equal(await scenarios.nth(1).getAttribute("aria-pressed"), "true");
  await scenarios.nth(1).press("ArrowLeft");
  assert.equal(await scenarios.first().getAttribute("aria-pressed"), "true");
  for (const [index, step] of (await steps.all()).entries()) {
    await step.click();
    assert.equal(await step.getAttribute("aria-pressed"), "true");
    assert.equal(await tour.locator('button[aria-pressed="true"]').count(), 1);
    const expected = product === "ai-gateway" ? gatewayPicture(language, false, gatewayViews[index], false) :
      solirPicture(language, false, solirViews[index], "-window");
    await checkPicture(tour, expected, true);
  }
  const tourOpen = tour.locator('button[aria-haspopup="dialog"]');
  await tourOpen.press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  const expected = product === "ai-gateway" ? gatewayPicture(language, false, "timeline", false) :
    solirPicture(language, false, "thread", "");
  await checkDialogPicture(dialog, language, product, 3, expected);
  await page.keyboard.press("ArrowRight");
  assert.equal(await button(dialog, dialogLabels[product][language][0]).getAttribute("aria-pressed"), "true");
  await dialog.locator("[data-zoomed]").focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  assert.equal(await button(dialog, dialogLabels[product][language][2]).getAttribute("aria-pressed"), "true");
  await closeWithEscape(dialog, tourOpen);
  await tour.getByRole("button", { name: language === "zh" ? "从头查看" : "Start again" }).click();
  assert.equal(await steps.first().getAttribute("aria-pressed"), "true");
  const calls = page.locator("#breakdown button");
  assert.equal(await calls.count(), product === "ai-gateway" ? 3 : 2);
  await calls.last().click();
  assert.equal(await calls.last().getAttribute("aria-pressed"), "true");
  const lab = page.locator("#lab");
  if (product === "ai-gateway") {
    for (const mode of ["Auto", "Composition"]) {
      const choice = button(lab, mode);
      await choice.click();
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
    }
  } else {
    const draft = lab.getByRole("textbox");
    const reset = button(lab, language === "zh" ? "重置" : "Reset");
    await draft.press("Tab");
    assert(await draft.inputValue());
    await draft.fill("local draft");
    await draft.press("Tab");
    assert.equal(await draft.inputValue(), "local draft");
    await reset.click();
    await draft.press("Escape");
    assert.equal(await draft.inputValue(), "");
    assert.equal(await lab.getByRole("button").count(), 1);
  }
}

async function checkProductPreview(page, language, product) {
  const launch = page.locator("main [data-product-preview]");
  assert.equal(await launch.count(), 1);
  assert.equal(await launch.evaluate(node => node.tagName), "BUTTON");
  assert.equal(await launch.getAttribute("aria-haspopup"), "dialog");
  assert(await launch.getAttribute("aria-label"));
  assert.equal(await launch.getAttribute("data-product-preview"), "0");
  const compact = await matchesMedia(launch, product === "ai-gateway" ?
    "(max-width: 700px) and (orientation: portrait)" : "(max-width: 640px) and (orientation: portrait)");
  const expected = product === "ai-gateway" ? gatewayPicture(language, false, "overview", compact) :
    solirPicture(language, false, "tasks", compact ? "-compact" : "-window");
  await checkPicture(launch, expected);
  const { frame, box, fit, viewport } = await launch.evaluate(node => {
    const img = node.querySelector("picture img");
    return {
      frame: node.getBoundingClientRect().toJSON(), box: img.getBoundingClientRect().toJSON(),
      fit: getComputedStyle(img).objectFit, viewport: innerWidth,
    };
  });
  const label = `${product} ${language} ${viewport}px`;
  assert(frame.width > 0 && frame.left >= -1 && frame.right <= viewport + 1, `产品预览超出视口 ${label}`);
  assert(box.width > 0 && box.height > 0 && box.left >= frame.left - 1 && box.right <= frame.right + 1 &&
    box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1, `首图超出预览区域 ${label}`);
  if (compact) assert.equal(fit, "cover", label);
  else assert(Math.abs(box.width * expected[2] / expected[1] - box.height) < 2, `首图比例失真 ${label}`);
  return launch;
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

async function closeWithEscape(dialog, screen) {
  await dialog.page().keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await screen.evaluate(node => node === document.activeElement));
}

async function checkAutoplayDialog(scene, screen, dialog, language, dark, product, phase, compact) {
  if (compact) await screen.tap();
  else await screen.press("Enter");
  await dialog.waitFor();
  await waitScene(scene, product, phase, true);
  const close = button(dialog, language === "zh" ? "关闭详情" : "Close details");
  assert(await close.evaluate(node => node === document.activeElement));
  const expected = product === "ai-gateway" ? gatewayPicture(language, dark, gatewayViews[phase], compact) :
    solirPicture(language, dark, solirViews[phase], compact ? "-compact" : "");
  await checkDialogPicture(dialog, language, product, phase, expected);
  if (phase === 3) await checkScreenshotZoom(dialog, language, product === "solir");
  if (product === "ai-gateway" && phase === 1) {
    await scene.page().clock.runFor(chapterDelays[phase]);
    await checkScene(scene, product, phase, true);
  }
  await closeWithEscape(dialog, screen);
  await waitScene(scene, product, phase, false);
}

async function checkBackgroundPauses(page, scene) {
  await page.evaluate(() => scrollTo({ top: innerHeight * 2, behavior: "instant" }));
  await waitScene(scene, "harness", 0, true);
  await page.clock.runFor(phaseDelays.harness[0]);
  await checkScene(scene, "harness", 0, true);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await waitScene(scene, "harness", 0, false);
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await waitScene(scene, "harness", 0, true);
  await page.clock.runFor(phaseDelays.harness[0]);
  await checkScene(scene, "harness", 0, true);
  await page.evaluate(() => {
    delete document.visibilityState;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await waitScene(scene, "harness", 0, false);
}

async function checkManualPlayback(hero, scene, screen) {
  const page = hero.page();
  await screen.blur();
  await page.keyboard.press("ArrowLeft");
  await checkScene(scene, "harness", 0, false);
  await page.clock.runFor(350);
  await screen.press("ArrowRight");
  await waitScene(scene, "ai-gateway", 0, false);
  await page.clock.runFor(chapterDelays[0] - 1);
  await checkScene(scene, "ai-gateway", 0, false);
  await page.clock.runFor(1);
  await waitScene(scene, "ai-gateway", 1, false);
  await screen.press("ArrowLeft");
  await waitScene(scene, "harness", 0, false);
  await screen.press("ArrowRight");
  await waitScene(scene, "ai-gateway", 0, false);
  await page.clock.runFor(2200);
  await swipeHero(hero, 245, 40);
  await waitScene(scene, "solir", 0, false);
  await page.clock.runFor(chapterDelays[0] - 1);
  await checkScene(scene, "solir", 0, false);
  await page.clock.runFor(1);
  await waitScene(scene, "solir", 1, false);
  await hero.getByRole("link").press("ArrowRight");
  await waitScene(scene, "harness", 0, false);
  await page.clock.runFor(phaseDelays.harness[0]);
  await waitScene(scene, "harness", 1, false);
}

const harnessFrames = [
  ["select-im", ["select-im"], ["select-small"]],
  ["bind-im", ["select-im", "bind-im"], ["select-small", "bind-small"]],
  ["bound-im", ["bound-im"], ["bound-small"]],
  ["group-agents", ["group-agents"], ["group-agents-small"]],
  ["chatlog", ["chatlog-wide"], ["chatlog-small"]],
];

function trackPageErrors(page) {
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400 && response.url().startsWith(origin)) errors.push(response.url());
  });
}

async function openCarouselAtStart(page, language) {
  const start = Date.UTC(2026, 0, 1);
  await page.clock.install({ time: start });
  await page.clock.pauseAt(start + 10000);
  await page.goto(origin + (language === "zh" ? "/zh/" : "/"), { waitUntil: "domcontentloaded" });
  await page.locator("#product-demo " + sceneState("harness", 0, false)).waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function checkCarouselTiming(language, dark = false, compact = false) {
  const viewport = compact ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const page = await browser.newPage({ viewport, hasTouch: compact, reducedMotion: "no-preference" });
  try {
    trackPageErrors(page);
    page.setDefaultTimeout(12000);
    await openCarouselAtStart(page, language);
    const hero = page.locator("#product-demo");
    const scene = hero.locator("[data-phase]");
    const screen = scene.locator("button[aria-haspopup=dialog]");
    const center = screen.locator('[data-slot="0"]');
    const dialog = hero.getByRole("dialog");
    if (dark) await button(page, language === "zh" ? "切换到深色主题" : "Switch to dark theme").click();
    await waitScene(scene, "harness", 0, false);
    await checkCarouselControls(hero, screen);
    await checkNeighborPlayback(hero, scene, screen, compact);
    for (const product of products) {
      const copy = new Set();
      for (const [phase, delay] of phaseDelays[product].entries()) {
        await waitScene(scene, product, phase, false);
        let elapsed = 0;
        if (product === "harness" && phase === 0 && !compact) {
          elapsed = 100;
          await page.clock.runFor(elapsed);
          await checkBackgroundPauses(page, scene);
          await screen.hover();
          assert(await screen.evaluate(node => node.matches(":hover")));
          await screen.focus();
        }
        assert.equal(await hero.getByRole("heading", { level: 1 }).innerText(), productTitles[product]);
        await checkChapters(hero, language, product, phase);
        const description = await hero.locator("h1 + p").innerText();
        assert(description.trim());
        if (language === "en") assert.doesNotMatch(description, /\p{Script=Han}/u);
        copy.add(description);
        if (product === "harness") {
          if (phase >= 3) {
            const [shot, full, small] = harnessFrames[phase - 3];
            const frame = center.locator(`[data-shot="${shot}"]`);
            await checkHarnessImages(frame, language, compact ? small : full);
            if (phase === 3 || phase === 5) await checkChannelList(frame, language);
          }
          if (phase === 2 && !compact) await checkWorkspace(center, language, dark);
        } else {
          await checkProductFrame(center, language, dark, product, phase);
          if (product === "ai-gateway" && phase > 0 && !compact) {
            const state = await center.evaluate(async node => {
              await Promise.all(node.getAnimations({ subtree: true }).map(animation => animation.finished.catch(() => {})));
              const drawer = getComputedStyle(node.querySelector('[data-view="detail"]'), "::after");
              const timeline = getComputedStyle(node.querySelector('[data-view="timeline"]'));
              return { open: drawer.transform === "none", timeline: timeline.opacity === "1" };
            });
            assert.deepEqual(state, { open: phase !== 1, timeline: phase === 3 });
          }
          if (product === "ai-gateway" && phase === 1) {
            elapsed = 250;
            await page.clock.runFor(elapsed);
          }
          await checkAutoplayDialog(scene, screen, dialog, language, dark, product, phase, compact);
        }
        await page.clock.runFor(delay - elapsed - 1);
        await checkScene(scene, product, phase, false);
        await page.clock.runFor(1);
      }
      assert.equal(copy.size, 4, product);
    }
    await waitScene(scene, "harness", 0, false);
    await checkManualPlayback(hero, scene, screen);
    if (!compact) {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.reload({ waitUntil: "networkidle" });
      await waitScene(scene, "harness", 2, true);
      await page.clock.runFor(phaseDelays.harness.reduce((total, delay) => total + delay, 0));
      await checkScene(scene, "harness", 2, true);
      await screen.press("ArrowRight");
      await waitScene(scene, "ai-gateway", 0, true);
      await screen.press("ArrowLeft");
      await waitScene(scene, "harness", 3, true);
    }
  } finally {
    await page.close();
  }
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, hasTouch: true, reducedMotion: "no-preference" });
  trackPageErrors(page);
  page.setDefaultTimeout(12000);
  await openCarouselAtStart(page, "zh");
  const hero = page.locator("#product-demo");
  const title = hero.getByRole("heading", { level: 1 });
  const scene = hero.locator("[data-phase]");
  const screen = scene.locator("button[aria-haspopup=dialog]");
  const center = screen.locator('[data-slot="0"]');
  const dialog = hero.getByRole("dialog");
  const first = await previewImage(center.locator('[data-view="request"]'));
  if (process.env.GITHUB_PAGES === "true" || origin.startsWith("https://") || first.path.startsWith("/sites/fusion/harness/")) {
    for (const product of Object.keys(roots)) roots[product] = (await screenshotAssets("public/sites/fusion", product)).root;
  }
  const rolePaths = ["hr", "finance", "sales", "legal", "operations", "product", "engineering", "it-admin"];
  assert.equal(await title.innerText(), productTitles.harness);
  await checkCarouselControls(hero, screen);
  await checkNeighbors(hero, "zh", false, 0);
  await page.clock.resume();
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
  await screenHandle.dispose();
  await checkCarouselTiming("zh");
  await checkCarouselTiming("en", true, true);
  await checkCarouselTiming("zh", false, true);
  await checkCarouselTiming("en");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const urls = new Set();
  for (const path of ["/zh/", "/"]) {
    const zh = path === "/zh/";
    await page.goto(origin + path, { waitUntil: "networkidle" });
    if (zh) {
      await checkWindowMotion(hero, "next", true);
      await checkWindowMotion(hero, "previous", true);
      await checkScene(scene, "harness", 3, true);
      await page.reload({ waitUntil: "networkidle" });
    }
    await waitScene(scene, "harness", 2, true);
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
    const language = zh ? "zh" : "en";
    await checkWorkspace(center, language, false);
    await screen.click();
    assert.equal(await dialog.locator("img").getAttribute("src"), `${roots.harness}/whitepaper/${language}/skybot-project-workspace.png`);
    assert(await dialog.locator("img").evaluate(async img => { await img.decode(); return img.naturalWidth >= 1440; }));
    await button(dialog, zh ? "放大查看" : "Zoom in").click();
    assert(await dialog.locator('[data-zoomed="true"]').isVisible());
    await button(dialog, zh ? "关闭详情" : "Close details").click();
    await dialog.waitFor({ state: "hidden" });
    assert(await screen.evaluate(node => node === document.activeElement));
    await button(page, zh ? "切换到深色主题" : "Switch to dark theme").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    await checkCarouselControls(hero, screen);
    await checkNeighbors(hero, language, true, 0);
    await checkWorkspace(center, language, true);
    await screen.click();
    assert.equal(await dialog.locator("img").getAttribute("src"), `${roots.harness}/home/harness/${language}-dark.webp`);
    await closeWithEscape(dialog, screen);
    for (const [width, height] of [[641, 844], [390, 844], [320, 568]]) {
      await page.setViewportSize({ width, height });
      const frame = await screen.boundingBox();
      const bottom = await center.locator('[data-visible="true"]').last().boundingBox();
      assert(bottom && bottom.y + bottom.height <= frame.y + frame.height, `紧凑工作区底部被裁切 ${language} ${width}×${height}`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await screen.press("ArrowLeft");
    await waitScene(scene, "solir", 0, true);
    await screen.press("ArrowRight");
    await waitScene(scene, "harness", 3, true);
    await checkHarnessImages(center, language, ["select-small"]);
    await screen.press("Enter");
    await checkHarnessWalkthrough(dialog, language, true);
    await closeWithEscape(dialog, screen);
    for (const [width, height] of [[844, 390], [480, 320], [667, 375]]) {
      await page.setViewportSize({ width, height });
      await screen.press("Enter");
      await dialog.waitFor();
      for (let step = 0; step < 5; step++) await page.keyboard.press("ArrowRight");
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
      await closeWithEscape(dialog, screen);
    }
    await page.setViewportSize({ width: 1691, height: 1083 });
    if (!zh) {
      await screen.press("Enter");
      await checkHarnessWalkthrough(dialog, "en");
      await closeWithEscape(dialog, screen);
    }
    await screen.press("ArrowRight");
    await waitScene(scene, "ai-gateway", 0, true);
    await checkNeighbors(hero, language, true, 1);
    await screen.click();
    await checkGatewayDialog(dialog, language, true, false, 0);
    await closeWithEscape(dialog, screen);
    await screen.press("ArrowRight");
    await waitScene(scene, "solir", 0, true);
    await checkNeighbors(hero, language, true, 2);
    await screen.click();
    await checkSolirDialog(dialog, language, true, "", 0);
    await closeWithEscape(dialog, screen);
    await button(page, zh ? "切换到浅色主题" : "Switch to light theme").click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await checkNeighbors(hero, language, false, 2);
    await screen.press("ArrowLeft");
    await checkNeighbors(hero, language, false, 1);
    await checkProductFrame(center, language, false, "ai-gateway", 0);
    await screen.press("ArrowLeft");
    await checkScene(scene, "harness", 3, true);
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
        const phase = index === 0 ? 3 : 0;
        await checkScene(scene, product, phase, true);
        await checkCarouselControls(hero, screen);
        await checkChapters(hero, language, product, phase);
        if (index === 0) await checkChannelList(center.locator('[data-shot="select-im"]'), language);
        else await checkProductFrame(center, language, false, product, phase);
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
        await checkNeighborLayout(hero, screen, frame, label);
        if (width >= 1200 && height >= 700) {
          const heading = await title.boundingBox();
          const action = await hero.getByRole("link").boundingBox();
          assert(Math.abs(heading.x * 2 + heading.width - width) < 1, "标题未居中 " + label);
          assert(Math.abs(action.x * 2 + action.width - width) < 1, "产品链接未居中 " + label);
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
        const chapters = await chaptersFor(hero, product).boundingBox();
        assert(chapters && chapters.x >= 0 && chapters.x + chapters.width <= width && chapters.y + chapters.height <= height, label);
        assert(chapters.x + chapters.width <= frame.x || chapters.y + chapters.height <= frame.y, `场景进度与画面重叠 ${label}`);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, label);
        if (width === 390) {
          await screen.tap();
          await dialog.waitFor();
          if (index === 1) await checkGatewayDialog(dialog, language, false, true, 0);
          if (index === 2) await checkSolirDialog(dialog, language, false, "-compact", 0);
          await closeWithEscape(dialog, screen);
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
    for (const product of ["ai-gateway", "solir"]) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(origin + (zh ? "/zh/" : "/") + product + "/", { waitUntil: "networkidle" });
      await checkProductSections(page, language, product);
      const sizes = product === "ai-gateway"
        ? [[2440, 1360, true], [1440, 900, true], [1024, 800, true], [701, 1000, false], [700, 1000, false], [640, 360, false], [320, 800, true]]
        : [[1440, 900, true], [1024, 800, true], [641, 1000, false], [640, 1000, false], [640, 360, false], [320, 800, true]];
      for (const [width, height, checkDialog] of sizes) {
        await page.setViewportSize({ width, height });
        const launch = await checkProductPreview(page, language, product);
        if (!checkDialog) continue;
        const preview = page.getByRole("dialog");
        if (width === 1440) {
          await launch.locator("picture img").click({ position: { x: 35, y: 45 } });
          await preview.waitFor();
          const expected = product === "ai-gateway" ? gatewayPicture(language, false, "overview", false) :
            solirPicture(language, false, "tasks", "");
          await checkDialogPicture(preview, language, product, product === "ai-gateway" ? 0 : 2, expected);
          await closeWithEscape(preview, launch);
        }
        await launch.focus();
        await launch.press("Enter");
        await preview.waitFor();
        if (product === "ai-gateway") {
          await checkGatewayDialog(preview, language, false, await matchesMedia(launch, "(max-width: 700px)"), 0);
        } else {
          const compact = await matchesMedia(launch, "(max-width: 640px) and (orientation: portrait)");
          const window = await matchesMedia(launch, "(max-aspect-ratio: 7/5), (max-height: 640px) and (max-aspect-ratio: 27/10)");
          await checkSolirDialog(preview, language, false, compact ? "-compact" : window ? "-window" : "", 2);
        }
        await closeWithEscape(preview, launch);
      }
    }
  }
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
