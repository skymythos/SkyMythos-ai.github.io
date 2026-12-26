"use client";

import Link from "next/link";
import { ArrowRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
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
      description: text("让 Codex 和 Claude Code 在本地并行开发。你来审查改动、批准推送。", "Run Codex and Claude Code on local branches. Review changes and approve pushes."),
      action: text("查看工作区", "View workspace"),
    },
  ] as const;
}

export function HomeHero({ locale }: { locale: Locale }) {
  const slides = slidesFor(locale);
  const count = slides.length;
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  const { running, reducedMotion } = useSiteMotion();
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState(0);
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
  const playing = running && inView && !detailsOpen && (!hold || phase < milestones.length);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const delay = (milestones[phase] ?? interval) - (milestones[phase - 1] ?? 0);
    const timer = window.setTimeout(() => {
      if (phase < milestones.length) {
        setPhase(phase + 1);
      } else {
        setActive(index => (index + 1) % count);
        setPhase(0);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [active, count, milestones, playing, phase]);

  function select(index: number) {
    setActive((index + count) % count);
    setPhase(0);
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
      onFocusCapture={event => setFocused(event.target.matches(":focus-visible"))}
      onBlurCapture={() => setFocused(false)}
      onKeyDown={event => {
        if (detailsOpen || event.altKey || event.metaKey || event.ctrlKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        setFocused(true);
        select(active + (event.key === "ArrowRight" ? 1 : -1));
      }}
      onTouchStart={event => {
        const first = event.touches[0];
        touch.current = event.touches.length === 1 && !detailsOpen ? { x: first.clientX, y: first.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) select(active + (dx > 0 ? -1 : 1));
      }}
    >
      <div className={styles.stage}>
        <div className={styles.copy}>
          <div aria-live={playing && !hold ? "off" : "polite"} aria-atomic="true">
            <div key={slide.slug} className={styles.words}>
              <h1 id="home-title">{slide.title}</h1>
              <p>{slide.description}</p>
            </div>
          </div>
          <div className={styles.actions} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            <Link href={localizeHref("/" + slide.slug, locale)}>
              {text("了解 ", "Explore ")}{slide.name} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <button type="button" onClick={showDetails} aria-haspopup="dialog">
              <Maximize2 size={16} strokeWidth={1.7} aria-hidden="true" /> {slide.action}
            </button>
          </div>
        </div>
        <HomeProductScene
          locale={locale}
          product={slide.slug}
          phase={reducedMotion ? staticPhase : phase}
          paused={!playing}
          onHover={setHovered}
          onDetails={showDetails}
          detailsOpen={detailsOpen}
          onClose={() => setDetailsOpen(false)}
        />
      </div>
    </section>
  );
}
