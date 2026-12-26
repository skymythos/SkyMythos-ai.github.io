"use client";

import { harnessScreenRoot } from "@/lib/screenshot-roots";
import Image from "next/image";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { FlagshipSlug } from "./products-data";
import { productScreen } from "./product-screens";
import { GatewayFrame, GatewayPreview, gatewayViews, type GatewayView } from "./gateway-preview";
import { HarnessConsoleView, HarnessWalkthrough, isHarnessConsolePhase } from "./home-harness-demo";
import { SolirFrame, SolirPreview, solirViews, type SolirView } from "./solir-preview";
import { useSwipe } from "./use-swipe";
import styles from "./home-product-scenes.module.css";

type SceneProps = {
  children: ReactNode;
  locale: Locale;
  product: FlagshipSlug;
  phase: number;
  paused: boolean;
  onDetails: (trigger: HTMLButtonElement) => void;
  details: { trigger: HTMLButtonElement; phase: number } | null;
  onClose: () => void;
};

type Text = (zh: string, en: string) => string;

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useDarkTheme() {
  return useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === "dark", () => false);
}

const workspaceViews = ["request", "response", "delivery"];

function WorkspacePreview({ phase, locale }: { phase: number; locale: Locale }) {
  return workspaceViews.map((view, index) => {
    const src = `${harnessScreenRoot}/home/harness/${locale}-${view}`;
    return (
      <span
        key={view}
        className={styles.workspace}
        data-view={view}
        data-active={index === Math.min(phase, workspaceViews.length - 1)}
        style={{ "--light": `url("${src}.webp")`, "--dark": `url("${src}-dark.webp")` } as CSSProperties}
      />
    );
  });
}

function CompactWorkspace({ phase, text }: { phase: number; text: Text }) {
  return (
    <span className={styles.compact}>
      <strong className={styles.appTitle}>SkyBot <span>{text("项目工作区", "Workspace")}</span></strong>
      <span className={styles.request}>
        {text("参照《私有化安全与交付规范》，整理上线检查清单，附上原文出处。", "Draft a go-live checklist from our rollout policy and cite the source for each check.")}
      </span>
      <span data-visible={phase >= 1}>
        <strong>{text("私有化交付检查清单", "Rollout checklist")}</strong>
        <span>{text("核对网络出站策略", "Check network policies")} <b>§ 3.2</b></span>
        <span>{text("验证沙箱凭据隔离", "Verify secret isolation")} <b>§ 4.1</b></span>
      </span>
      <span className={styles.result} data-visible={phase >= 2}>rollout-checklist.md <b>{text("待确认", "Pending")}</b></span>
    </span>
  );
}

type ScreenshotProps = { locale: Locale; text: Text } & (
  | { kind: "harness" }
  | { kind: "ai-gateway"; view: GatewayView; alt: string }
  | { kind: "solir"; view: SolirView; alt: string }
);

function Screenshot(props: ScreenshotProps) {
  const { locale, kind, text } = props;
  const [zoomed, setZoomed] = useState(false);
  const dark = useDarkTheme();
  const solir = kind === "solir";
  const thread = solir && props.view === "thread";
  const viewport = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const area = viewport.current;
    if (!thread || !area) return;
    area.scrollLeft = zoomed ? area.scrollWidth : 0;
    area.scrollTop = zoomed ? area.scrollHeight * 0.22 : 0;
  }, [thread, zoomed]);
  const image = productScreen("harness", locale);

  return (
    <figure className={styles.figure}>
      <div className={styles.imageToolbar}>
        <figcaption>{solir ? text("Orbit · 示例数据", "Orbit · Sample data") : text("控制台界面 · 示例数据", "Console · Sample data")}</figcaption>
        <button type="button" onClick={() => setZoomed((value) => !value)} aria-pressed={zoomed}>
          {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
          {zoomed ? text("适应窗口", "Fit to window") : text("放大查看", "Zoom in")}
        </button>
      </div>
      <div ref={viewport} className={styles.imageViewport} data-product={kind} data-thread={thread} data-zoomed={zoomed} tabIndex={0} aria-label={text("可滚动的界面原图", "Scrollable screenshot")}>
        {solir ? (
          <SolirFrame locale={locale} view={props.view} dark={dark} alt={props.alt} />
        ) : kind === "ai-gateway" ? (
          <GatewayFrame locale={locale} view={props.view} dark={dark} alt={props.alt} />
        ) : (
          <Image src={dark ? image.dark : image.light} width={2880} height={1800} unoptimized alt={image.label} />
        )}
      </div>
      {zoomed && <p className={styles.imageHint}>{text("滚动查看放大后的界面。", "Scroll to explore the enlarged image.")}</p>}
    </figure>
  );
}

type DetailProps = {
  locale: Locale;
  phase: number;
  onSelect: (phase: number) => void;
  text: Text;
};

function GatewayDetails({ locale, phase, onSelect, text }: DetailProps) {
  const view = gatewayViews[phase];
  const labels = {
    overview: text("总览", "Overview"),
    logs: text("调用日志", "Call Logs"),
    detail: text("依赖图", "DAG"),
    timeline: text("时间线", "Timeline"),
  };
  const descriptions = {
    overview: text("Lyra 控制台的请求量趋势和各模型费用占比", "Request volume and cost share by model in the Lyra console"),
    logs: text("调用日志按请求汇总 Lyra 代码评审的用量和费用", "Lyra Call Logs showing usage and cost grouped by request"),
    detail: text("代码评审的依赖图显示两个候选模型如何将回答交给合成模型", "Code review DAG showing two candidate models passing answers to the synthesizer"),
    timeline: text("代码评审中候选与合成模型的调用顺序和耗时", "Order and duration of the candidate and synthesis calls in a code review"),
  };
  return (
    <div className={styles.detailBody}>
      <div className={styles.views} role="group" aria-label={text("选择 Lyra 界面", "Choose a Lyra view")}>
        {gatewayViews.map((item, index) => (
          <button key={item} type="button" aria-pressed={item === view} onClick={() => onSelect(index)}>
            {labels[item]}
          </button>
        ))}
      </div>
      <p className={styles.sceneDescription} aria-hidden="true">{descriptions[view]}</p>
      <Screenshot key={view} locale={locale} kind="ai-gateway" view={view} text={text} alt={descriptions[view]} />
    </div>
  );
}

function SolirDetails({ locale, phase, onSelect, text }: DetailProps) {
  const view = solirViews[phase];
  const labels = {
    project: text("项目工作区", "Project"),
    session: text("主会话", "Chat"),
    tasks: text("任务总览", "Tasks"),
    thread: text("线程详情", "Thread"),
  };
  const descriptions = {
    project: text("Orbit 项目中可选择 Claude Code 或 OpenAI Codex，输入区显示只读权限和当前分支", "Orbit with the Claude Code and OpenAI Codex selector, read-only access and the current branch"),
    session: text("Claude Code 汇报重试策略的进度，输入区提示可按 Tab 采纳下一条消息", "Claude Code reports on the retry fix and suggests a follow-up you can accept with Tab"),
    tasks: text("Orbit 任务总览按状态分组，重试策略的分支推送正在等待审批", "Orbit threads grouped by status, with the retry branch awaiting approval to push"),
    thread: text("重试策略线程的详情显示待审批的推送、分支和变更统计", "Retry policy thread showing the pending push, branch and change counts"),
  };
  return (
    <div className={styles.detailBody}>
      <div className={styles.views} role="group" aria-label={text("选择 Solir 界面", "Choose a Solir view")}>
        {solirViews.map((item, index) => (
          <button key={item} type="button" aria-pressed={item === view} onClick={() => onSelect(index)}>
            {labels[item]}
          </button>
        ))}
      </div>
      <p className={styles.sceneDescription} aria-hidden="true">{descriptions[view]}</p>
      <Screenshot key={view} locale={locale} kind="solir" view={view} text={text} alt={descriptions[view]} />
    </div>
  );
}

type DialogProps = Pick<SceneProps, "locale" | "product" | "phase" | "onClose"> & { trigger: HTMLButtonElement | null };

export function ProductDialog(props: DialogProps) {
  return props.trigger ? <OpenProductDialog {...props} trigger={props.trigger} /> : null;
}

function OpenProductDialog({ locale, product, phase, trigger, onClose }: DialogProps & { trigger: HTMLButtonElement }) {
  const [selected, setSelected] = useState(phase);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const step = (offset: number) => {
    const dialog = dialogRef.current;
    if (!dialog || product === "harness" || dialog.querySelector('[data-zoomed="true"]')) return;
    const count = product === "ai-gateway" ? gatewayViews.length : solirViews.length;
    const next = (selected + offset + count) % count;
    dialog.querySelectorAll<HTMLButtonElement>('[role="group"] button')[next]?.focus({ preventScroll: true });
    setSelected(next);
    return true;
  };
  const swipe = useSwipe(step);
  const text: Text = (zh, en) => locale === "zh" ? zh : en;
  const consolePhase = product === "harness" && isHarnessConsolePhase(phase) ? phase : null;
  const title = product === "harness"
    ? consolePhase === null
      ? text("SkyBot · 项目工作区", "SkyBot · Project workspace")
      : text("Managed Agents · IM 绑定与协作", "Managed Agents · IM and teamwork")
    : product === "ai-gateway"
      ? text("Lyra · 控制台", "Lyra · Console")
      : text("Solir · 本地工作区", "Solir · Local workspace");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-walkthrough={consolePhase !== null}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        if (step(event.key === "ArrowRight" ? 1 : -1)) event.preventDefault();
      }}
      {...swipe}
    >
      <div className={styles.dialogHeader}>
        <h2 id={titleId}>{title}</h2>
        <button type="button" className={styles.closeButton} onClick={onClose} aria-label={text("关闭详情", "Close details")} autoFocus><X aria-hidden="true" /></button>
      </div>
      {consolePhase !== null && <HarnessWalkthrough locale={locale} phase={consolePhase} />}
      {product === "harness" && consolePhase === null && <div className={styles.detailBody}><Screenshot locale={locale} kind="harness" text={text} /></div>}
      {product === "ai-gateway" && <GatewayDetails locale={locale} phase={selected} onSelect={setSelected} text={text} />}
      {product === "solir" && <SolirDetails locale={locale} phase={selected} onSelect={setSelected} text={text} />}
    </dialog>
  );
}

function FeaturedScreen({ locale, product }: { locale: Locale; product: "solir" | "ai-gateway" }) {
  const dark = useDarkTheme();
  return (
    <span className={styles.featuredScreen} data-extra={product}>
      {product === "solir" ? (
        <SolirFrame locale={locale} view="thread" dark={dark} alt="" />
      ) : (
        <GatewayFrame locale={locale} view="overview" dark={dark} alt="" preview />
      )}
    </span>
  );
}

function ProductScreen({ locale, product, phase }: { locale: Locale; product: "solir" | "ai-gateway"; phase: number }) {
  if (product === "solir") {
    if (solirViews[phase] !== "thread") return <SolirPreview phase={phase} locale={locale} />;
  } else {
    const view = gatewayViews[phase];
    if (view !== "overview") return <GatewayPreview locale={locale} view={view} />;
  }
  return <FeaturedScreen locale={locale} product={product} />;
}

export function ProductWindow({ locale, product, phase, slot }: Pick<SceneProps, "locale" | "product" | "phase"> & { slot: number }) {
  const consolePhase = isHarnessConsolePhase(phase) ? phase : null;
  return (
    <span className={styles.window} data-slot={slot} data-product={product} aria-hidden="true" style={{ "--slot": slot } as CSSProperties}>
      <span className={styles.display}>
        {product !== "harness" ? (
          <ProductScreen product={product} phase={phase} locale={locale} />
        ) : (
          <>
            {(consolePhase === null || slot !== 0) && <>
              <WorkspacePreview phase={phase} locale={locale} />
              <CompactWorkspace phase={phase} text={(zh, en) => locale === "zh" ? zh : en} />
            </>}
            {consolePhase !== null && <HarnessConsoleView locale={locale} phase={consolePhase} />}
          </>
        )}
      </span>
    </span>
  );
}

export function HomeProductScene({ locale, product, phase, paused, onDetails, details, onClose, children }: SceneProps) {
  const text: Text = (zh, en) => locale === "zh" ? zh : en;
  const label = product === "harness"
    ? isHarnessConsolePhase(phase)
      ? text("查看绑定与协作演示", "View the IM walkthrough")
      : text("放大查看 SkyBot 工作区", "Enlarge SkyBot workspace")
    : product === "ai-gateway"
      ? text("放大查看 Lyra 控制台", "Enlarge Lyra console")
      : text("放大查看 Solir 工作区", "Enlarge Solir workspace");
  return (
    <div className={styles.root} data-phase={phase} data-paused={paused} data-screen={product}>
      <button
        type="button"
        className={styles.screen}
        onClick={event => onDetails(event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={label}
      >
        {children}
      </button>
      <ProductDialog locale={locale} product={product} phase={details?.phase ?? phase} trigger={details?.trigger ?? null} onClose={onClose} />
    </div>
  );
}
