"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { gatewayDagPhase } from "./gateway-preview";
import { harnessImPhase, harnessWorkspacePhase, isHarnessConsolePhase } from "./home-harness-demo";
import { currentChapter, ProductChapters } from "./home-product-chapters";
import { HomeProductScene, ProductWindow } from "./home-product-scenes";
import { useSiteMotion } from "./site-motion";
import { solirViews } from "./solir-preview";
import styles from "./hero-motion.module.css";

const interval = 18800;
const chapterMilestones = [4400, 9000, 14000];
const harnessInterval = 20100;
const slideMilestones = {
  harness: [730, 2090, 4200, 6200, 9150, 11400, 16500],
  "ai-gateway": chapterMilestones,
  solir: chapterMilestones,
};

function slidesFor(locale: Locale) {
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  return [
    {
      slug: "harness",
      name: "Harness",
      title: "SkyMythos Harness",
      action: text("查看工作区", "View workspace"),
    },
    {
      slug: "ai-gateway",
      name: "AI-Gateway",
      title: "AI-Gateway · Lyra",
      action: text("查看控制台", "View console"),
    },
    {
      slug: "solir",
      name: "Solir",
      title: "Solir",
      action: text("查看工作区", "View workspace"),
    },
  ] as const;
}

type Slide = ReturnType<typeof slidesFor>[number];

function previewPhase(product: Slide["slug"]) {
  if (product === "harness") return harnessWorkspacePhase;
  return product === "ai-gateway" ? gatewayDagPhase : solirViews.indexOf("tasks");
}

function Neighbor({ locale, slide, direction, onSelect, onHover }: {
  locale: Locale;
  slide: Slide;
  direction: "previous" | "next";
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}) {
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
      <span className={styles.label} data-preview-label>
        <span key={slide.slug} className={styles.caption}>
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
          {slide.name}
        </span>
      </span>
    </button>
  );
}

export function HomeHero({ locale }: { locale: Locale }) {
  const slides = slidesFor(locale);
  const count = slides.length;
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  const { enabled, running, reducedMotion } = useSiteMotion();
  const [{ position, outgoing }, setCursor] = useState<{
    position: number;
    outgoing?: { position: number; phase: number };
  }>({ position: 0 });
  const [phase, setPhase] = useState(0);
  const [playback, setPlayback] = useState<"auto" | "paused" | "selected">("auto");
  const remaining = useRef<number | null>(null);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [details, setDetails] = useState<{ trigger: HTMLButtonElement; phase: number } | null>(null);
  const [hovered, setHovered] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slideAt = (index: number) => slides[((index % count) + count) % count];
  const slide = slideAt(position);
  const milestones = slideMilestones[slide.slug];
  const harness = slide.slug === "harness";
  const visiblePhase = harness && reducedMotion && phase < harnessImPhase ? harnessWorkspacePhase : phase;
  const hold = hovered || focused;
  const auto = playback === "auto";
  const playing = auto && running && inView && !details && (!hold || (harness && phase < milestones.length));
  const move = useCallback((step: -1 | 1, fromPhase: number, nextPhase = 0) => {
    setCursor(cursor => ({
      position: cursor.position + step,
      outgoing: enabled ? { position: cursor.position, phase: fromPhase } : undefined,
    }));
    setPhase(nextPhase);
  }, [enabled]);

  useEffect(() => {
    if (!outgoing) return;
    const center = section.current?.querySelector('[data-slot="0"]');
    const slide = center?.getAnimations().find(item => item instanceof CSSTransition && item.transitionProperty === "transform");
    const resetPreview = () => {
      setCursor(cursor => cursor.outgoing === outgoing ? { position: cursor.position } : cursor);
    };
    void Promise.resolve(slide?.finished).then(resetPreview, resetPreview);
  }, [outgoing]);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    const onBodyArrow = (event: KeyboardEvent) => {
      if (event.target !== document.body || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const bounds = node.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      node.dispatchEvent(new KeyboardEvent("keydown", { key: event.key, bubbles: true }));
    };
    document.addEventListener("keydown", onBodyArrow);
    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", onBodyArrow);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const delay = remaining.current ?? (milestones[phase] ?? (harness ? harnessInterval : interval)) - (milestones[phase - 1] ?? 0);
    const deadline = performance.now() + delay;
    let timer: number | undefined = window.setTimeout(() => {
      timer = undefined;
      remaining.current = null;
      if (phase < milestones.length) {
        setPhase(phase + 1);
      } else {
        move(1, phase);
      }
    }, delay);
    return () => {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      remaining.current = Math.max(0, deadline - performance.now());
    };
  }, [harness, milestones, move, playing, phase]);

  function select(step: -1 | 1) {
    if (outgoing?.position === position - step) {
      section.current?.querySelectorAll("[data-slot]").forEach(node => {
        node.getAnimations().forEach(animation => animation.finish());
      });
    }
    setHovered(false);
    setPlayback("selected");
    const nextPhase = slideAt(position + step).slug === "harness" ? harnessImPhase : 0;
    move(step, visiblePhase, nextPhase);
  }

  function selectChapter(nextPhase: number) {
    setHovered(false);
    setPlayback("selected");
    setPhase(nextPhase);
  }

  function togglePlayback() {
    if (playback === "selected") remaining.current = null;
    setPlayback(auto ? "paused" : "auto");
  }

  function showDetails(trigger: HTMLButtonElement) {
    setDetails({ trigger, phase: visiblePhase });
  }

  return (
    <section
      id="product-demo"
      ref={section}
      className={styles.hero}
      data-current-product={slide.slug}
      tabIndex={0}
      aria-label={text("SkyMythos 产品演示", "SkyMythos product demos")}
      aria-roledescription={text("轮播", "carousel")}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      onFocusCapture={event => setFocused(event.target.matches(":focus-visible:not([data-playback])"))}
      onBlurCapture={() => setFocused(false)}
      onKeyDown={event => {
        if (details || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        select(event.key === "ArrowRight" ? 1 : -1);
      }}
      onTouchStart={event => {
        const first = event.touches[0];
        touch.current = event.touches.length === 1 && !details ? { x: first.clientX, y: first.clientY } : null;
      }}
      onTouchEnd={event => {
        const start = touch.current;
        const end = event.changedTouches[0];
        touch.current = null;
        if (!start || !end || details) return;
        const dx = end.clientX - start.x;
        const dy = end.clientY - start.y;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) select(dx > 0 ? -1 : 1);
      }}
      onTouchCancel={() => { touch.current = null; }}
    >
      <div className={styles.stage}>
        <div className={styles.copy}>
          <div aria-live={playing && !hold ? "off" : "polite"} aria-atomic="true">
            <div key={slide.slug} className={styles.words}>
              <h1 id="home-title">{slide.title}</h1>
              <p>{currentChapter(slide.slug, visiblePhase).description[locale]}</p>
            </div>
          </div>
          <div className={styles.actions}>
            <Link href={localizeHref("/" + slide.slug, locale)} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
              {text("了解 ", "Explore ")}{slide.name} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            {reducedMotion ? (
              <button type="button" onClick={event => showDetails(event.currentTarget)} aria-haspopup="dialog">
                <Maximize2 size={16} strokeWidth={1.7} aria-hidden="true" />
                {harness && isHarnessConsolePhase(visiblePhase) ? text("放大查看", "View demo") : slide.action}
              </button>
            ) : (
              <button type="button" data-playback={playback} onClick={togglePlayback}>
                {auto ? <Pause size={14} fill="currentColor" aria-hidden="true" /> : <Play size={14} fill="currentColor" aria-hidden="true" />}
                {auto ? text("暂停演示", "Pause demo") : playback === "paused" ? text("继续演示", "Resume demo") : text("播放演示", "Play demo")}
              </button>
            )}
          </div>
          <ProductChapters product={slide.slug} locale={locale} phase={visiblePhase} onSelect={selectChapter} />
        </div>
        <div className={styles.gallery} data-switched={!!outgoing}>
          <Neighbor locale={locale} slide={slideAt(position - 1)} direction="previous" onSelect={() => select(-1)} onHover={setHovered} />
          <HomeProductScene
            locale={locale}
            product={slide.slug}
            phase={visiblePhase}
            paused={!playing}
            onHover={setHovered}
            onDetails={showDetails}
            details={details}
            onClose={() => setDetails(null)}
          >
            {[-2, -1, 0, 1, 2].map(slot => {
              const index = position + slot;
              const product = slideAt(index).slug;
              const frame = slot === 0 ? visiblePhase : enabled && outgoing?.position === index ? outgoing.phase : previewPhase(product);
              return <ProductWindow key={index} slot={slot} locale={locale} product={product} phase={frame} />;
            })}
          </HomeProductScene>
          <Neighbor locale={locale} slide={slideAt(position + 1)} direction="next" onSelect={() => select(1)} onHover={setHovered} />
        </div>
      </div>
    </section>
  );
}
