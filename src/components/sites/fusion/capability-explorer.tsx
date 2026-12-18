"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Bot, Play, Users, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { CapabilityScene } from "./capability-scenes";
import { useSiteMotion } from "./site-motion";
import styles from "./capability-explorer.module.css";

type Capability = "work" | "employees" | "knowledge";

const capabilities: Capability[] = ["work", "employees", "knowledge"];
const icons = { work: Bot, employees: Users, knowledge: BookOpen };

function capabilityFromHash(hash: string): Capability | undefined {
  return capabilities.find((capability) => hash === `#${capability}`);
}

function replaceHash(hash: string) {
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}${hash}`,
  );
}

export function CapabilityExplorer({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<Capability>("work");
  const { enabled } = useSiteMotion();
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const previousHashRef = useRef("");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  const content = {
    work: {
      label: text("工作交付", "Work delivery"),
      caption: text("从目标到可检查的成果", "From goal to deliverable"),
      description: text("数字员工核对反馈与产品资料，整理改进建议、来源和验收要求。你查看依据，再决定优先级。", "Turn customer feedback into recommendations with sources and acceptance criteria. Your team reviews the evidence and sets the priorities."),
      links: [
        { href: "/product/skybot", label: text("了解工作交付", "Explore work delivery") },
        { href: "/product/flows", label: text("研发任务与流程", "Tasks & Flows") },
        { href: "/product/automations", label: "Autopilot" },
      ],
    },
    employees: {
      label: text("数字员工", "AI employees"),
      caption: text("把有效方法用于下一次工作", "Reuse what works"),
      description: text("把有效的工作记录整理成数字员工的职责、知识与技能方案，保留来源，经你确认后再用于后续工作。", "Turn useful work into proposed responsibilities, knowledge and skills. Keep the source and review the proposal before using it again."),
      links: [{ href: "/product/employees", label: text("了解数字员工", "Explore AI employees") }],
    },
    knowledge: {
      label: text("企业知识", "Enterprise knowledge"),
      caption: text("让每个结论都能回到原文", "Trace conclusions to sources"),
      description: text("查看原文与上下文，将项目事实、决策与方法组织成可维护的企业知识，让团队沿着依据继续工作。", "Open the original material behind each conclusion. Keep facts, decisions and methods in maintainable knowledge your team can use."),
      links: [{ href: "/product/knowledge", label: text("了解企业知识", "Explore enterprise knowledge") }],
    },
  };
  const current = content[active];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const selectFromHash = () => {
      const capability = capabilityFromHash(window.location.hash);
      if (!capability) {
        if (dialog.open) dialog.close();
        return;
      }
      if (!dialog.open) {
        const focused = document.activeElement;
        returnFocusRef.current = focused instanceof HTMLElement && focused !== document.body
          ? focused
          : triggerRef.current;
        previousHashRef.current = "";
        dialog.showModal();
      }
      setActive(capability);
    };

    const frame = requestAnimationFrame(selectFromHash);
    window.addEventListener("hashchange", selectFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectFromHash);
    };
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const tab = tabRefs.current[capabilities.indexOf(active)];
    if (!dialogRef.current?.open || !scroller || !tab) return;
    const bounds = scroller.getBoundingClientRect();
    const item = tab.getBoundingClientRect();
    if (item.left < bounds.left) scroller.scrollLeft += item.left - bounds.left;
    if (item.right > bounds.right) scroller.scrollLeft += item.right - bounds.right;
  }, [active]);

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    previousHashRef.current = capabilityFromHash(window.location.hash) ? "" : window.location.hash;
    returnFocusRef.current = triggerRef.current;
    setActive("work");
    replaceHash("#work");
    dialog.showModal();
  }

  function handleClose() {
    if (dialogRef.current?.open) return;
    if (capabilityFromHash(window.location.hash)) replaceHash(previousHashRef.current);
    const focusTarget = returnFocusRef.current;
    requestAnimationFrame(() => {
      if (focusTarget?.isConnected) focusTarget.focus({ preventScroll: true });
    });
  }

  function selectCapability(capability: Capability) {
    setActive(capability);
    replaceHash(`#${capability}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % capabilities.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + capabilities.length) % capabilities.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = capabilities.length - 1;
    else return;
    event.preventDefault();
    selectCapability(capabilities[next]);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <button type="button" ref={triggerRef} className={styles.trigger} aria-haspopup="dialog" onClick={openDialog}>
        <Play size={16} strokeWidth={1.7} aria-hidden="true" />
        <span>{text("体验客户反馈处理流程", "Try the feedback workflow")}</span>
      </button>
      <dialog ref={dialogRef} className={styles.dialog} onClose={handleClose} aria-labelledby={`${id}-heading`}>
        <section id="work" className={styles.section}>
          <header className={styles.header}>
            <div>
              <p>{text("交互示例", "Interactive example")}</p>
              <h2 id={`${id}-heading`}>{text("客户反馈如何变成改进计划", "How feedback becomes an improvement plan")}</h2>
            </div>
            <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()} aria-label={text("关闭演示", "Close demonstration")}>
              <X size={21} aria-hidden="true" />
            </button>
          </header>
          <div ref={scrollerRef} className={styles.tabsScroller}>
            <div className={styles.tabs} role="tablist" aria-orientation="horizontal" aria-label={text("探索平台能力", "Explore platform capabilities")}>
              {capabilities.map((capability, index) => {
                const Icon = icons[capability];
                return (
                  <button key={capability} ref={element => { tabRefs.current[index] = element; }} type="button" role="tab"
                    id={`${id}-tab-${capability}`} aria-controls={`${id}-panel-${capability}`} aria-selected={active === capability}
                    aria-labelledby={`${id}-label-${capability}`} aria-describedby={`${id}-caption-${capability}`}
                    tabIndex={active === capability ? 0 : -1} onClick={() => selectCapability(capability)} onKeyDown={event => handleKeyDown(event, index)}>
                    <Icon size={19} aria-hidden="true" />
                    <span><strong id={`${id}-label-${capability}`}>{content[capability].label}</strong><small id={`${id}-caption-${capability}`}>{content[capability].caption}</small></span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className={styles.sceneLayout}>
            <div className={styles.summary} id={`${id}-summary-${active}`} key={active}>
              <p>{current.description}</p>
              <div className={styles.links}>
                {current.links.map((link, index) => <Link key={link.href} href={localizeHref(link.href, locale)} className={index === 0 ? styles.mainLink : ""}>{link.label}<ArrowRight size={15} aria-hidden="true" /></Link>)}
              </div>
            </div>
            <div className={styles.sceneViewport}>
              {capabilities.map(capability => (
                <div key={capability} id={`${id}-panel-${capability}`} role="tabpanel" aria-labelledby={`${id}-tab-${capability}`}
                  aria-describedby={active === capability ? `${id}-summary-${capability}` : undefined} tabIndex={0} hidden={active !== capability}
                  className={`${styles.panel} ${enabled ? styles.animatedPanel : ""}`}>
                  {active === capability && <CapabilityScene scene={capability} locale={locale} />}
                </div>
              ))}
            </div>
          </div>
        </section>
      </dialog>
    </>
  );
}
