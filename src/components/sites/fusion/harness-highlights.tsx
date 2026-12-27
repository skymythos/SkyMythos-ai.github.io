"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessagesSquare,
  Pause,
  Play,
  ShieldCheck,
  UsersRound,
  Workflow,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { ChannelNetwork, Integrations, type ChannelSelection } from "./harness-channels";
import { channelsFor, slidesFor } from "./harness-copy";
import { HarnessLightbox } from "./harness-lightbox";
import { channelIcon, harnessDemoImage } from "./harness-media";
import { StoryArt, Teamwork } from "./harness-teamwork";
import { SiteMotionProvider, useSiteMotion } from "./site-motion";
import site from "./site.module.css";
import styles from "./harness-highlights.module.css";

const slideMs = 10_000;
const icons = [UsersRound, MessagesSquare, Bot, Workflow, ShieldCheck];

function Campaign({
  locale,
  selectChannel,
  selectCase,
}: {
  locale: Locale;
  selectChannel: (channel: ChannelSelection) => void;
  selectCase: (step: number) => void;
}) {
  const zh = locale === "zh";
  const slides = slidesFor(locale);
  const { running, reducedMotion } = useSiteMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const remaining = useRef(slideMs);
  const region = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const playing = running && visible && !hovered && !paused && !open;
  const count = slides.length;

  useEffect(() => {
    const node = region.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.24), {
      threshold: 0.24,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) remaining.current = slideMs;
    if (!playing) return;
    const deadline = performance.now() + remaining.current;
    let timer: number | undefined = window.setTimeout(() => {
      timer = undefined;
      remaining.current = slideMs;
      setIndex((current) => (current + 1) % count);
    }, remaining.current);
    return () => {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      remaining.current = Math.max(0, deadline - performance.now());
    };
  }, [playing, paused, reducedMotion, count, index]);

  function choose(position: number) {
    setPaused(true);
    setIndex((position + count) % count);
  }

  function keyboard(event: KeyboardEvent<HTMLElement>) {
    if (
      open ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      !["ArrowLeft", "ArrowRight"].includes(event.key)
    )
      return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : count - 1)) % count;
    choose(next);
    region.current
      ?.querySelectorAll<HTMLButtonElement>("[data-highlight]")
      [next]?.focus({ preventScroll: true });
  }

  function swipe(event: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    if (Math.abs(dx) > Math.max(44, Math.abs(end.clientY - start.y) * 1.5)) choose(index + (dx < 0 ? 1 : -1));
  }

  function showChannel(channel: ChannelSelection) {
    setPaused(true);
    selectChannel(channel);
    const section = document.getElementById("integrations");
    section?.scrollIntoView({ block: "start" });
    section?.querySelector<HTMLButtonElement>(`[data-channel="${channel}"]`)?.focus({ preventScroll: true });
  }

  return (
    <section
      ref={region}
      className={styles.campaign}
      data-playing={playing}
      data-highlight-type={slide.kind}
      aria-label={zh ? "Harness 产品亮点" : "Harness highlights"}
      aria-roledescription={zh ? "轮播" : "carousel"}
      onKeyDown={keyboard}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible") && !event.target.closest("[data-toggle]")) setPaused(true);
      }}
      onPointerOver={(event) => {
        if (event.pointerType === "mouse" && event.target instanceof Element)
          setHovered(!!event.target.closest("[data-art] button, [data-art] a"));
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className={styles.campaignInner}>
        <div
          className={styles.campaignTop}
          data-art=""
          onTouchStart={(event) => {
            const first = event.touches[0];
            touch.current = event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
          }}
          onTouchEnd={swipe}
          onTouchCancel={() => {
            touch.current = null;
          }}
        >
          <div className={styles.campaignText}>
            <div className={styles.productName}>
              <Image src="/sites/fusion/brand/logo-mark.svg" alt="" unoptimized width={20} height={24} />{" "}
              SkyMythos Harness
            </div>
            <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
              <div className={styles.pitch} key={index}>
                <h1>
                  {slide.title}
                  {!zh && " "}
                  <span>{slide.focus}</span>
                </h1>
                <p>{slide.body}</p>
              </div>
            </div>
            <div className={`${site.productActions} ${styles.actions}`}>
              <Link className={site.primaryLink} href={localizeHref("/poc", locale)}>
                {zh ? "预约产品演示" : "Book a demo"}
                <ArrowRight size={17} />
              </Link>
              <a
                className={site.secondaryLink}
                href={slide.to}
                onClick={() => {
                  setPaused(true);
                  if (slide.to === "#collaboration") selectCase(0);
                  if (slide.to === "#integrations") selectChannel("all");
                }}
              >
                {slide.action}
                <ArrowDown size={16} />
              </a>
            </div>
            {slide.kind === "teamwork" && (
              <div className={styles.heroChannels}>
                {channelsFor(locale).map((channel) => (
                  <button key={channel.id} type="button" onClick={() => showChannel(channel.id)}>
                    <Image unoptimized width={20} height={20} src={channelIcon(channel.id)} alt="" />
                    {channel.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div key={index} className={styles.campaignVisual}>
            {slide.kind === "teamwork" ? (
              <StoryArt
                locale={locale}
                visit={() => {
                  setPaused(true);
                  selectCase(2);
                  const section = document.getElementById("collaboration");
                  section?.scrollIntoView({ block: "start" });
                  section
                    ?.querySelector<HTMLButtonElement>('[data-case-step="2"]')
                    ?.focus({ preventScroll: true });
                }}
              />
            ) : slide.kind === "channels" ? (
              <ChannelNetwork locale={locale} select={showChannel} />
            ) : (
              <button
                className={styles.heroConsole}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setOpen(true);
                  setPaused(true);
                }}
              >
                <Image
                  unoptimized
                  width={1380}
                  height={896}
                  src={harnessDemoImage(locale, slide.name)}
                  alt={slide.screen}
                />
                <span>
                  <Expand size={15} />
                  {slide.screen}
                </span>
              </button>
            )}
          </div>
        </div>
        <div className={styles.campaignBottom}>
          <div
            className={styles.campaignTabs}
            role="group"
            aria-label={zh ? "选择产品亮点" : "Choose a highlight"}
          >
            {slides.map((item, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={item.tag}
                  type="button"
                  className={styles.campaignTab}
                  data-highlight={i}
                  aria-pressed={index === i}
                  onClick={() => choose(i)}
                >
                  <Icon size={18} />
                  {item.tag}
                  {index === i && (
                    <span
                      key={index}
                      aria-hidden="true"
                      className={styles.progress}
                      data-static={paused || reducedMotion}
                      style={{ animationDuration: `${slideMs}ms` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className={styles.playback}>
            <button
              type="button"
              aria-label={zh ? "上一张" : "Previous slide"}
              onClick={() => choose(index - 1)}
            >
              <ChevronLeft size={19} />
            </button>
            {!reducedMotion && (
              <button
                type="button"
                data-toggle=""
                aria-label={
                  paused ? (zh ? "开始轮播" : "Start slideshow") : zh ? "暂停轮播" : "Pause slideshow"
                }
                onClick={() => {
                  setPaused(!paused);
                  setHovered(false);
                }}
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            )}
            <button type="button" aria-label={zh ? "下一张" : "Next slide"} onClick={() => choose(index + 1)}>
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
      {open && slide.kind === "screenshot" && (
        <HarnessLightbox
          locale={locale}
          src={harnessDemoImage(locale, slide.name)}
          title={slide.screen}
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}

export function HarnessHighlights({ locale }: { locale: Locale }) {
  const [channel, selectChannel] = useState<ChannelSelection>("all");
  const [step, selectStep] = useState(0);
  return (
    <div className={styles.highlights}>
      <SiteMotionProvider>
        <Campaign locale={locale} selectChannel={selectChannel} selectCase={selectStep} />
      </SiteMotionProvider>
      <Teamwork locale={locale} selected={step} go={selectStep} />
      <Integrations locale={locale} selected={channel} choose={selectChannel} />
    </div>
  );
}
