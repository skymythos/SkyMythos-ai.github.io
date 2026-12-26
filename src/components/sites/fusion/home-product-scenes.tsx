"use client";

import { harnessScreenRoot } from "@/lib/screenshot-roots";
import Image from "next/image";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { FlagshipSlug } from "./products-data";
import { productScreen } from "./product-screens";
import { GatewayFrame, GatewayPreview, gatewayDagPhase, gatewayDemoViews, gatewayViews, type GatewayView } from "./gateway-preview";
import { SolirFrame, SolirPreview, solirViews, type SolirView } from "./solir-preview";
import styles from "./home-product-scenes.module.css";

type SceneProps = {
  children: ReactNode;
  locale: Locale;
  product: FlagshipSlug;
  phase: number;
  paused: boolean;
  onHover: (hovered: boolean) => void;
  onDetails: () => void;
  detailsOpen: boolean;
  onClose: () => void;
};

type Text = (zh: string, en: string) => string;

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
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
  const dark = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === "dark", () => false);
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

function GatewayDetails({ locale, phase, text }: { locale: Locale; phase: number; text: Text }) {
  const [view, setView] = useState<GatewayView>(gatewayDemoViews[phase]);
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
        {gatewayViews.map(item => (
          <button key={item} type="button" aria-pressed={item === view} onClick={() => setView(item)}>
            {labels[item]}
          </button>
        ))}
      </div>
      <Screenshot key={view} locale={locale} kind="ai-gateway" view={view} text={text} alt={descriptions[view]} />
    </div>
  );
}

function SolirDetails({ locale, phase, text }: { locale: Locale; phase: number; text: Text }) {
  const [view, setView] = useState<SolirView>(solirViews[phase]);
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
        {solirViews.map(item => (
          <button key={item} type="button" aria-pressed={item === view} onClick={() => setView(item)}>
            {labels[item]}
          </button>
        ))}
      </div>
      <Screenshot key={view} locale={locale} kind="solir" view={view} text={text} alt={descriptions[view]} />
    </div>
  );
}

type DialogProps = Pick<SceneProps, "locale" | "product" | "phase" | "detailsOpen" | "onClose">;

function ProductDialog({ locale, product, phase, detailsOpen, onClose }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const text: Text = (zh, en) => locale === "zh" ? zh : en;
  const title = product === "harness"
    ? text("SkyBot · 项目工作区", "SkyBot · Project workspace")
    : product === "ai-gateway"
      ? text("Lyra · 控制台", "Lyra · Console")
      : text("Solir · 本地工作区", "Solir · Local workspace");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !detailsOpen) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      if (previousFocus.current?.isConnected) previousFocus.current.focus({ preventScroll: true });
    };
  }, [detailsOpen]);

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby={titleId} onCancel={(event) => { event.preventDefault(); onClose(); }}>
      {detailsOpen && <>
        <div className={styles.dialogHeader}>
          <h2 id={titleId}>{title}</h2>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label={text("关闭详情", "Close details")} autoFocus><X aria-hidden="true" /></button>
        </div>
        {product === "harness" && <div className={styles.detailBody}><Screenshot key={product} locale={locale} kind="harness" text={text} /></div>}
        {product === "ai-gateway" && <GatewayDetails locale={locale} phase={phase} text={text} />}
        {product === "solir" && <SolirDetails locale={locale} phase={phase} text={text} />}
      </>}
    </dialog>
  );
}

export function ProductPreview({ product, locale, children }: {
  product: "ai-gateway" | "solir";
  locale: Locale;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const solir = product === "solir";
  const label = solir
    ? (locale === "zh" ? "放大查看 Solir 工作区" : "Enlarge Solir workspace")
    : (locale === "zh" ? "放大查看 Lyra 控制台" : "Enlarge Lyra console");
  return (
    <>
      <div className={styles.productPreview}>
        {children}
        <button
          type="button"
          aria-label={label}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        />
      </div>
      <ProductDialog locale={locale} product={product} phase={solir ? solirViews.indexOf("tasks") : gatewayDagPhase} detailsOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}

export function ProductWindow({ locale, product, phase, slot }: Pick<SceneProps, "locale" | "product" | "phase"> & { slot: number }) {
  return (
    <span className={styles.window} data-slot={slot} data-product={product} aria-hidden="true" style={{ "--slot": slot } as CSSProperties}>
      <span className={styles.display}>
        {product === "solir" ? (
          <SolirPreview phase={phase} locale={locale} />
        ) : product === "ai-gateway" ? (
          <GatewayPreview locale={locale} phase={phase} />
        ) : (
          <>
            <WorkspacePreview phase={phase} locale={locale} />
            <CompactWorkspace phase={phase} text={(zh, en) => locale === "zh" ? zh : en} />
          </>
        )}
      </span>
    </span>
  );
}

export function HomeProductScene({ locale, product, phase, paused, onHover, onDetails, detailsOpen, onClose, children }: SceneProps) {
  const text: Text = (zh, en) => locale === "zh" ? zh : en;
  return (
    <div className={styles.root} data-phase={phase} data-paused={paused} data-screen={product}>
      <button
        type="button"
        className={styles.screen}
        onClick={onDetails}
        onMouseMove={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        aria-haspopup="dialog"
        aria-label={product === "harness" ? text("放大查看 SkyBot 工作区", "Enlarge SkyBot workspace") : product === "ai-gateway" ? text("放大查看 Lyra 控制台", "Enlarge Lyra console") : text("放大查看 Solir 工作区", "Enlarge Solir workspace")}
      >
        {children}
      </button>
      <ProductDialog locale={locale} product={product} phase={phase} detailsOpen={detailsOpen} onClose={onClose} />
    </div>
  );
}
