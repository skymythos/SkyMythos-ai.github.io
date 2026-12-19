"use client";

import { harnessScreenRoot } from "@/lib/harness-screens";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Printer } from "lucide-react";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DomainModelDiagram,
  EngineeringFlowDiagram,
  HarnessClosedLoopDiagram,
  IMIntegrationDiagram,
  KnowledgeLifecycleDiagram,
  LyraGatewayArchitectureDiagram,
  LyraOrchestrationFlowDiagram,
  SolirArchitectureDiagram,
  SolirSandboxApprovalDiagram,
  SystemArchitectureDiagram,
} from "@/components/docs/diagrams";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  getWhitepaperPublicationData,
  WHITEPAPER_TOTAL_PAGES,
  type CaseStudyBlock,
  type ProductModuleBlock,
  type PublicationTable,
  type SpecCardItem,
} from "./whitepaper-publication-data";
import styles from "./whitepaper.module.css";

function SheetHeader({ label, page }: { label: string; page: number }) {
  return (
    <header className={styles.runningHeader}>
      <span>{label}</span>
      <span className={styles.runningPageNum}>
        {String(page).padStart(2, "0")}
      </span>
    </header>
  );
}

function SheetFooter({
  copyright,
  page,
}: {
  copyright: string;
  page: number;
}) {
  return (
    <footer className={styles.sheetFooter}>
      <span>{copyright}</span>
      <span>
        {String(page).padStart(2, "0")} / {WHITEPAPER_TOTAL_PAGES}
      </span>
    </footer>
  );
}

function PubTable({ table }: { table: PublicationTable }) {
  return (
    <div className={styles.pubTableWrap}>
      <table className={styles.pubTable}>
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SpecCardsGrid({
  cards,
  columns = 2,
  tight = false,
}: {
  cards: SpecCardItem[];
  columns?: 2 | 3;
  tight?: boolean;
}) {
  const gridClass =
    columns === 3
      ? styles.triadGrid
      : `${styles.specGrid} ${tight ? styles.specGridTight : ""}`;

  return (
    <div className={gridClass}>
      {cards.map((item) => (
        <div key={item.title} className={styles.editorialBox}>
          {item.badge && (
            <span className={styles.editorialBoxTag}>{item.badge}</span>
          )}
          <h4>{item.title}</h4>
          <p>{item.detail}</p>
        </div>
      ))}
    </div>
  );
}

function DiagramFigure({
  caption,
  compact = false,
  children,
}: {
  caption: string;
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <figure className={styles.figureCard}>
      <div
        className={`${styles.diagramBox} ${compact ? styles.diagramBoxCompact : ""}`}
      >
        {children}
      </div>
      <figcaption className={styles.figureCaption}>{caption}</figcaption>
    </figure>
  );
}

function ModuleShowcase({
  mod,
  locale,
  diagram,
  spaced = false,
}: {
  mod: ProductModuleBlock;
  locale: Locale;
  diagram?: ReactNode;
  spaced?: boolean;
}) {
  const dualVisual = Boolean(diagram);

  return (
    <div>
      <h2
        className={`${styles.secHeading} ${spaced ? styles.secHeadingSpaced : ""}`}
      >
        {mod.title}
      </h2>
      {mod.subtitle && <p className={styles.moduleSubtitle}>{mod.subtitle}</p>}
      {mod.paragraphs.map((p) => (
        <p key={p} className={styles.prose}>
          {p}
        </p>
      ))}
      {mod.bullets.length > 0 && (
        <ul className={styles.bulletList}>
          {mod.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {diagram && mod.diagramCaption && (
        <DiagramFigure caption={mod.diagramCaption} compact>
          {diagram}
        </DiagramFigure>
      )}
      <figure className={styles.figureCard}>
        <div className={styles.screenshotFrame}>
          <Image
            src={`${harnessScreenRoot}/whitepaper/${locale}/${mod.figureFile}`}
            width={1440}
            height={900}
            loading="eager"
            alt={mod.figureAlt}
            unoptimized
          />
        </div>
        <figcaption className={styles.figureCaption}>{mod.figureCaption}</figcaption>
      </figure>
      {mod.specCards.length > 0 && (
        <SpecCardsGrid cards={mod.specCards} tight={dualVisual} />
      )}
      {mod.calloutNote && (
        <div className={styles.formulaBox}>
          <span className={styles.formulaLabel}>{mod.calloutNote.label}</span>
          <p className={styles.prose} style={{ marginBottom: 0 }}>
            {mod.calloutNote.text}
          </p>
        </div>
      )}
    </div>
  );
}

function CaseStudyCard({
  item,
  labels,
}: {
  item: CaseStudyBlock;
  labels: {
    bg: string;
    dilemma: string;
    solution: string;
    contract: string;
    takeaway: string;
  };
}) {
  return (
    <article className={styles.caseCard}>
      <div className={styles.caseCardHead}>
        <span className={styles.caseCode}>{item.code}</span>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
        <span className={styles.caseRoleTag}>{item.roleTag}</span>
      </div>

      <p className={styles.caseSection}>
        <strong>{labels.bg}：</strong>
        {item.background}
      </p>

      <div className={styles.caseSection}>
        <strong>{labels.dilemma}：</strong>
        <ul className={styles.caseDilemmas}>
          {item.dilemmas.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>

      <p className={styles.caseSection}>
        <strong>{labels.solution}：</strong>
        {item.harnessSolution}
      </p>

      <div className={styles.caseContractBox}>
        <strong>{labels.contract}：</strong>
        {item.deliverablesContract}
      </div>

      <p className={styles.caseSection}>
        <strong>{labels.takeaway}：</strong>
        {item.takeaway}
      </p>
    </article>
  );
}

export function WhitepaperPage({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const t = (en: string, z: string) => (zh ? z : en);
  const data = getWhitepaperPublicationData(locale);
  const href = (path: string) => localizeHref(path, locale);

  const caseLabels = zh
    ? {
        bg: "业务背景",
        dilemma: "落地困境",
        solution: "Harness 解法",
        contract: "交付契约与边界",
        takeaway: "工程启示",
      }
    : {
        bg: "Context",
        dilemma: "Key Friction",
        solution: "Harness Solution",
        contract: "Contract & Boundary",
        takeaway: "Key Takeaway",
      };

  return (
    <div className={styles.publicationRoot}>
      <nav
        className={styles.floatingUtility}
        aria-label={t("Whitepaper actions", "白皮书操作栏")}
      >
        <Link href={href("/")} className={styles.utilLink}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>SkyMythos.ai</span>
        </Link>
        <ThemeToggle compact />
        <LanguageSwitch compact />
        <span className={styles.utilSep} aria-hidden="true" />
        <button
          type="button"
          className={styles.utilPrintBtn}
          aria-label={t("Print / Export PDF", "打印 / 导出 PDF")}
          onClick={() => window.print()}
        >
          <Printer size={16} aria-hidden="true" />
          <span>{t("Print / Export PDF", "打印 / 导出 PDF")}</span>
        </button>
      </nav>

      <main id="main-content" className={styles.paperStream} data-whitepaper="">
        {/* PAGE 01: COVER */}
        <article id="page-1" className={`${styles.sheet} ${styles.coverSheet}`}>
          <div className={styles.coverMain}>
            <div className={styles.coverBrandRow}>
              <Image
                src="/sites/fusion/brand/logo-mark.svg"
                width={34}
                height={40}
                alt="SkyMythos.ai"
                unoptimized
              />
              <strong>{data.cover.brandLabel}</strong>
            </div>

            <h1 className={styles.coverTitle}>{data.cover.title}</h1>
            <p className={styles.coverSubtitle}>{data.cover.subtitle}</p>
            <p className={styles.coverTagline}>{data.cover.tagline}</p>

            <dl className={styles.coverMetaTable}>
              <div className={styles.coverMetaRow}>
                <dt>{data.cover.publisherLabel}</dt>
                <dd>{data.cover.publisherValue}</dd>
              </div>
              <div className={styles.coverMetaRow}>
                <dt>{data.cover.dateLabel}</dt>
                <dd>{data.cover.dateValue}</dd>
              </div>
              <div className={styles.coverMetaRow}>
                <dt>{data.cover.audienceLabel}</dt>
                <dd>{data.cover.audienceValue}</dd>
              </div>
            </dl>
          </div>

          <footer className={styles.coverFooter}>
            <span>{data.cover.copyright}</span>
            <span className={styles.coverDomainChip}>{data.cover.domainBadge}</span>
          </footer>
        </article>

        {/* PAGE 02: TABLE OF CONTENTS */}
        <article id="page-2" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <div className={styles.sheetBody}>
            <div className={styles.tocTop}>
              <span className={styles.tocEyebrow}>{data.toc.eyebrow}</span>
              <span className={styles.runningPageNum}>02</span>
            </div>
            <h2 className={styles.tocTitle}>{data.toc.title}</h2>

            <div className={styles.tocChapterList}>
              {data.toc.chapters.map((chap) => (
                <div key={chap.chapterNum} className={styles.tocChapterBlock}>
                  <a
                    href={`#page-${chap.page}`}
                    className={styles.tocChapterRow}
                  >
                    <span className={styles.tocChapterLeft}>
                      <span className={styles.tocChapterTag}>{chap.chapterNum}</span>
                      <span className={styles.tocChapterTitle}>{chap.title}</span>
                    </span>
                    <span className={styles.tocPageNum}>
                      {String(chap.page).padStart(2, "0")}
                    </span>
                  </a>

                  <div className={styles.tocSubList}>
                    {chap.items.map((sub) => (
                      <a
                        key={sub.label}
                        href={`#page-${sub.page}`}
                        className={styles.tocSubRow}
                      >
                        <span>{sub.label}</span>
                        <span className={styles.tocLeader} aria-hidden="true" />
                        <span className={styles.tocSubPage}>
                          {String(sub.page).padStart(2, "0")}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.tocReadingGuide}>
              <h3 className={styles.tocReadingGuideTitle}>
                {data.toc.readingGuideTitle}
              </h3>
              <div className={styles.tocReadingGrid}>
                {data.toc.readingPaths.map((rp) => (
                  <div key={rp.role} className={styles.tocReadingCard}>
                    <strong>{rp.role}</strong>
                    <span className={styles.tocReadingFocus}>{rp.focusPages}</span>
                    <p>{rp.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SheetFooter copyright={data.cover.copyright} page={2} />
        </article>

        {/* PAGE 03: CHAPTER 01 PART I (EVOLUTION & FORMULA) */}
        <article id="page-3" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter1.headerLabel} page={3} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter1.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter1.sec1Intro}</p>
            <PubTable table={data.chapter1.evolutionTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter1.sec2Title}
            </h2>
            {data.chapter1.sec2Paragraphs.map((p) => (
              <p key={p} className={styles.prose}>
                {p}
              </p>
            ))}

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>{data.chapter1.formulaLabel}</span>
              <p className={styles.formulaText}>{data.chapter1.formulaText}</p>
            </div>

            <ul className={styles.breakdownList}>
              {data.chapter1.formulaBreakdown.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}：</strong>
                  {item.desc}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footnoteArea}>
            {data.chapter1.page3Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={3} />
        </article>

        {/* PAGE 04: CHAPTER 01 PART II (SIX BOTTLENECKS & WHY FULL STACK) */}
        <article id="page-4" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter1.headerLabel} page={4} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter1.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter1.sec3Intro}</p>
            <PubTable table={data.chapter1.bottlenecksTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter1.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter1.sec4Intro}</p>
            <SpecCardsGrid cards={data.chapter1.fullStackContrastBoxes} columns={3} />

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>
                {t("KEY ARCHITECTURAL TAKEAWAY", "全栈架构关键结论")}
              </span>
              <p className={styles.prose} style={{ marginBottom: 0 }}>
                {data.chapter1.sec4Takeaway}
              </p>
            </div>
          </div>

          <div className={styles.footnoteArea}>
            {data.chapter1.page4Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={4} />
        </article>

        {/* PAGE 05: CHAPTER 02 PART I (PORTFOLIO, CLOSED LOOP & PRINCIPLES) */}
        <article id="page-5" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter2.headerLabel} page={5} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter2.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter2.sec1Intro}</p>
            <PubTable table={data.chapter2.portfolioTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter2.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter2.sec2Intro}</p>

            <DiagramFigure caption={data.chapter2.closedLoopCaption} compact>
              <HarnessClosedLoopDiagram locale={locale} />
            </DiagramFigure>

            <ol className={styles.principlesList}>
              {data.chapter2.principles.map((p) => (
                <li key={p.num}>
                  <span className={styles.principleNum}>{p.num}</span>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <SheetFooter copyright={data.cover.copyright} page={5} />
        </article>

        {/* PAGE 06: CHAPTER 02 PART II (4-LAYER DOMAIN MODEL & 5 STATES) */}
        <article id="page-6" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter2.headerLabel} page={6} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter2.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter2.sec3Intro}</p>

            <DiagramFigure caption={data.chapter2.domainDiagramCaption} compact>
              <DomainModelDiagram locale={locale} />
            </DiagramFigure>

            <SpecCardsGrid cards={data.chapter2.domainLayers} tight />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter2.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter2.sec4Intro}</p>
            <PubTable table={data.chapter2.fiveStatesTable} />
          </div>

          <div className={styles.footnoteArea}>
            {data.chapter2.page6Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={6} />
        </article>

        {/* PAGE 07: CHAPTER 03 PART I (SOLIR ARCHITECTURE & CLEF PROTOCOL) */}
        <article id="page-7" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter3.headerLabel} page={7} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter3.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter3.sec1Intro}</p>

            <DiagramFigure caption={data.chapter3.archDiagramCaption} compact>
              <SolirArchitectureDiagram locale={locale} />
            </DiagramFigure>

            <PubTable table={data.chapter3.topologyTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter3.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter3.sec2Intro}</p>
            <SpecCardsGrid cards={data.chapter3.clefSpecCards} tight />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={7} />
        </article>

        {/* PAGE 08: CHAPTER 03 PART II (SOLIR SANDBOX, INVARIANTS & TLA+) */}
        <article id="page-8" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter3.headerLabel} page={8} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter3.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter3.sec3Intro}</p>

            <DiagramFigure caption={data.chapter3.sandboxDiagramCaption} compact>
              <SolirSandboxApprovalDiagram locale={locale} />
            </DiagramFigure>

            <SpecCardsGrid cards={data.chapter3.sandboxPillars} columns={3} tight />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter3.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter3.sec4Intro}</p>
            <PubTable table={data.chapter3.invariantsTable} />
          </div>

          <div className={styles.footnoteArea}>
            {data.chapter3.page8Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={8} />
        </article>

        {/* PAGE 09: CHAPTER 04 PART I (AI-GATEWAY ARCHITECTURE & PROTOCOLS) */}
        <article id="page-9" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter4.headerLabel} page={9} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter4.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter4.sec1Intro}</p>

            <DiagramFigure caption={data.chapter4.gatewayDiagramCaption} compact>
              <LyraGatewayArchitectureDiagram locale={locale} />
            </DiagramFigure>

            <PubTable table={data.chapter4.componentsTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter4.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter4.sec2Intro}</p>
            <SpecCardsGrid cards={data.chapter4.protocolCards} tight />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={9} />
        </article>

        {/* PAGE 10: CHAPTER 04 PART II (LYRA ENGINE & SYNCHRONOUS SETTLEMENT) */}
        <article id="page-10" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter4.headerLabel} page={10} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter4.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter4.sec3Intro}</p>

            <DiagramFigure caption={data.chapter4.lyraDiagramCaption} compact>
              <LyraOrchestrationFlowDiagram locale={locale} />
            </DiagramFigure>

            <SpecCardsGrid cards={data.chapter4.lyraModes} tight />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter4.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter4.sec4Intro}</p>
            <PubTable table={data.chapter4.settlementTable} />

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>
                {data.chapter4.outboxNoticeLabel}
              </span>
              <p className={styles.prose} style={{ marginBottom: 0 }}>
                {data.chapter4.outboxNoticeText}
              </p>
            </div>
          </div>

          <SheetFooter copyright={data.cover.copyright} page={10} />
        </article>

        {/* PAGE 11: CHAPTER 05 MODULE 01 (SKYBOT PROJECT WORKSPACE) */}
        <article id="page-11" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={11} />
          <div className={styles.sheetBody}>
            <ModuleShowcase mod={data.chapter5.modules[0]} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={11} />
        </article>

        {/* PAGE 12: CHAPTER 05 MODULE 02 (TASKS & FLOWS) */}
        <article id="page-12" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={12} />
          <div className={styles.sheetBody}>
            <ModuleShowcase
              mod={data.chapter5.modules[1]}
              locale={locale}
              diagram={<EngineeringFlowDiagram locale={locale} />}
            />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={12} />
        </article>

        {/* PAGE 13: CHAPTER 05 MODULE 03 (AUTOPILOT) */}
        <article id="page-13" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={13} />
          <div className={styles.sheetBody}>
            <ModuleShowcase mod={data.chapter5.modules[2]} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={13} />
        </article>

        {/* PAGE 14: CHAPTER 05 MODULE 04 (AI EMPLOYEES) */}
        <article id="page-14" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={14} />
          <div className={styles.sheetBody}>
            <ModuleShowcase mod={data.chapter5.modules[3]} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={14} />
        </article>

        {/* PAGE 15: CHAPTER 05 MODULE 05 (ENTERPRISE KNOWLEDGE) */}
        <article id="page-15" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={15} />
          <div className={styles.sheetBody}>
            <ModuleShowcase
              mod={data.chapter5.modules[4]}
              locale={locale}
              diagram={<KnowledgeLifecycleDiagram locale={locale} />}
            />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={15} />
        </article>

        {/* PAGE 16: CHAPTER 05 MODULE 06 (VAULT & INBOX) */}
        <article id="page-16" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={16} />
          <div className={styles.sheetBody}>
            <ModuleShowcase mod={data.chapter5.modules[5]} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={16} />
        </article>

        {/* PAGE 17: CHAPTER 06 PART I (CLOUD-NATIVE ARCH & 4 SECURITY DEFENSES) */}
        <article id="page-17" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter6.headerLabel} page={17} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter6.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter6.sec1Intro}</p>

            <DiagramFigure caption={data.chapter6.archDiagramCaption} compact>
              <SystemArchitectureDiagram locale={locale} />
            </DiagramFigure>

            <PubTable table={data.chapter6.layersTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter6.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter6.sec2Intro}</p>
            <PubTable table={data.chapter6.securityTable} />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={17} />
        </article>

        {/* PAGE 18: CHAPTER 06 PART II (5 IM CHANNELS & GOVERNANCE RULES) */}
        <article id="page-18" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter6.headerLabel} page={18} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter6.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter6.sec3Intro}</p>

            <DiagramFigure caption={data.chapter6.imDiagramCaption} compact>
              <IMIntegrationDiagram locale={locale} />
            </DiagramFigure>

            <PubTable table={data.chapter6.imMatrixTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter6.sec4Title}
            </h2>
            <SpecCardsGrid cards={data.chapter6.imRules} tight />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={18} />
        </article>

        {/* PAGE 19: CHAPTER 06 PART III (OBSERVABILITY, COMPARISON & BOUNDARIES) */}
        <article id="page-19" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter6.headerLabel} page={19} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter6.sec5Title}</h2>
            <p className={styles.prose}>{data.chapter6.sec5Intro}</p>
            <PubTable table={data.chapter6.observabilityTable} />
            <SpecCardsGrid cards={data.chapter6.diagnosticSignals} columns={3} tight />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter6.sec6Title}
            </h2>
            <PubTable table={data.chapter6.comparisonTable} />
            <SpecCardsGrid cards={data.chapter6.boundaries} columns={3} tight />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={19} />
        </article>

        {/* PAGE 20: CHAPTER 07 PART I (8 ROLES MATRIX & CASE 01) */}
        <article id="page-20" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter7.headerLabel} page={20} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter7.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter7.sec1Intro}</p>
            <PubTable table={data.chapter7.rolesTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter7.sec2Title}
            </h2>
            <CaseStudyCard item={data.chapter7.cases[0]} labels={caseLabels} />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={20} />
        </article>

        {/* PAGE 21: CHAPTER 07 PART II (CASES 02 & 03) */}
        <article id="page-21" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter7.headerLabel} page={21} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter7.sec3Title}</h2>
            <div className={styles.caseStack}>
              <CaseStudyCard item={data.chapter7.cases[1]} labels={caseLabels} />
              <CaseStudyCard item={data.chapter7.cases[2]} labels={caseLabels} />
            </div>
          </div>

          <SheetFooter copyright={data.cover.copyright} page={21} />
        </article>

        {/* PAGE 22: CHAPTER 07 PART III (CASES 04, 05 & 06) */}
        <article id="page-22" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter7.headerLabel} page={22} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter7.sec4Title}</h2>
            <div className={styles.caseStack}>
              <CaseStudyCard item={data.chapter7.cases[3]} labels={caseLabels} />
              <CaseStudyCard item={data.chapter7.cases[4]} labels={caseLabels} />
              <CaseStudyCard item={data.chapter7.cases[5]} labels={caseLabels} />
            </div>
          </div>

          <SheetFooter copyright={data.cover.copyright} page={22} />
        </article>

        {/* PAGE 23: CHAPTER 08 (ONBOARDING PREP, EGRESS WARNING, 6 POC GATES & ROADMAP) */}
        <article id="page-23" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter8.headerLabel} page={23} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter8.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter8.sec1Intro}</p>
            <PubTable table={data.chapter8.prepTable} />

            <div className={styles.warningBox}>
              <span className={styles.warningLabel}>
                {data.chapter8.egressWarningTitle}
              </span>
              <p className={styles.warningText}>{data.chapter8.egressWarningText}</p>
              <ul className={styles.warningChecklist}>
                {data.chapter8.egressChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter8.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter8.sec2Intro}</p>

            <div className={styles.pocGrid}>
              {data.chapter8.pocSteps.map((c) => (
                <div key={c.num} className={styles.pocCard}>
                  <span className={styles.pocNum}>GATE {c.num}</span>
                  <h4>{c.title}</h4>
                  <p>{c.standard}</p>
                  <div className={styles.pocEvidence}>{c.evidence}</div>
                </div>
              ))}
            </div>

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter8.sec3Title}
            </h2>
            <PubTable table={data.chapter8.roadmapTable} />
          </div>

          <SheetFooter copyright={data.cover.copyright} page={23} />
        </article>

        {/* PAGE 24: CLOSING & COLOPHON */}
        <article id="page-24" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.closing.headerLabel} page={24} />

          <div className={styles.sheetBody}>
            <p className={styles.tocEyebrow}>{data.closing.eyebrow}</p>
            <h2 className={styles.tocTitle}>{data.closing.title}</h2>

            {data.closing.paragraphs.map((p) => (
              <p key={p} className={styles.prose}>
                {p}
              </p>
            ))}

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>
                {t("CORE CONVICTION", "核心信念")}
              </span>
              <p className={styles.formulaText}>{data.closing.manifestoBox}</p>
            </div>

            <div className={styles.colophonCard}>
              <div className={styles.colophonLeft}>
                <h3>{data.closing.ctaHeading}</h3>
                <p>{data.closing.ctaLead}</p>
                <div className={styles.colophonActions}>
                  <Link
                    href={href("/poc?enquiry=enterprise")}
                    className={styles.colophonBtnPrimary}
                  >
                    <span>{data.closing.ctaPrimary}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <Link
                    href={href("/docs")}
                    className={styles.colophonBtnSecondary}
                  >
                    <BookOpen size={13} aria-hidden="true" />
                    <span>{data.closing.ctaDocs}</span>
                  </Link>
                  <Link
                    href={href("/security")}
                    className={styles.colophonBtnSecondary}
                  >
                    <span>{data.closing.ctaSecurity}</span>
                  </Link>
                </div>
              </div>

              <dl className={styles.contactList}>
                {data.closing.contacts.map((c) => (
                  <div key={c.label} className={styles.contactRow}>
                    <dt>{c.label}</dt>
                    <dd>
                      {c.href ? (
                        c.href.startsWith("/") ? (
                          <Link href={c.href}>{c.value}</Link>
                        ) : (
                          <a
                            href={c.href}
                            target={c.href.startsWith("http") ? "_blank" : undefined}
                            rel={
                              c.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                          >
                            {c.value}
                          </a>
                        )
                      ) : (
                        c.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={styles.backNote}>{data.closing.backNote}</div>
          </div>

          <SheetFooter copyright={data.cover.copyright} page={24} />
        </article>
      </main>
    </div>
  );
}
