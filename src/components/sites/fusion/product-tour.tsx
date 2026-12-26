"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  GitBranch,
  BookOpen,
  CodeXml,
  Plus,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { lyraScreenRoot } from "@/lib/screenshot-roots";
import { getProductStory, type StoryProduct } from "./product-stories";
import { GatewayFrame, gatewayViews } from "./gateway-preview";
import { SolirFrame, solirViews } from "./solir-preview";
import { ProductDialog, useDarkTheme } from "./home-product-scenes";
import { SiteMotionProvider, useSiteMotion } from "./site-motion";
import { SolirDownloadButton } from "./solir-download";
import { GitHubMark } from "./site-shell";
import { useSwipe } from "./use-swipe";
import styles from "./product-tour.module.css";
import site from "./site.module.css";

type ProductProps = { product: StoryProduct; locale: Locale; githubUrl?: string };
type Preview = { trigger: HTMLButtonElement; phase: number };
type SceneProps = ProductProps & { inspect: (preview: Preview) => void; dark: boolean };

function copy({ product, locale }: ProductProps) {
  const zh = locale === "zh";
  return {
    ...getProductStory(product, zh),
    lyra: product === "lyra",
    t: (cn: string, en: string) => (zh ? cn : en),
    url: (path: string) => localizeHref(path, locale),
  };
}

function Picture({
  product,
  locale,
  dark,
  index,
  alt,
}: Pick<SceneProps, "product" | "locale" | "dark"> & { index: number; alt: string }) {
  return product === "lyra" ? (
    <GatewayFrame locale={locale} view={gatewayViews[index]} dark={dark} alt={alt} preview />
  ) : (
    <SolirFrame locale={locale} view={solirViews[index]} dark={dark} alt={alt} cover />
  );
}

function MainAction({ product, locale }: ProductProps) {
  return product === "lyra" ? (
    <Link className={[styles.btn, styles.primary].join(" ")} href={localizeHref("/docs/lyra/quick-start", locale)}>
      <CodeXml size={18} />
      {locale === "zh" ? "快速接入" : "Quickstart"}
    </Link>
  ) : (
    <SolirDownloadButton locale={locale} className={[styles.btn, styles.primary].join(" ")} />
  );
}

function Campaign(props: SceneProps & { blocked: boolean }) {
  const { product, locale, dark, githubUrl, inspect, blocked } = props;
  const { lyra, t, url, slides } = copy(props);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const section = useRef<HTMLElement>(null);
  const motion = useSiteMotion();
  const current = slides[active];
  const Icon = current.icon;
  const running = visible && !blocked && !hover && motion.running;
  function select(i: number) {
    setHold(true);
    setActive((i + slides.length) % slides.length);
  }
  const touch = useSwipe((n) => select(active + n));
  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.2), {
      threshold: 0.2,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  function choose(i: number) {
    select(i);
    section.current?.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")[i]?.focus({ preventScroll: true });
  }
  return (
    <section className={styles.campaign} ref={section} aria-label={t("产品亮点", "Product highlights")}>
      <div className={styles.wideShell}>
        <div className={styles.hero} {...touch}>
          <div className={styles.words}>
            <div className={styles.productLabel}>
              <span
                aria-hidden="true"
                className={lyra ? site.gatewayMark : [site.solirMark, styles.solirIcon].join(" ")}
              />
              {lyra ? "AI-Gateway · Lyra" : "Solir"}
            </div>
            <div className={styles.wordsIn} key={active}>
              <h1 id="heading">
                {current.a}
                <br />
                <em>{current.b}</em>
              </h1>
              <p>{current.desc}</p>
            </div>
            <div className={styles.actions}>
              <MainAction {...props} />
              <a href="#tour" className={[styles.btn, styles.secondary].join(" ")}>
                {lyra ? t("查看评审案例", "See a review") : t("体验工作区", "Take a tour")}
                <ArrowDown size={16} />
              </a>
            </div>
            <div className={styles.resources}>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <GitHubMark />
                GitHub
                <ArrowUpRight size={13} />
              </a>
              <b />
              {lyra ? (
                <Link href={url("/ai-gateway/whitepaper")}>
                  <BookOpen size={16} />
                  {t("技术白皮书", "Whitepaper")}
                </Link>
              ) : (
                <Link href={url("/docs/solir/quick-start")}>
                  <BookOpen size={16} />
                  {t("macOS 安装指南", "macOS guide")}
                </Link>
              )}
            </div>
          </div>
          <button
            className={styles.featureArt}
            data-product-preview={active}
            aria-haspopup="dialog"
            aria-label={t("放大查看", "Enlarge") + " " + current.tab}
            onClick={(event) => {
              const onGraph = event.target instanceof Element && event.target.closest("[data-peek]");
              inspect({ trigger: event.currentTarget, phase: onGraph ? 2 : current.shot });
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(true);
            }}
            onPointerLeave={() => setHover(false)}
            onBlur={() => setHover(false)}
          >
            <span className={styles.artIn} key={active} aria-hidden="true">
              <span className={styles.mainScreen}>
                <Picture product={product} locale={locale} dark={dark} index={current.shot} alt="" />
                <span className={styles.expand}>
                  <Maximize2 size={16} />
                </span>
              </span>
              {lyra && active === 0 && (
                <span className={styles.detailPeek} data-peek>
                  <Image
                    unoptimized
                    width={1280}
                    height={1440}
                    alt=""
                    src={
                      lyraScreenRoot + "/home/lyra/" + locale + "-detail-compact" + (dark ? "-dark" : "") + ".webp"
                    }
                  />
                </span>
              )}
              <span className={styles.readout}>
                <span className={styles.readIcon}>
                  <Icon />
                </span>
                <span className={styles.readText}>
                  <strong>{current.tag}</strong>
                  <small>{current.status}</small>
                </span>
                <b>
                  {lyra && <CheckCircle2 size={16} />}
                  {current.value}
                </b>
              </span>
              {!lyra && active === 0 && (
                <span className={styles.secondRow}>
                  <span className={styles.readIcon}>
                    <GitBranch />
                  </span>
                  <span className={styles.readText}>
                    <strong>{t("重试边界测试", "Retry edge cases")}</strong>
                    <small>Claude Code · test/retry</small>
                  </span>
                  <b>
                    <i />
                    {t("运行中", "Running")}
                  </b>
                </span>
              )}
            </span>
          </button>
        </div>
        <div
          className={styles.chapters}
          data-scenarios
          role="group"
          aria-label={t("产品场景", "Product scenarios")}
          onKeyDown={(e) => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            choose(e.key === "Home" ? 0 : e.key === "End" ? 3 : (active + (e.key === "ArrowRight" ? 1 : 3)) % 4);
          }}
        >
          {slides.map(({ tab, icon: Glyph }, i) => (
            <button key={i} className={styles.chapter} aria-pressed={i === active} onClick={() => select(i)}>
              <Glyph size={18} />
              {tab}
              {i === active && (
                <span className={styles.ruler}>
                  <span
                    data-auto={motion.enabled && !hold}
                    data-playing={running}
                    onAnimationEnd={() => {
                      if (!hold && running) setActive((index) => (index + 1) % slides.length);
                    }}
                  />
                </span>
              )}
            </button>
          ))}
          <span className={styles.sample}>{t("界面数据为示例", "Sample data")}</span>
        </div>
      </div>
    </section>
  );
}
function Tour(props: SceneProps) {
  const { product, locale, dark, inspect } = props;
  const { lyra, t, tour } = copy(props);
  const [step, setStep] = useState(0);
  const touch = useSwipe((delta) => setStep((s) => (s + delta + 4) % 4));
  return (
    <section id="tour" className={[styles.tour, styles.wrap].join(" ")}>
      <div className={styles.sectionMarker}>
        {lyra ? t("代码评审实例", "Code review") : t("本地项目实战", "Local workspace")}
        <span>/</span>
        {lyra ? "lyra/review" : "Orbit"}
      </div>
      <h2>
        {lyra
          ? t("一次代码评审，费用怎么算？", "What did this review cost?")
          : t("一次修复，两个智能体分工", "One fix, two coding agents")}
      </h2>
      <p className={styles.tourCaption}>
        {lyra
          ? t(
              "从用量总览进入调用日志，逐步查看一次请求背后的三次模型调用。",
              "Follow one request from the usage dashboard to the three model calls behind it.",
            )
          : t(
              "跟着 Orbit 的重试策略修复，看看代码、测试和推送审批怎样分开推进。",
              "Follow a retry fix in Orbit, from the first investigation to the final push request.",
            )}
      </p>
      <div className={styles.walkthrough}>
        <div className={styles.tourSteps} role="group" aria-label={t("案例步骤", "Case steps")}>
          {tour.map(([name, , description], i) => (
            <button key={i} className={styles.tourStep} aria-pressed={step === i} onClick={() => setStep(i)}>
              <span className={styles.stepHead}>
                <span className={styles.stepI}>0{i + 1}</span>
                <strong>{name}</strong>
                <ChevronRight size={17} />
              </span>
              {step === i && <span className={styles.stepDetail}>{description}</span>}
            </button>
          ))}
        </div>
        <div className={styles.tourView} {...touch}>
          <button
            className={styles.tourWindow}
            aria-label={t("查看完整界面", "View screenshot") + " · " + tour[step][0]}
            aria-haspopup="dialog"
            onClick={(e) => inspect({ trigger: e.currentTarget, phase: step })}
          >
            <span key={step}>
              <Picture product={product} locale={locale} dark={dark} index={step} alt={tour[step][1]} />
            </span>
            <span className={styles.expand}>
              <Maximize2 size={16} />
            </span>
          </button>
          <div className={styles.tourUnder}>
            <span>{t("示例数据", "Sample data")}</span>
            <button onClick={(e) => inspect({ trigger: e.currentTarget, phase: step })}>
              <Maximize2 size={13} />
              {t("查看完整界面", "View full screenshot")}
            </button>
          </div>
        </div>
        <div className={styles.tourNote} aria-live="polite">
          <h3>{tour[step][1]}</h3>
          <p>{tour[step][2]}</p>
        </div>
      </div>
      <div className={styles.nextStep}>
        <span>{step + 1} / 4</span>
        <button onClick={() => setStep((step + 1) % 4)}>
          {step === 3 ? t("从头查看", "Start again") : t("下一步", "Next") + " · " + tour[step + 1][0]}
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

export function ProductTour(props: ProductProps) {
  const [preview, inspect] = useState<Preview | null>(null);
  const dark = useDarkTheme();
  const scene = { ...props, dark, inspect };
  return (
    <>
      <SiteMotionProvider>
        <Campaign {...scene} blocked={!!preview} />
      </SiteMotionProvider>
      <Tour {...scene} />
      <ProductDialog
        locale={props.locale}
        product={props.product === "lyra" ? "ai-gateway" : "solir"}
        phase={preview?.phase ?? 0}
        trigger={preview?.trigger ?? null}
        onClose={() => inspect(null)}
      />
    </>
  );
}

export function ProductClosing(props: ProductProps) {
  const { product, githubUrl } = props;
  const { lyra, t, url, faq } = copy(props);
  const [selected, setSelected] = useState<number | null>(0);
  return (
    <>
      <section className={[styles.faq, styles.wrap].join(" ")} id={lyra ? "gw-faq" : "faq"}>
        <div>
          <div className={styles.sectionMarker}>{lyra ? "AI-Gateway · Lyra" : "Solir"}</div>
          <h2 id={lyra ? "gw-faq-heading" : "faq-heading"}>{t("开始之前", "Before you start")}</h2>
          <Link className={styles.readmore} href={url("/docs/" + product)}>
            <BookOpen size={17} />
            {t("阅读产品文档", "Read the docs")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className={styles.questions}>
          {faq.map(([q, a, path], i) => (
            <div key={i}>
              <button
                onClick={() => setSelected(selected === i ? null : i)}
                aria-expanded={selected === i}
                aria-controls={"faq-" + i}
              >
                {q}
                <Plus size={20} />
              </button>
              <div id={"faq-" + i} hidden={selected !== i}>
                <p>{a}</p>
                <Link href={url("/docs/" + product + "/" + path)}>
                  {t("查看指南", "View guide")}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.closing}>
        <div className={styles.wrap}>
          <h2>
            {lyra
              ? t("用 Lyra 发起第一次调用", "Make your first call with Lyra")
              : t("用 Solir 打开本地项目", "Open a project in Solir")}
          </h2>
          <div className={styles.actions}>
            <MainAction {...props} />
            <a
              className={[styles.btn, styles.secondary].join(" ")}
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubMark />
              GitHub
              <ArrowUpRight size={15} />
            </a>
          </div>
          <Link className={styles.explore} href={url(lyra ? "/solir" : "/ai-gateway")}>
            {t("继续了解 ", "Explore ")}
            {lyra ? "Solir" : "AI-Gateway · Lyra"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
