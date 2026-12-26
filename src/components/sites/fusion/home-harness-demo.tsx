import Image from "next/image";
import { ArrowRight, ChevronLeft, FolderOpen, Link2, MessagesSquare, MousePointer2, RotateCcw, UsersRound, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { harnessDemoImage } from "./harness-media";
import styles from "./home-harness-demo.module.css";

export const harnessWorkspacePhase = 2;
export const harnessImPhase = 3;
type ConsolePhase = 3 | 4 | 5 | 6 | 7;

const walkthroughImages = [
  { full: "select-im", compact: "select-small" },
  { full: "bind-im", compact: "bind-small" },
  { full: "bound-im", compact: "bound-small" },
  { full: "group-overview", compact: "group-overview-small" },
  { full: "group-agents", compact: "group-agents-small" },
  { full: "chatlog", compact: "chatlog-small" },
  { full: "group-delegations", compact: "group-delegations-small" },
] as const;

const dimensions = {
  "select-im": [2346, 1523],
  "select-small": [768, { zh: 910, en: 991 }],
  "bind-im": [1306, 870],
  "bind-small": [663, { zh: 911, en: 938 }],
  "bound-im": [2346, 1523],
  "bound-small": [768, { zh: 882, en: 910 }],
  "group-overview": [2208, 1434],
  "group-overview-small": [936, { zh: 1748, en: 1880 }],
  "group-agents": [2208, 1434],
  "group-agents-small": [936, { zh: 936, en: 1000 }],
  chatlog: [1503, 974],
  "chatlog-small": [785, { zh: 1039, en: 1221 }],
  "chatlog-wide": [2013, 983],
  "group-delegations": [2208, 1434],
  "group-delegations-small": [936, 726],
} as const;

type DemoImage = keyof typeof dimensions;

const walkthroughCopy = {
  zh: [
    ["选择飞书", "在已发布的托管智能体中，打开「概览 → 接入通道」，找到飞书。", "配置飞书"],
    ["校验并绑定通道", "填写机器人名称和飞书自建应用凭据，选择要使用的发布版本。", "查看绑定结果"],
    ["检查绑定状态", "飞书已绑定。其他企业 IM 可按需使用各自的机器人凭据接入。", "打开群概览"],
    ["设置群消息处理者", "企业版中，管理员为已接入的飞书群设置负责响应的智能体。", "查看驻群智能体"],
    ["分配委派权限", "值守助手可发起委派，支付排障助手可接收委派。", "查看群消息"],
    ["在原群里交办任务", "成员在飞书群里 @ 告警分诊助手。控制台同步展示消息，回复仍在飞书群中进行。", "核对委派结果"],
    ["核对委派结果", "排障助手核对了剩余两笔支付，未发现重复扣款。可在委派记录中查看这次协作。", "重新演示"],
  ],
  en: [
    ["Choose Feishu", "In a published managed agent, find Feishu under Overview → Channels.", "Configure Feishu"],
    ["Verify and bind", "Enter the bot name and Feishu app credentials. Choose which published version to use.", "Check the binding"],
    ["Check the status", "Feishu is bound. Each additional chat platform uses its own bot credentials.", "Open group overview"],
    ["Choose a handler", "In Enterprise, a group admin chooses the agent that handles incoming messages.", "See group agents"],
    ["Allow delegation", "The triage agent can assign work. The payments agent can accept it.", "Read the conversation"],
    ["Assign work in Feishu", "Mention the bot in the group. The console shows a read-only copy. Continue the conversation in Feishu.", "See the outcome"],
    ["Review the result", "The investigator checked the two remaining payments and found no duplicate charges. The record shows the handoff.", "Replay"],
  ],
} as const;

const chapters = [
  { id: "workspace", phase: harnessWorkspacePhase, Icon: FolderOpen, zh: "项目工作区", en: "Workspace" },
  { id: "im", phase: harnessImPhase, Icon: Link2, zh: "IM 绑定", en: "IM setup" },
  { id: "agents", phase: 6, Icon: UsersRound, zh: "驻群智能体", en: "Group agents" },
  { id: "chat", phase: 7, Icon: MessagesSquare, zh: "群内协作", en: "Group chat" },
] as const;

export function isHarnessConsolePhase(phase: number): phase is ConsolePhase {
  return phase >= harnessImPhase && phase <= chapters[3].phase;
}

export function harnessSceneDescription(locale: Locale, phase: ConsolePhase) {
  if (phase === 6) {
    return locale === "zh" ? "企业版支持多个智能体驻群。值守助手接收告警，排障助手核查订单。" : "In Enterprise, one agent can triage alerts and delegate checks to a second agent in the group.";
  }
  if (phase === 7) {
    return locale === "zh" ? "企业版群组协作中，值守助手将两笔超时支付委派给排障助手核查。" : "In Enterprise, the triage agent asks a second agent to investigate two payments in the Feishu group.";
  }
  return locale === "zh" ? "为 Managed Agent 绑定飞书、钉钉、Lark、企业微信或 Slack。" : "Bind your on-call agent to Feishu, DingTalk, Lark, WeCom or Slack in Managed Agents.";
}

export function HarnessChapters({ locale, phase, onSelect }: { locale: Locale; phase: number; onSelect: (phase: number) => void }) {
  const active = phase < harnessImPhase ? 0 : phase < 6 ? 1 : phase - 4;
  return (
    <div className={styles.chapters} role="group" aria-label={locale === "zh" ? "Harness 演示场景" : "Harness demo scenes"}>
      {chapters.map(({ id, phase, Icon, ...labels }, index) => (
        <button
          key={id}
          type="button"
          aria-pressed={active === index}
          onClick={() => onSelect(phase)}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            const step = event.key === "ArrowRight" ? 1 : -1;
            const next = (index + step + chapters.length) % chapters.length;
            event.preventDefault();
            event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            onSelect(chapters[next].phase);
          }}
        >
          <Icon size={16} aria-hidden="true" />{labels[locale]}
        </button>
      ))}
    </div>
  );
}

function walkthroughIndex(phase: ConsolePhase) {
  return phase < 6 ? phase - harnessImPhase : phase - 2;
}

function imageProps(locale: Locale, image: DemoImage) {
  const [width, height] = dimensions[image];
  return { src: harnessDemoImage(locale, image), width, height: typeof height === "number" ? height : height[locale] };
}

function ConsoleImage({ locale, image, className }: { locale: Locale; image: DemoImage; className?: string }) {
  return <Image {...imageProps(locale, image)} className={className} loading="eager" unoptimized alt="" />;
}

export function HarnessConsoleView({ locale, phase }: { locale: Locale; phase: ConsolePhase }) {
  const shot = walkthroughImages[walkthroughIndex(phase)];
  const channels = walkthroughImages[phase === 5 ? 2 : 0];
  return (
    <span className={styles.console} data-shot={shot.full}>
      {phase < 6 ? (
        <span className={styles.consoleList}>
          <ConsoleImage locale={locale} image={channels.full} className={styles.fullList} />
          <ConsoleImage locale={locale} image={channels.compact} className={styles.smallList} />
          {phase !== 4 && <span className={styles.focusRow}>{phase === 3 && <MousePointer2 size={23} strokeWidth={1.65} aria-hidden="true" />}</span>}
        </span>
      ) : phase === 6 ? (
        <>
          <ConsoleImage locale={locale} image={shot.full} className={styles.resident} />
          <ConsoleImage locale={locale} image={shot.compact} className={styles.residentMobile} />
        </>
      ) : (
        <>
          <ConsoleImage locale={locale} image="chatlog-wide" className={styles.chatWide} />
          <ConsoleImage locale={locale} image={shot.full} className={styles.chatMid} />
          <ConsoleImage locale={locale} image={shot.compact} className={styles.chatSmall} />
        </>
      )}
      {phase === 4 && (
        <span className={styles.authLayer}>
          <ConsoleImage locale={locale} image={shot.full} className={styles.binding} />
          <ConsoleImage locale={locale} image={shot.compact} className={styles.bindingSmall} />
        </span>
      )}
    </span>
  );
}

const mobileQuery = "(max-width: 700px)";

export function HarnessWalkthrough({ locale, phase }: { locale: Locale; phase: ConsolePhase }) {
  const [index, setIndex] = useState(() => walkthroughIndex(phase));
  const [zoomed, setZoomed] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [title, caption, action] = walkthroughCopy[locale][index];
  const { full, compact } = walkthroughImages[index];
  const mobile = !zoomed || index === 1 || index >= 4 ? imageProps(locale, compact) : null;
  const last = index === walkthroughImages.length - 1;
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;

  const move = useCallback((step: -1 | 1) => {
    setIndex(current => (current + step + walkthroughImages.length) % walkthroughImages.length);
    setZoomed(false);
    view.current?.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const dialog = view.current?.closest("dialog");
    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (zoomed && event.target === view.current)) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
    dialog?.addEventListener("keydown", onKeyDown);
    return () => dialog?.removeEventListener("keydown", onKeyDown);
  }, [move, zoomed]);

  function toggleZoom() {
    setZoomed(current => !current);
    view.current?.scrollTo(0, 0);
  }

  function activateImage(event: MouseEvent<HTMLButtonElement>) {
    const image = event.currentTarget.querySelector("img");
    if (!zoomed && event.detail > 0 && image && (index === 0 || index === 1)) {
      const box = image.getBoundingClientRect();
      const x = (event.clientX - box.x) / box.width;
      const y = (event.clientY - box.y) / box.height;
      const feishuRow = index === 0 && y > .28 && y < .5 && (window.matchMedia(mobileQuery).matches || (x > .53 && x < .68));
      const bindButton = index === 1 && x < .5 && y > .83;
      if (feishuRow || bindButton) {
        move(1);
        return;
      }
    }
    toggleZoom();
  }

  function endSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = touch.current;
    const end = event.changedTouches[0];
    touch.current = null;
    if (zoomed || !start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.4)) move(dx < 0 ? 1 : -1);
  }

  return (
    <div className={styles.walkthrough} data-step={index}>
      <div className={styles.description} aria-live="polite">
        <div>
          <strong>{title}</strong>
          <small>{text("示例数据", "Sample data")}{index >= 3 && text(" · 企业版", " · Enterprise")}</small>
        </div>
        <p>{caption}</p>
      </div>
      <div
        className={styles.view}
        ref={view}
        data-zoomed={zoomed}
        role="region"
        tabIndex={zoomed ? 0 : undefined}
        aria-label={text("可放大的界面截图", "Zoomable screenshot")}
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={endSwipe}
        onTouchCancel={() => { touch.current = null; }}
      >
        <button type="button" className={styles.zoom} onClick={toggleZoom} aria-label={text("切换缩放", "Toggle zoom")} aria-pressed={zoomed}>
          {zoomed ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
        </button>
        <button type="button" className={styles.imageButton} onClick={activateImage} aria-label={zoomed ? text("适应窗口", "Fit to window") : text("放大截图", "Enlarge screenshot")}>
          <picture>
            {mobile && <source media={mobileQuery} srcSet={mobile.src} width={mobile.width} height={mobile.height} />}
            <Image {...imageProps(locale, full)} alt={title} unoptimized />
          </picture>
        </button>
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.previous} aria-label={text("上一步", "Previous step")} onClick={() => move(-1)}><ChevronLeft size={19} aria-hidden="true" /></button>
        <span aria-live="polite">{index + 1} / {walkthroughImages.length}</span>
        <button type="button" className={styles.next} onClick={() => move(1)}>{action}{last ? <RotateCcw size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}</button>
      </div>
    </div>
  );
}
