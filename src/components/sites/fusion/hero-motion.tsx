"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { gatewayDagPhase } from "./gateway-preview";
import { harnessImPhase, harnessWorkspacePhase } from "./home-harness-demo";
import { currentChapter, ProductChapters } from "./home-product-chapters";
import { HomeProductScene, ProductWindow } from "./home-product-scenes";
import { useSiteMotion } from "./site-motion";
import { solirViews } from "./solir-preview";
import styles from "./hero-motion.module.css";

const chapterEnds = [4400, 9000, 14000, 18800];
const slides = [
  {
    slug: "harness",
    name: "Harness",
    title: "SkyMythos Harness",
    phaseEnds: [730, 2090, 4200, 6200, 9150, 11400, 16500, 20100],
  },
  { slug: "ai-gateway", name: "AI-Gateway", title: "AI-Gateway · Lyra", phaseEnds: chapterEnds },
  { slug: "solir", name: "Solir", title: "Solir", phaseEnds: chapterEnds },
] as const;

function slideAt(index: number) {
  return slides[((index % slides.length) + slides.length) % slides.length];
}

function previewPhase(product: typeof slides[number]["slug"]) {
  if (product === "harness") return harnessWorkspacePhase;
  return product === "ai-gateway" ? gatewayDagPhase : solirViews.indexOf("tasks");
}

export function HomeHero({ locale }: { locale: Locale }) {
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  const { enabled, running, reducedMotion } = useSiteMotion();
  const [{ position, outgoing }, setCursor] = useState<{
    position: number;
    outgoing?: { position: number; phase: number };
  }>({ position: 0 });
  const [phase, setPhase] = useState(0);
  const remaining = useRef<{ position: number; phase: number; ms: number } | null>(null);
  const [inView, setInView] = useState(false);
  const [details, setDetails] = useState<{ trigger: HTMLButtonElement; phase: number } | null>(null);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slideAt(position);
  const { phaseEnds } = slide;
  const harness = slide.slug === "harness";
  const visiblePhase = harness && reducedMotion && phase < harnessImPhase ? harnessWorkspacePhase : phase;
  const playing = running && inView && !details;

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
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const saved = remaining.current;
    const delay = saved?.position === position && saved.phase === phase
      ? saved.ms
      : phaseEnds[phase] - (phaseEnds[phase - 1] ?? 0);
    const deadline = performance.now() + delay;
    const timer = window.setTimeout(() => {
      if (phase + 1 < phaseEnds.length) {
        setPhase(phase + 1);
      } else {
        move(1, phase);
      }
    }, delay);
    return () => {
      window.clearTimeout(timer);
      remaining.current = { position, phase, ms: Math.max(0, deadline - performance.now()) };
    };
  }, [move, phase, phaseEnds, playing, position]);

  function select(step: -1 | 1) {
    if (outgoing?.position === position - step) {
      section.current?.querySelectorAll("[data-slot]").forEach(node => {
        node.getAnimations().forEach(animation => animation.finish());
      });
    }
    const nextPhase = reducedMotion && slideAt(position + step).slug === "harness" ? harnessImPhase : 0;
    move(step, visiblePhase, nextPhase);
  }

  function showDetails(trigger: HTMLButtonElement) {
    setDetails({ trigger, phase: visiblePhase });
  }

  function productSwitch(step: -1 | 1) {
    const { name } = slideAt(position + step);
    const Icon = step < 0 ? ChevronLeft : ChevronRight;
    return (
      <button
        type="button"
        className={styles.neighbor}
        data-neighbor={step < 0 ? "previous" : "next"}
        aria-label={text(`切换到 ${name}`, `Switch to ${name}`)}
        onClick={() => select(step)}
      >
        <span className={styles.label} data-preview-label>
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
          {name}
        </span>
      </button>
    );
  }

  return (
    <section
      id="product-demo"
      ref={section}
      className={styles.hero}
      data-current-product={slide.slug}
      aria-label={text("SkyMythos 产品演示", "SkyMythos product demos")}
      aria-roledescription={text("轮播", "carousel")}
      aria-keyshortcuts="ArrowLeft ArrowRight"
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
          <div aria-live={reducedMotion ? "polite" : "off"} aria-atomic="true">
            <div key={slide.slug} className={styles.words}>
              <h1 id="home-title">{slide.title}</h1>
              <p>{currentChapter(slide.slug, visiblePhase).description[locale]}</p>
            </div>
          </div>
          <Link className={styles.explore} href={localizeHref("/" + slide.slug, locale)}>
            {text("了解 ", "Explore ")}{slide.name} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <ProductChapters product={slide.slug} locale={locale} phase={visiblePhase} />
        </div>
        <div className={styles.gallery}>
          {productSwitch(-1)}
          <HomeProductScene
            locale={locale}
            product={slide.slug}
            phase={visiblePhase}
            paused={!playing}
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
          {productSwitch(1)}
        </div>
      </div>
    </section>
  );
}
