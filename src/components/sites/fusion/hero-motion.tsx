"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { harnessScreenRoot, lyraScreenRoot, solirScreenRoot } from "@/lib/screenshot-roots";
import { gatewayDagPhase } from "./gateway-preview";
import { HomeProductScene } from "./home-product-scenes";
import { useSiteMotion } from "./site-motion";
import styles from "./hero-motion.module.css";

const interval = 9000;
const slideMilestones = {
  harness: [620, 1820, 3150],
  "ai-gateway": [2300, 5600],
  solir: [2300, 5400],
};

function slidesFor(locale: Locale) {
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  return [
    {
      slug: "harness",
      name: "Harness",
      title: "SkyMythos Harness",
      description: text("让 SkyBot 对照项目规范整理交付清单，逐项标出原文出处。", "SkyBot turns project standards into a delivery checklist with sources your team can review."),
      action: text("查看工作区", "View workspace"),
    },
    {
      slug: "ai-gateway",
      name: "AI-Gateway",
      title: "AI-Gateway",
      description: text("从 Lyra 调用日志打开依赖图，查看模型如何协作，再用时间线比较耗时。", "Trace a Lyra request from Call Logs to the DAG, then compare timings on the timeline."),
      action: text("查看控制台", "View console"),
    },
    {
      slug: "solir",
      name: "Solir",
      title: "Solir",
      description: text("在主会话里跟进 Codex 和 Claude Code 的进度，打开任务总览查看待审批操作。", "Follow Codex and Claude Code in chat and check pending approvals in Tasks Overview."),
      action: text("查看工作区", "View workspace"),
    },
  ] as const;
}

type Slide = ReturnType<typeof slidesFor>[number];

function Neighbor({ locale, slide, direction, onSelect, onHover }: {
  locale: Locale;
  slide: Slide;
  direction: "previous" | "next";
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}) {
  const src = {
    harness: `${harnessScreenRoot}/home/harness/${locale}-delivery`,
    "ai-gateway": `${lyraScreenRoot}/home/lyra/${locale}-standard`,
    solir: `${solirScreenRoot}/home/solir/${locale}/tasks-window`,
  }[slide.slug];
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      className={styles.neighbor}
      data-neighbor={direction}
      aria-label={(locale === "zh" ? "切换到 " : "Switch to ") + slide.name}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onSelect}
    >
      <span
        aria-hidden="true"
        data-preview={slide.slug}
        className={styles.preview}
        style={{
          "--light": `url("${src}.${slide.slug === "solir" ? "png" : "webp"}")`,
          "--dark": `url("${src}-dark.webp")`,
        } as CSSProperties}
      />
      <span className={styles.label} data-preview-label>
        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
        {slide.name}
      </span>
    </button>
  );
}

export function HomeHero({ locale }: { locale: Locale }) {
  const slides = slidesFor(locale);
  const count = slides.length;
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  const { running, reducedMotion } = useSiteMotion();
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState(0);
  const [playback, setPlayback] = useState<"auto" | "paused" | "selected">("auto");
  const remaining = useRef<number | null>(null);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];
  const milestones = slideMilestones[slide.slug];
  const staticPhase = slide.slug === "ai-gateway" ? gatewayDagPhase : milestones.length;
  const hold = hovered || focused;
  const auto = playback === "auto";
  const playing = auto && running && inView && !detailsOpen && (!hold || phase < milestones.length);
  const previous = (active + count - 1) % count;
  const next = (active + 1) % count;

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const delay = remaining.current ?? (milestones[phase] ?? interval) - (milestones[phase - 1] ?? 0);
    const deadline = performance.now() + delay;
    let timer: number | undefined = window.setTimeout(() => {
      timer = undefined;
      remaining.current = null;
      if (phase < milestones.length) {
        setPhase(phase + 1);
      } else {
        setActive(index => (index + 1) % count);
        setPhase(0);
      }
    }, delay);
    return () => {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      remaining.current = Math.max(0, deadline - performance.now());
    };
  }, [active, count, milestones, playing, phase]);

  function select(index: number) {
    setPlayback("selected");
    setActive(index);
    setPhase(0);
  }

  function togglePlayback() {
    if (playback === "selected") remaining.current = null;
    setPlayback(auto ? "paused" : "auto");
  }

  function showDetails() {
    setDetailsOpen(true);
  }

  return (
    <section
      id="product-demo"
      ref={section}
      className={styles.hero}
      aria-label={text("SkyMythos 产品演示", "SkyMythos product demos")}
      aria-roledescription={text("轮播", "carousel")}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      onFocusCapture={event => setFocused(event.target.matches(":focus-visible:not([data-playback])"))}
      onBlurCapture={() => setFocused(false)}
      onKeyDown={event => {
        if (detailsOpen || event.altKey || event.metaKey || event.ctrlKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        select(event.key === "ArrowRight" ? next : previous);
      }}
      onTouchStart={event => {
        const first = event.touches[0];
        touch.current = event.touches.length === 1 && !detailsOpen ? { x: first.clientX, y: first.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!touch.current || detailsOpen) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) select(dx > 0 ? previous : next);
      }}
      onTouchCancel={() => { touch.current = null; }}
    >
      <div className={styles.stage}>
        <div className={styles.copy}>
          <div aria-live={playing && !hold ? "off" : "polite"} aria-atomic="true">
            <div key={slide.slug} className={styles.words}>
              <h1 id="home-title">{slide.title}</h1>
              <p>{slide.description}</p>
            </div>
          </div>
          <div className={styles.actions}>
            <Link href={localizeHref("/" + slide.slug, locale)} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
              {text("了解 ", "Explore ")}{slide.name} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            {reducedMotion ? (
              <button type="button" onClick={showDetails} aria-haspopup="dialog">
                <Maximize2 size={16} strokeWidth={1.7} aria-hidden="true" /> {slide.action}
              </button>
            ) : (
              <button type="button" data-playback={playback} onClick={togglePlayback}>
                {auto ? <Pause size={14} fill="currentColor" aria-hidden="true" /> : <Play size={14} fill="currentColor" aria-hidden="true" />}
                {auto ? text("暂停演示", "Pause demo") : playback === "paused" ? text("继续演示", "Resume demo") : text("播放演示", "Play demo")}
              </button>
            )}
          </div>
        </div>
        <div className={styles.gallery}>
          <Neighbor locale={locale} slide={slides[previous]} direction="previous" onSelect={() => select(previous)} onHover={setHovered} />
          <HomeProductScene
            locale={locale}
            product={slide.slug}
            phase={reducedMotion || playback === "selected" ? staticPhase : phase}
            paused={!playing}
            onHover={setHovered}
            onDetails={showDetails}
            detailsOpen={detailsOpen}
            onClose={() => setDetailsOpen(false)}
          />
          <Neighbor locale={locale} slide={slides[next]} direction="next" onSelect={() => select(next)} onHover={setHovered} />
        </div>
      </div>
    </section>
  );
}
