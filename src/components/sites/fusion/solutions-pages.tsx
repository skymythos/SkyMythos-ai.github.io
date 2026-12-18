"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Play,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getCapabilities } from "./content";
import {
  getRoleSolution,
  getRoleSolutions,
  type RoleSlug,
  type RoleSubgroup,
} from "./solutions-data";
import {
  getRolePlaybook,
  getRoleStepScreens,
  getScenarioPlaybook,
  getScenarioVisualScreens,
  resolveConsoleScreenshotSrc,
  type ConsoleVisualScreen,
  type RolePlaybook,
  type StarterMaterial,
} from "./solutions-playbooks";
import { SiteShell } from "./site-shell";
import { roleLinks } from "./site-navigation";
import { RoleWorkSample } from "./solutions-preview";
import site from "./site.module.css";
import styles from "./solutions.module.css";

function ScreenshotLightbox({
  screen,
  locale,
  onClose,
}: {
  screen: ConsoleVisualScreen | null;
  locale: Locale;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const zh = locale === "zh";

  useEffect(() => {
    if (!screen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen, onClose]);

  if (!screen) return null;

  return (
    <div
      className={styles.lightboxBackdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={styles.lightboxDialog}
        role="dialog"
        aria-modal="true"
        aria-label={screen.alt}
      >
        <div className={styles.lightboxHeader}>
          <div className={styles.lightboxMeta}>
            <span className={styles.consoleModuleBadge}>{screen.moduleBadge}</span>
            <p>{screen.caption}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.lightboxCloseBtn}
            onClick={onClose}
            aria-label={zh ? "关闭放大视图" : "Close enlarged screenshot"}
          >
            <X size={18} aria-hidden="true" />
            <span>{zh ? "关闭" : "Close"}</span>
          </button>
        </div>

        <div className={styles.lightboxImageWrap}>
          <Image
            src={resolveConsoleScreenshotSrc(screen.screenshot, locale)}
            alt={screen.alt}
            width={1440}
            height={860}
            unoptimized
            loading="eager"
            className={styles.lightboxImage}
          />
        </div>

        {screen.callouts.length > 0 ? (
          <ol className={styles.lightboxCallouts}>
            {screen.callouts.map((item) => (
              <li key={item.step} className={styles.calloutItem}>
                <span className={styles.calloutBadge} aria-hidden="true">
                  {item.step}
                </span>
                <div className={styles.calloutBody}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </div>
  );
}

function ConsoleScreenshotViewer({
  screen,
  locale,
  onZoom,
  compactCallouts = false,
}: {
  screen: ConsoleVisualScreen;
  locale: Locale;
  onZoom: (target: ConsoleVisualScreen) => void;
  compactCallouts?: boolean;
}) {
  const zh = locale === "zh";

  return (
    <figure className={styles.consoleShotCard}>
      <div className={styles.consoleShotTopBar}>
        <div className={styles.consoleWindowDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className={styles.consoleModuleBadge}>{screen.moduleBadge}</span>
        <button
          type="button"
          className={styles.consoleShotZoomBtn}
          onClick={() => onZoom(screen)}
        >
          <ZoomIn size={13} aria-hidden="true" />
          <span>{zh ? "放大截图" : "Zoom"}</span>
        </button>
      </div>

      <button
        type="button"
        className={styles.consoleShotFrameBtn}
        onClick={() => onZoom(screen)}
        aria-label={
          zh
            ? `放大查看平台截图：${screen.alt}`
            : `Enlarge Console screenshot: ${screen.alt}`
        }
      >
        <Image
          src={resolveConsoleScreenshotSrc(screen.screenshot, locale)}
          alt={screen.alt}
          width={1440}
          height={860}
          unoptimized
          loading="eager"
          className={styles.consoleShotImage}
        />
      </button>

      <figcaption className={styles.consoleShotLegend}>
        <p className={styles.consoleShotCaption}>{screen.caption}</p>
        {screen.callouts.length > 0 ? (
          <ol
            className={
              compactCallouts
                ? `${styles.calloutList} ${styles.calloutListCompact}`
                : styles.calloutList
            }
          >
            {screen.callouts.map((item) => (
              <li key={item.step} className={styles.calloutItem}>
                <span className={styles.calloutBadge} aria-hidden="true">
                  {item.step}
                </span>
                <div className={styles.calloutBody}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </figcaption>
    </figure>
  );
}

function RolePlatformGuide({
  roleSlug,
  playbook,
  locale,
  onZoom,
}: {
  roleSlug: Parameters<typeof getRoleStepScreens>[0];
  playbook: RolePlaybook;
  locale: Locale;
  onZoom: (target: ConsoleVisualScreen) => void;
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);

  const safeStepIdx = Math.min(activeStepIdx, Math.max(0, playbook.steps.length - 1));
  const currentStep = playbook.steps[safeStepIdx];
  const screens = getRoleStepScreens(roleSlug, safeStepIdx, locale);
  const safeScreenIdx = Math.min(activeScreenIdx, Math.max(0, screens.length - 1));
  const activeScreen = screens[safeScreenIdx];

  function selectStep(nextIdx: number) {
    setActiveStepIdx(nextIdx);
    setActiveScreenIdx(0);
  }

  function handleStepKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = playbook.steps.length;
    if (count <= 1) return;
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = count - 1;
    } else {
      return;
    }
    event.preventDefault();
    selectStep(next);
    stepRefs.current[next]?.focus();
  }

  return (
    <section
      id="platform-guide"
      className={`${site.container} ${styles.platformGuideSection}`}
      aria-labelledby="platform-guide-heading"
    >
      <header className={styles.sectionHeaderBlock}>
        <h2 id="platform-guide-heading">{playbook.guideHeading}</h2>
        <p>{playbook.guideLead}</p>
      </header>

      <div className={styles.walkthroughShell}>
        <div
          className={styles.walkthroughTabs}
          role="tablist"
          aria-label={text("平台四步操作截图指引", "4-step Console visual guide")}
        >
          {playbook.steps.map((item, idx) => (
            <button
              key={item.step}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-step-${item.step}`}
              aria-controls={`${id}-panel-${item.step}`}
              aria-selected={idx === safeStepIdx}
              tabIndex={idx === safeStepIdx ? 0 : -1}
              className={styles.walkthroughTabBtn}
              onClick={() => selectStep(idx)}
              onKeyDown={(event) => handleStepKeyDown(event, idx)}
            >
              <div className={styles.walkthroughTabMeta}>
                <span className={styles.stepIndex}>{item.step}</span>
                <span className={styles.walkthroughSurfaceTag}>{item.surface}</span>
              </div>
              <span className={styles.walkthroughTabTitle}>{item.title}</span>
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel-${currentStep.step}`}
          role="tabpanel"
          aria-labelledby={`${id}-step-${currentStep.step}`}
          tabIndex={0}
          className={styles.walkthroughStage}
        >
          <div className={styles.walkthroughCopyPane}>
            <div className={styles.stepTopMeta}>
              <span className={styles.stepIndex}>
                {text(`第 ${currentStep.step} 步`, `Step ${currentStep.step}`)}
              </span>
              <span className={styles.stepSurface}>{currentStep.surface}</span>
            </div>

            <h3>{currentStep.title}</h3>

            <div className={styles.stepEntryPath}>
              <span>{text("控制台点击路径：", "Console path:")}</span>
              <code>{currentStep.entryPath}</code>
            </div>

            <p className={styles.walkthroughDesc}>{currentStep.description}</p>

            <ul className={styles.stepCheckList}>
              {currentStep.checkPoints.map((point) => (
                <li key={point}>
                  <Check size={14} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className={styles.walkthroughFooterActions}>
              <div className={styles.walkthroughStepPager}>
                <button
                  type="button"
                  className={styles.pagerBtn}
                  disabled={safeStepIdx === 0}
                  onClick={() => selectStep(Math.max(0, safeStepIdx - 1))}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>{text("上一步", "Prev")}</span>
                </button>
                <button
                  type="button"
                  className={styles.pagerBtn}
                  disabled={safeStepIdx >= playbook.steps.length - 1}
                  onClick={() =>
                    selectStep(Math.min(playbook.steps.length - 1, safeStepIdx + 1))
                  }
                >
                  <span>{text("下一步", "Next")}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>

              <Link
                href={localizeHref(currentStep.docHref, locale)}
                className={styles.stepDocLink}
              >
                <BookOpen size={14} aria-hidden="true" />
                <span>{currentStep.docLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.walkthroughVisualPane}>
            {screens.length > 1 ? (
              <div
                className={styles.subScreenTabs}
                role="group"
                aria-label={text("切换该步骤截图", "Switch step screenshot")}
              >
                {screens.map((scr, idx) => (
                  <button
                    key={scr.id}
                    type="button"
                    data-active={idx === safeScreenIdx}
                    aria-pressed={idx === safeScreenIdx}
                    onClick={() => setActiveScreenIdx(idx)}
                  >
                    {scr.tabLabel}
                  </button>
                ))}
              </div>
            ) : null}

            {activeScreen ? (
              <ConsoleScreenshotViewer
                screen={activeScreen}
                locale={locale}
                onZoom={onZoom}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function SubgroupBlock({
  subgroup,
  locale,
  onZoom,
}: {
  subgroup: RoleSubgroup;
  locale: Locale;
  onZoom: (target: ConsoleVisualScreen) => void;
}) {
  const [activeId, setActiveId] = useState(subgroup.scenarios[0]?.id ?? "");
  const [mode, setMode] = useState<"console" | "deliverable" | "prompt" | "materials">(
    "console",
  );
  const [activeVisualIdx, setActiveVisualIdx] = useState(0);
  const [activeMaterialId, setActiveMaterialId] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const current = subgroup.scenarios.find((s) => s.id === activeId) ?? subgroup.scenarios[0];
  const scenarioPlaybook = getScenarioPlaybook(current.id, locale);
  const visualSteps = getScenarioVisualScreens(current.id, locale);
  const safeVisualIdx = Math.min(activeVisualIdx, Math.max(0, visualSteps.length - 1));
  const activeVisualScreen = visualSteps[safeVisualIdx];
  const materials = scenarioPlaybook?.materials ?? [];
  const activeMaterial =
    materials.find((item) => item.id === activeMaterialId) ?? materials[0];

  function selectScenario(nextId: string) {
    setActiveId(nextId);
    setActiveVisualIdx(0);
    setActiveMaterialId("");
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = subgroup.scenarios.length;
    if (count <= 1) return;
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = count - 1;
    } else {
      return;
    }
    event.preventDefault();
    selectScenario(subgroup.scenarios[next].id);
    tabRefs.current[next]?.focus();
  }

  async function copyText(value: string, key: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  function downloadMaterial(material: StarterMaterial) {
    const payload =
      material.format === "csv" ? `\uFEFF${material.content}` : material.content;
    const mimeType =
      material.format === "csv"
        ? "text/csv;charset=utf-8"
        : "text/markdown;charset=utf-8";
    const blob = new Blob([payload], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = material.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section className={styles.subgroupBlock} id={subgroup.id} aria-labelledby={`${id}-title`}>
      <header className={styles.subgroupHeader}>
        <h3 id={`${id}-title`}>{subgroup.name}</h3>
        <p>{subgroup.thesis}</p>
      </header>

      <div className={styles.workbenchGrid}>
        <div
          className={styles.verticalScenarioTabs}
          role="tablist"
          aria-label={subgroup.name}
        >
          {subgroup.scenarios.map((scene, index) => (
            <button
              key={scene.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${scene.id}`}
              aria-controls={`${id}-panel-${scene.id}`}
              aria-selected={scene.id === current.id}
              tabIndex={scene.id === current.id ? 0 : -1}
              onClick={() => selectScenario(scene.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span>{scene.label}</span>
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${current.id}`}
          tabIndex={0}
          className={styles.workbenchPanel}
        >
          <div className={styles.workbenchTopBar}>
            <h4>{current.label}</h4>
            <div className={styles.viewSwitch} role="group" aria-label={text("切换视图", "Switch view")}>
              <button
                type="button"
                aria-pressed={mode === "console"}
                data-active={mode === "console"}
                onClick={() => setMode("console")}
              >
                {text("图文操作指引", "Visual Console Guide")}
              </button>
              <button
                type="button"
                aria-pressed={mode === "deliverable"}
                data-active={mode === "deliverable"}
                onClick={() => setMode("deliverable")}
              >
                {text("交付成果预览", "Deliverable")}
              </button>
              <button
                type="button"
                aria-pressed={mode === "prompt"}
                data-active={mode === "prompt"}
                onClick={() => setMode("prompt")}
              >
                {text("提问与员工指令", "Example Prompts")}
              </button>
              {materials.length > 0 ? (
                <button
                  type="button"
                  aria-pressed={mode === "materials"}
                  data-active={mode === "materials"}
                  onClick={() => setMode("materials")}
                >
                  {text(`配套示例物料 (${materials.length})`, `Starter Materials (${materials.length})`)}
                </button>
              ) : null}
            </div>
          </div>

          {scenarioPlaybook ? (
            <div className={styles.recipeStrip}>
              <div className={styles.recipeMeta}>
                <span
                  className={styles.decisionChip}
                  data-status={scenarioPlaybook.employeeDecision.status}
                >
                  {scenarioPlaybook.employeeDecision.badge}
                </span>
                <span>
                  <strong>{text("推荐入口：", "Surface: ")}</strong>
                  {scenarioPlaybook.recommendedSurface}
                </span>
                <span aria-hidden="true" className={styles.recipeSep}>·</span>
                <span>
                  <strong>{text("知识范围：", "Scope: ")}</strong>
                  {scenarioPlaybook.knowledgeScope}
                </span>
              </div>
              <Link
                href={localizeHref(scenarioPlaybook.practiceDocHref, locale)}
                className={styles.recipeDocLink}
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>{scenarioPlaybook.practiceDocLabel}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          ) : null}

          {mode === "console" && scenarioPlaybook ? (
            <div className={styles.consoleStage}>
              {visualSteps.length > 0 ? (
                <div
                  className={styles.scenarioVisualBar}
                  role="tablist"
                  aria-label={text("切换平台截图步骤", "Switch Console step")}
                >
                  {visualSteps.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeVisualIdx}
                      data-active={idx === safeVisualIdx}
                      onClick={() => setActiveVisualIdx(idx)}
                    >
                      {scr.tabLabel}
                    </button>
                  ))}
                </div>
              ) : null}

              <div className={styles.scenarioVisualGrid}>
                <div className={styles.scenarioVisualMedia}>
                  {activeVisualScreen ? (
                    <ConsoleScreenshotViewer
                      screen={activeVisualScreen}
                      locale={locale}
                      onZoom={onZoom}
                      compactCallouts
                    />
                  ) : null}
                </div>

                <div className={styles.scenarioActionPane}>
                  <article className={styles.consoleCard}>
                    <div className={styles.consoleCardHeader}>
                      <span className={styles.consoleCardTitle}>
                        <Bot size={15} aria-hidden="true" />
                        <strong>{text("是否需要创建数字员工？", "Do you need an AI Employee?")}</strong>
                      </span>
                      <span
                        className={styles.decisionChip}
                        data-status={scenarioPlaybook.employeeDecision.status}
                      >
                        {scenarioPlaybook.employeeDecision.badge}
                      </span>
                    </div>
                    <p className={styles.consoleCardBody}>
                      {scenarioPlaybook.employeeDecision.summary}
                    </p>
                  </article>

                  {safeVisualIdx === 0 ? (
                    <article className={styles.consoleCardFocused}>
                      <div className={styles.consoleCardHeader}>
                        <span className={styles.consoleCardTitle}>
                          <FolderKanban size={15} aria-hidden="true" />
                          <strong>{text("① 前置资料与能力入口", "1. Prerequisites & Knowledge Entry")}</strong>
                        </span>
                      </div>
                      <div className={styles.consolePathPill}>
                        {scenarioPlaybook.prerequisiteEntry.navPath}
                      </div>
                      <p className={styles.consoleCardBody}>
                        {scenarioPlaybook.prerequisiteEntry.details}
                      </p>
                      <div className={styles.scenarioActionBtns}>
                        {materials.length > 0 ? (
                          <button
                            type="button"
                            className={styles.inlineModeBtn}
                            onClick={() => setMode("materials")}
                          >
                            <span>{text(`查看并下载配套示例物料 (${materials.length})`, `Inspect & download materials (${materials.length})`)}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </button>
                        ) : null}
                        {visualSteps.length > 1 ? (
                          <button
                            type="button"
                            className={styles.stepAdvanceBtn}
                            onClick={() => setActiveVisualIdx(1)}
                          >
                            <span>{text("下一步：看怎么创建 →", "Next: Creation →")}</span>
                          </button>
                        ) : null}
                      </div>
                    </article>
                  ) : safeVisualIdx === 1 ? (
                    <article className={styles.consoleCardFocused}>
                      <div className={styles.consoleCardHeader}>
                        <span className={styles.consoleCardTitle}>
                          <Sparkles size={15} aria-hidden="true" />
                          <strong>{`② ${scenarioPlaybook.createGuide.title}`}</strong>
                        </span>
                      </div>
                      <div className={styles.consolePathPill}>
                        {scenarioPlaybook.createGuide.navPath}
                      </div>
                      <dl className={styles.consoleFieldList}>
                        {scenarioPlaybook.createGuide.fields.map((field) => (
                          <div key={field.label}>
                            <dt>{field.label}</dt>
                            <dd>{field.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className={styles.scenarioActionBtns}>
                        <button
                          type="button"
                          className={styles.inlineModeBtn}
                          onClick={() => setMode("prompt")}
                        >
                          <span>{text("查看并复制员工角色 Prompt", "View & copy Role Prompt")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                        {visualSteps.length > 2 ? (
                          <button
                            type="button"
                            className={styles.stepAdvanceBtn}
                            onClick={() => setActiveVisualIdx(2)}
                          >
                            <span>{text("下一步：看怎么使用 →", "Next: Usage →")}</span>
                          </button>
                        ) : null}
                      </div>
                    </article>
                  ) : (
                    <article className={styles.consoleCardFocused}>
                      <div className={styles.consoleCardHeader}>
                        <span className={styles.consoleCardTitle}>
                          <Play size={15} aria-hidden="true" />
                          <strong>{`③ ${scenarioPlaybook.usageGuide.title}`}</strong>
                        </span>
                      </div>
                      <div className={styles.consolePathPill}>
                        {scenarioPlaybook.usageGuide.navPath}
                      </div>
                      <ol className={styles.consoleUsageSteps}>
                        {scenarioPlaybook.usageGuide.steps.map((stepText, idx) => (
                          <li key={stepText}>
                            <span className={styles.execStepNum}>0{idx + 1}</span>
                            <span>{stepText}</span>
                          </li>
                        ))}
                      </ol>
                      <div className={styles.scenarioActionBtns}>
                        <button
                          type="button"
                          className={styles.inlineModeBtn}
                          onClick={() => setMode("prompt")}
                        >
                          <span>{text("复制四要素任务指令", "Copy 4-part Task Prompt")}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  )}
                </div>
              </div>

              <div className={styles.consoleBottomBar}>
                <p className={styles.consoleBoundary}>
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>
                    <strong>{text("人工把关：", "Human sign-off: ")}</strong>
                    {current.boundary}
                  </span>
                </p>
                <div className={styles.consoleDeliverableCue}>
                  <span>
                    <strong>{text("预期交付：", "Expected deliverable: ")}</strong>
                    {current.deliverableTitle}
                  </span>
                  <button
                    type="button"
                    className={styles.inlineModeBtn}
                    onClick={() => setMode("deliverable")}
                  >
                    <span>{text("查看交付成果预览", "View deliverable preview")}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : mode === "deliverable" ? (
            <div className={styles.workbenchBody}>
              <div>
                <dl className={styles.anatomyList}>
                  <div>
                    <dt>{text("业务痛点", "Challenge")}</dt>
                    <dd>{current.situation}</dd>
                  </div>
                  <div>
                    <dt>{text("协作方式", "How SkyMythos helps")}</dt>
                    <dd>{current.approach}</dd>
                  </div>
                </dl>
                <p className={styles.boundaryCallout}>
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>
                    <strong>{text("人工把关：", "Human sign-off: ")}</strong>
                    {current.boundary}
                  </span>
                </p>
              </div>

              <div className={styles.deliverableCardInner}>
                <div className={styles.deliverableMeta}>
                  <span>{current.deliverableTag}</span>
                  <span>{text("交付产出", "Output")}</span>
                </div>
                <div className={styles.deliverableTitleRow}>
                  <FileText size={18} aria-hidden="true" />
                  <h4>{current.deliverableTitle}</h4>
                </div>
                <ul className={styles.deliverablePoints}>
                  {current.deliverablePoints.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.deliverableBoundaryNote}>
                  <strong>{text("依据来源：", "Cited sources: ")}</strong>
                  {current.sources.join(" · ")}
                </p>
              </div>
            </div>
          ) : mode === "prompt" ? (
            <div className={styles.promptStage}>
              <div className={styles.promptDualGrid}>
                <div className={styles.promptBox}>
                  <div className={styles.promptBoxHeader}>
                    <span className={styles.promptTag}>
                      <Sparkles size={14} aria-hidden="true" />
                      {scenarioPlaybook?.taskPromptLabel ?? current.templateRole}
                    </span>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() =>
                        copyText(
                          scenarioPlaybook?.taskPrompt ?? current.promptExample,
                          `${current.id}-task`,
                        )
                      }
                    >
                      {copiedKey === `${current.id}-task` ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          {text("已复制", "Copied")}
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          {text("复制任务指令", "Copy task prompt")}
                        </>
                      )}
                    </button>
                  </div>
                  {scenarioPlaybook?.taskPromptEntryHint ? (
                    <p className={styles.promptEntryHint}>
                      {scenarioPlaybook.taskPromptEntryHint}
                    </p>
                  ) : null}
                  <pre className={styles.promptPre}>
                    {scenarioPlaybook?.taskPrompt ?? current.promptExample}
                  </pre>
                </div>

                {scenarioPlaybook ? (
                  <div className={styles.promptBoxSecondary}>
                    <div className={styles.promptBoxHeader}>
                      <span className={styles.promptTag}>
                        {current.templateRole} · {scenarioPlaybook.configPromptLabel}
                      </span>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={() =>
                          copyText(scenarioPlaybook.configPrompt, `${current.id}-config`)
                        }
                      >
                        {copiedKey === `${current.id}-config` ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            {text("已复制", "Copied")}
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            {text("复制员工配置", "Copy role prompt")}
                          </>
                        )}
                      </button>
                    </div>
                    <p className={styles.promptEntryHint}>
                      {scenarioPlaybook.configPromptEntryHint}
                    </p>
                    <p className={styles.promptScopeNote}>
                      {scenarioPlaybook.configPromptScope}
                    </p>
                    <pre className={styles.promptPre}>{scenarioPlaybook.configPrompt}</pre>
                  </div>
                ) : null}
              </div>

              {scenarioPlaybook?.followUpPrompt ? (
                <div className={styles.followUpBar}>
                  <div className={styles.followUpText}>
                    <strong>{text("多轮就地追问示例：", "In-thread follow-up: ")}</strong>
                    <span>{scenarioPlaybook.followUpPrompt}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={() =>
                      copyText(scenarioPlaybook.followUpPrompt, `${current.id}-followup`)
                    }
                  >
                    {copiedKey === `${current.id}-followup` ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        {text("已复制", "Copied")}
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        {text("复制追问", "Copy")}
                      </>
                    )}
                  </button>
                </div>
              ) : null}

              <div className={styles.promptMetaFoot}>
                <span>
                  <strong>{text("关联知识源：", "Connected sources: ")}</strong>
                  {current.sources.join(" · ")}
                </span>
                <span>
                  <strong>{text("产出文档：", "Deliverable: ")}</strong>
                  {current.deliverableTitle}
                </span>
              </div>
            </div>
          ) : activeMaterial ? (
            <div className={styles.materialStage}>
              {materials.length > 1 ? (
                <div
                  className={styles.materialTabs}
                  role="group"
                  aria-label={text("选择示例物料", "Select starter material")}
                >
                  {materials.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={item.id === activeMaterial.id}
                      data-active={item.id === activeMaterial.id}
                      onClick={() => setActiveMaterialId(item.id)}
                    >
                      <span className={styles.materialTabKind}>{item.kindLabel}</span>
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>
              ) : null}

              <div className={styles.materialCard}>
                <div className={styles.materialHeader}>
                  <div className={styles.materialTitleGroup}>
                    <span className={styles.materialKindBadge}>
                      {activeMaterial.format === "csv" ? (
                        <FileSpreadsheet size={13} aria-hidden="true" />
                      ) : (
                        <FileText size={13} aria-hidden="true" />
                      )}
                      {activeMaterial.kindLabel}
                    </span>
                    <code className={styles.materialFileName}>{activeMaterial.fileName}</code>
                  </div>

                  <div className={styles.materialActions}>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() => copyText(activeMaterial.content, activeMaterial.id)}
                    >
                      {copiedKey === activeMaterial.id ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          {text("已复制", "Copied")}
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          {text("复制内容", "Copy")}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={() => downloadMaterial(activeMaterial)}
                    >
                      <Download size={13} aria-hidden="true" />
                      {text(
                        activeMaterial.format === "csv" ? "下载 CSV 样表" : "下载样板文件",
                        activeMaterial.format === "csv" ? "Download CSV" : "Download .md",
                      )}
                    </button>
                  </div>
                </div>

                <p className={styles.materialUsage}>
                  <strong>{text("平台用法：", "How to use in Console: ")}</strong>
                  {activeMaterial.usageHint}
                </p>

                <div className={styles.materialScrollWrap}>
                  <pre
                    className={
                      activeMaterial.format === "csv"
                        ? `${styles.materialPre} ${styles.materialPreCsv}`
                        : styles.materialPre
                    }
                  >
                    {activeMaterial.content}
                  </pre>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const roleHeadlines: Record<RoleSlug, Record<Locale, [string, string]>> = {
  hr: { zh: ["调岗材料，", "逐项核对"], en: ["Review transfer paperwork", "against policy"] },
  finance: { zh: ["月末对账，", "先看差异"], en: ["Find the differences", "in month-end close"] },
  sales: { zh: ["拆解标书，", "逐项回应"], en: ["Turn bid requirements", "into responses"] },
  legal: { zh: ["合同条款，", "清楚对照"], en: ["Compare contract terms", "against your template"] },
  operations: { zh: ["客户反馈，", "汇成周报"], en: ["Bring customer feedback", "into a weekly brief"] },
  product: { zh: ["需求评审，", "提前发现遗漏"], en: ["Find missing requirements", "before the review"] },
  engineering: { zh: ["代码变更，", "交付有据"], en: ["Deliver code changes", "with evidence"] },
  "it-admin": { zh: ["团队变动，", "复查访问权限"], en: ["Review access", "when teams change"] },
};

export function SolutionsHubPage({ locale = "en" }: { locale?: Locale }) {
  const solutions = getRoleSolutions(locale);
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const groups = [
    {
      title: text("业务职能", "Business teams"),
      description: text("减少单据、合同与人员材料的重复核对。", "Make recurring reviews and coordination easier."),
      roles: ["hr", "finance", "sales", "legal"],
    },
    {
      title: text("运营与技术", "Operations and technology"),
      description: text("从客户反馈到需求评审、代码交付和权限管理。", "Connect information, requirements and execution across teams."),
      roles: ["operations", "product", "engineering", "it-admin"],
    },
  ];

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section className={`${site.container} ${styles.hubHero}`}>
          <span className={styles.rolePill}>
            {text("岗位解决方案", "ROLE SOLUTIONS")}
          </span>
          <h1>
            {text(
              "让数字员工协助对账、审合同和整理需求。",
              "AI employees help reconcile accounts, review contracts and prepare requirements.",
            )}
          </h1>
          <p className={styles.heroLead}>
            {text(
              "选择岗位，查看数字员工如何处理任务、交付哪些结果，以及哪些步骤需要你确认。",
              "Choose a role to explore workflows, sample deliverables and setup steps. Your team remains in control of key decisions.",
            )}
          </p>
        </section>

        <section
          className={`${site.container} ${styles.hubGridSection}`}
          aria-label={text("全部岗位方案", "All role solutions")}
        >
          <div className={styles.hubGroups}>
            {groups.map((group) => (
              <div className={styles.hubGroup} key={group.title}>
                <header className={styles.hubGroupHeading}>
                  <h2>{group.title}</h2>
                  <p>{group.description}</p>
                </header>
                <div className={styles.hubGrid}>
                  {group.roles.map((slug) => {
                    const role = solutions.find((item) => item.slug === slug);
                    if (!role) return null;
                    const scenario = role.subgroups[0]?.scenarios[0];
                    const Icon = roleLinks[role.slug][0];
                    return (
                      <Link
                        key={role.slug}
                        href={localizeHref(`/solutions/${role.slug}`, locale)}
                        className={styles.hubCard}
                      >
                        <Icon className={styles.hubIcon} size={23} strokeWidth={1.5} aria-hidden="true" />
                        <h3>{role.name}</h3>
                        <p>{role.summary}</p>
                        {scenario && <span className={styles.hubScope}>{text("例如：", "For example: ")}{scenario.label}</span>}
                        <span className={styles.hubCardLink}>
                          {text("了解方案", "Explore solution")}
                          <ArrowRight size={15} aria-hidden="true" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={site.cta}>
          <div className={site.container}>
            <h2>{text("想围绕贵司具体岗位流程开展验证？", "Have a specific team workflow to validate?")}</h2>
            <p>
              {text(
                "预约专属顾问演示，结合真实业务资料评估部署范围与预期成果。",
                "Book a walkthrough to map your internal data boundaries, deliverables and pilot scope.",
              )}
            </p>
            <div>
              <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
                {text("预约演示", "Book a Demo")}
                <ArrowRight size={15} />
              </Link>
              <Link href={localizeHref("/pricing", locale)} className={site.textLink}>
                {text("查看席位授权方案", "View pricing")}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export function RoleSolutionDetailPage({
  slug,
  locale = "en",
}: {
  slug: string;
  locale?: Locale;
}) {
  const [zoomedScreen, setZoomedScreen] = useState<ConsoleVisualScreen | null>(null);
  const role = getRoleSolution(slug, locale);
  if (!role) notFound();
  const allRoles = getRoleSolutions(locale);
  const playbook = getRolePlaybook(role.slug, locale);
  const capabilities = getCapabilities(locale).filter((cap) =>
    role.relatedCapabilities.includes(cap.slug),
  );
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const headline = roleHeadlines[role.slug][locale];
  const sample = role.subgroups[0]?.scenarios[0];

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section className={`${site.container} ${styles.detailHero}`}>
          <nav className={site.breadcrumbs} aria-label={text("面包屑", "Breadcrumb")}>
            <Link href={localizeHref("/", locale)}>{text("首页", "Home")}</Link>
            <ChevronRight size={13} />
            <Link href={localizeHref("/solutions", locale)}>{text("解决方案", "Solutions")}</Link>
            <ChevronRight size={13} />
            <span>{role.name}</span>
          </nav>

          <div className={styles.detailHeroGrid}>
            <div className={styles.detailHeroCopy}>
              <span className={styles.rolePill}>
                {text(`${role.name} · 数字员工`, `AI employees for ${role.name}`)}
              </span>
              <h1><span>{headline[0]}</span>{zh ? "" : " "}<span>{headline[1]}</span></h1>
              <p className={styles.heroLead}>{role.summary}</p>

              <div className={site.articleActions}>
                <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
                  {text("预约演示", "Book a Demo")}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href={localizeHref(playbook.relatedDocs[0]?.href ?? "/docs/playbooks", locale)}
                  className={styles.heroDocLink}
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>{text("查看岗位落地文档", "Read setup docs")}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
            {sample && (
              <div className={styles.detailHeroSample}>
                <RoleWorkSample roleName={role.name} scenario={sample} locale={locale} heading="h2" />
              </div>
            )}
          </div>

          <nav className={styles.anchorLinks} aria-label={text("页面章节目录", "Sections on this page")}>
            {role.subgroups.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.name}
              </a>
            ))}
            <a href="#platform-guide">{text("平台截图与启用指引", "Visual Console guide")}</a>
            <a href="#starter-kit">{text("开箱清单与文档", "Starter kit & docs")}</a>
          </nav>
        </section>

        <section
          className={`${site.container} ${styles.highlightsStrip}`}
          aria-label={text("核心价值与边界", "Core value and boundaries")}
        >
          {role.highlights.map((item) => (
            <article key={item.label} className={styles.highlightItem}>
              <h2>{item.label}</h2>
              <p>{item.detail}</p>
            </article>
          ))}
        </section>

        <section className={`${site.container} ${styles.subgroupsSection}`}>
          <header className={styles.subgroupsHeading}>
            <h2>{text(`${role.name}的常见工作场景`, `Everyday work for ${role.name}`)}</h2>
            <p>
              {text(
                "选择一个场景，了解如何在平台中准备、执行和复核，并查看示例成果与可复用的资料。",
                "Choose a workflow to see how to prepare, run and review it, with example outputs and reusable materials.",
              )}
            </p>
          </header>

          <div className={styles.subgroupsList}>
            {role.subgroups.map((subgroup) => (
              <SubgroupBlock
                key={subgroup.id}
                subgroup={subgroup}
                locale={locale}
                onZoom={setZoomedScreen}
              />
            ))}
          </div>
        </section>

        <RolePlatformGuide
          roleSlug={role.slug}
          playbook={playbook}
          locale={locale}
          onZoom={setZoomedScreen}
        />

        <section
          id="starter-kit"
          className={`${site.container} ${styles.blueprintSection}`}
          aria-labelledby="starter-kit-heading"
        >
          <header className={styles.sectionHeaderBlock}>
            <h2 id="starter-kit-heading">{playbook.blueprintHeading}</h2>
            <p>{playbook.blueprintLead}</p>
          </header>

          <div className={styles.blueprintGrid}>
            {playbook.blueprintGroups.map((group) => (
              <article key={group.title} className={styles.blueprintCard}>
                <span className={styles.blueprintCategory}>{group.category}</span>
                <h3>{group.title}</h3>
                <ul className={styles.blueprintList}>
                  {group.items.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.blueprintNote}>{group.note}</p>
                <Link
                  href={localizeHref(group.docHref, locale)}
                  className={styles.stepDocLink}
                >
                  <span>{group.docLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className={styles.docsShelf}>
            <h3>{text("配套产品文档与实战教程", "Related product docs & walkthroughs")}</h3>
            <div className={styles.docsShelfGrid}>
              {playbook.relatedDocs.map((doc) => (
                <Link
                  key={doc.href}
                  href={localizeHref(doc.href, locale)}
                  className={styles.docShelfCard}
                >
                  <span className={styles.docShelfBadge}>{doc.badge}</span>
                  <strong>{doc.title}</strong>
                  <p>{doc.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${site.container} ${styles.relatedSection}`}>
          <div className={styles.relatedBlock}>
            <h3>{text("支撑该岗位的平台底座能力", "Platform capabilities behind this role")}</h3>
            <div className={styles.relatedCaps}>
              {capabilities.map((cap) => (
                <Link key={cap.slug} href={localizeHref(`/product/${cap.slug}`, locale)}>
                  <strong>{cap.name}</strong>
                  <span>{cap.summary}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.relatedBlock}>
            <h3>{text("切换其他岗位解决方案", "Switch role solutions")}</h3>
            <nav className={styles.roleSwitcher} aria-label={text("全部岗位导航", "All roles")}>
              {allRoles.map((item) => (
                <Link
                  key={item.slug}
                  href={localizeHref(`/solutions/${item.slug}`, locale)}
                  aria-current={item.slug === role.slug ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className={site.cta}>
          <div className={site.container}>
            <h2>{role.ctaTitle}</h2>
            <p>{role.ctaDescription}</p>
            <div>
              <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
                {text("预约演示", "Book a Demo")}
                <ArrowRight size={15} />
              </Link>
              <Link href={localizeHref("/security", locale)} className={site.textLink}>
                {text("了解安全合规保障", "Security & Compliance")}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ScreenshotLightbox
        screen={zoomedScreen}
        locale={locale}
        onClose={() => setZoomedScreen(null)}
      />
    </SiteShell>
  );
}
