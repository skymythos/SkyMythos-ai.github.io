"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Network, Printer } from "lucide-react";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  LyraGatewayArchitectureDiagram,
  LyraOrchestrationFlowDiagram,
} from "@/components/docs/diagrams";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  getLyraWhitepaperData,
  LYRA_WHITEPAPER_TOTAL_PAGES,
  type LyraConsoleFigureBlock,
} from "./lyra-whitepaper-data";
import type {
  CaseStudyBlock,
  PublicationTable,
  SpecCardItem,
} from "./whitepaper-publication-types";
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
        {String(page).padStart(2, "0")} / {LYRA_WHITEPAPER_TOTAL_PAGES}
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

function ConsoleFigureSection({
  block,
  locale,
}: {
  block: LyraConsoleFigureBlock;
  locale: Locale;
}) {
  return (
    <div>
      {block.title && (
        <p className={styles.moduleSubtitle} style={{ marginTop: 6 }}>
          {block.title}
        </p>
      )}
      {block.paragraphs.map((p) => (
        <p key={p} className={styles.prose}>
          {p}
        </p>
      ))}
      <figure className={styles.figureCard}>
        <div className={styles.screenshotFrame}>
          <Image
            src={`/sites/fusion/lyra-whitepaper/${locale}/${block.figureFile}`}
            width={1440}
            height={900}
            loading="eager"
            alt={block.figureAlt}
            unoptimized
          />
        </div>
        <figcaption className={styles.figureCaption}>{block.figureCaption}</figcaption>
      </figure>
      {block.specCards.length > 0 && (
        <SpecCardsGrid cards={block.specCards} tight />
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

export function LyraWhitepaperPage({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const t = (en: string, z: string) => (zh ? z : en);
  const data = getLyraWhitepaperData(locale);
  const href = (path: string) => localizeHref(path, locale);

  const caseLabels = zh
    ? {
        bg: "业务背景",
        dilemma: "落地困境",
        solution: "Lyra Gateway 解法",
        contract: "交付成效与边界",
        takeaway: "产品启示",
      }
    : {
        bg: "Context",
        dilemma: "Key Friction",
        solution: "Lyra Gateway Solution",
        contract: "Outcomes & Scope",
        takeaway: "Key Takeaway",
      };

  return (
    <div className={`${styles.publicationRoot} ${styles.lyraTheme}`}>
      <nav
        className={styles.floatingUtility}
        aria-label={t("Lyra Gateway whitepaper actions", "Lyra Gateway 白皮书操作栏")}
      >
        <Link href={href("/ai-gateway")} className={styles.utilLink}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Lyra Gateway</span>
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
              <Network size={28} color="#6d28d9" strokeWidth={2.2} aria-hidden="true" />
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
                  <a href={`#page-${chap.page}`} className={styles.tocChapterRow}>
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

        {/* PAGE 03: CHAPTER 01 PART I (PROBLEMS, EQUATION & 5 PRINCIPLES) */}
        <article id="page-3" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter1.headerLabel} page={3} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter1.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter1.sec1Intro}</p>
            <PubTable table={data.chapter1.chaosTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter1.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter1.sec2Intro}</p>

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>
                {data.chapter1.positioningFormulaLabel}
              </span>
              <p className={styles.formulaText}>
                {data.chapter1.positioningFormulaText}
              </p>
            </div>

            <ol className={styles.principlesList}>
              {data.chapter1.principles.map((p) => (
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
          <div className={styles.footnoteArea}>
            {data.chapter1.page3Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={3} />
        </article>

        {/* PAGE 04: CHAPTER 01 PART II (COMPARISON & OVERVIEW CONSOLE) */}
        <article id="page-4" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter1.headerLabel} page={4} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter1.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter1.sec3Intro}</p>
            <PubTable table={data.chapter1.comparisonTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter1.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter1.sec4Intro}</p>
            <ConsoleFigureSection block={data.chapter1.overviewFigure} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={4} />
        </article>

        {/* PAGE 05: CHAPTER 02 PART I (PRODUCT ARCHITECTURE & IT TRUST PRINCIPLES) */}
        <article id="page-5" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter2.headerLabel} page={5} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter2.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter2.sec1Intro}</p>

            <DiagramFigure caption={data.chapter2.archDiagramCaption} compact>
              <LyraGatewayArchitectureDiagram locale={locale} />
            </DiagramFigure>

            <PubTable table={data.chapter2.componentsTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter2.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter2.sec2Intro}</p>
            <SpecCardsGrid cards={data.chapter2.trustCards} tight />
          </div>
          <div className={styles.footnoteArea}>
            {data.chapter2.page5Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={5} />
        </article>

        {/* PAGE 06: CHAPTER 02 PART II (VENDOR MATRIX & PROCUREMENT LEDGER) */}
        <article id="page-6" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter2.headerLabel} page={6} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter2.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter2.sec3Intro}</p>
            <PubTable table={data.chapter2.providersTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter2.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter2.sec4Intro}</p>
            <ConsoleFigureSection block={data.chapter2.providersFigure} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={6} />
        </article>

        {/* PAGE 07: CHAPTER 03 PART I (CROSS-PROTOCOL FREEDOM & MODEL CATALOG) */}
        <article id="page-7" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter3.headerLabel} page={7} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter3.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter3.sec1Intro}</p>
            <PubTable table={data.chapter3.translationTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter3.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter3.sec2Intro}</p>
            <PubTable table={data.chapter3.catalogTable} />
          </div>
          <div className={styles.footnoteArea}>
            {data.chapter3.page7Footnotes.map((fn) => (
              <p key={fn}>{fn}</p>
            ))}
          </div>
          <SheetFooter copyright={data.cover.copyright} page={7} />
        </article>

        {/* PAGE 08: CHAPTER 03 PART II (TTL CACHE TIERS & CATALOG SCREENSHOT) */}
        <article id="page-8" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter3.headerLabel} page={8} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter3.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter3.sec3Intro}</p>
            <SpecCardsGrid cards={data.chapter3.cacheTierCards} tight />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter3.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter3.sec4Intro}</p>
            <ConsoleFigureSection block={data.chapter3.catalogFigure} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={8} />
        </article>

        {/* PAGE 09: CHAPTER 04 PART I (LYRA ORCHESTRATION & MODES) */}
        <article id="page-9" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter4.headerLabel} page={9} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter4.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter4.sec1Intro}</p>

            <DiagramFigure caption={data.chapter4.lyraDiagramCaption} compact>
              <LyraOrchestrationFlowDiagram locale={locale} />
            </DiagramFigure>

            <PubTable table={data.chapter4.orchestrationBenefitsTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter4.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter4.sec2Intro}</p>
            <SpecCardsGrid cards={data.chapter4.modesCards} tight />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={9} />
        </article>

        {/* PAGE 10: CHAPTER 04 PART II (COST TRANSPARENCY & EXECUTION DETAIL) */}
        <article id="page-10" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter4.headerLabel} page={10} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter4.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter4.sec3Intro}</p>

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>
                {data.chapter4.outboxNoticeLabel}
              </span>
              <p className={styles.prose} style={{ marginBottom: 0 }}>
                {data.chapter4.outboxNoticeText}
              </p>
            </div>

            <SpecCardsGrid cards={data.chapter4.outboxSpecs} tight />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter4.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter4.sec4Intro}</p>
            <ConsoleFigureSection block={data.chapter4.lyraFigure} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={10} />
        </article>

        {/* PAGE 11: CHAPTER 05 PART I (SYNC SETTLEMENT & API KEYS QUOTAS) */}
        <article id="page-11" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={11} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter5.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter5.sec1Intro}</p>
            <PubTable table={data.chapter5.settlementTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter5.sec2Title}
            </h2>
            <p className={styles.prose}>{data.chapter5.sec2Intro}</p>
            <ConsoleFigureSection block={data.chapter5.keysFigure} locale={locale} />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={11} />
        </article>

        {/* PAGE 12: CHAPTER 05 PART II (BILLING REPORTS & ENTERPRISE SSO SYNERGY) */}
        <article id="page-12" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter5.headerLabel} page={12} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter5.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter5.sec3Intro}</p>
            <ConsoleFigureSection block={data.chapter5.billingFigure} locale={locale} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter5.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter5.sec4Intro}</p>
            <PubTable table={data.chapter5.tokenIsolationTable} />
            <SpecCardsGrid cards={data.chapter5.oidcCards} tight />
          </div>
          <SheetFooter copyright={data.cover.copyright} page={12} />
        </article>

        {/* PAGE 13: CHAPTER 06 PART I (ENTERPRISE CASES 01 & 02) */}
        <article id="page-13" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter6.headerLabel} page={13} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter6.sec1Title}</h2>
            <p className={styles.prose}>{data.chapter6.sec1Intro}</p>
            <div className={styles.caseStack}>
              <CaseStudyCard item={data.chapter6.cases[0]} labels={caseLabels} />
              <CaseStudyCard item={data.chapter6.cases[1]} labels={caseLabels} />
            </div>
          </div>
          <SheetFooter copyright={data.cover.copyright} page={13} />
        </article>

        {/* PAGE 14: CHAPTER 06 PART II (ENTERPRISE CASES 03 & 04) */}
        <article id="page-14" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter6.headerLabel} page={14} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter6.sec2Title}</h2>
            <p className={styles.prose}>{data.chapter6.sec2Intro}</p>
            <div className={styles.caseStack}>
              <CaseStudyCard item={data.chapter6.cases[2]} labels={caseLabels} />
              <CaseStudyCard item={data.chapter6.cases[3]} labels={caseLabels} />
            </div>
          </div>
          <SheetFooter copyright={data.cover.copyright} page={14} />
        </article>

        {/* PAGE 15: CHAPTER 06 PART III (DEPLOYMENT OPTIONS, ROADMAP & ACCEPTANCE GATES) */}
        <article id="page-15" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.chapter6.headerLabel} page={15} />
          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.chapter6.sec3Title}</h2>
            <p className={styles.prose}>{data.chapter6.sec3Intro}</p>
            <PubTable table={data.chapter6.deploymentOptionsTable} />
            <PubTable table={data.chapter6.roadmapTable} />

            <h2 className={`${styles.secHeading} ${styles.secHeadingSpaced}`}>
              {data.chapter6.sec4Title}
            </h2>
            <p className={styles.prose}>{data.chapter6.sec4Intro}</p>
            <div className={styles.pocGrid}>
              {data.chapter6.pocSteps.map((c) => (
                <div key={c.num} className={styles.pocCard}>
                  <span className={styles.pocNum}>GATE {c.num}</span>
                  <h4>{c.title}</h4>
                  <p>{c.standard}</p>
                  <div className={styles.pocEvidence}>{c.evidence}</div>
                </div>
              ))}
            </div>
          </div>
          <SheetFooter copyright={data.cover.copyright} page={15} />
        </article>

        {/* PAGE 16: CLOSING, THREE HONEST BOUNDARIES & COLOPHON */}
        <article id="page-16" className={`${styles.sheet} ${styles.sheetInterior}`}>
          <SheetHeader label={data.closing.headerLabel} page={16} />

          <div className={styles.sheetBody}>
            <h2 className={styles.secHeading}>{data.closing.sec5Title}</h2>
            <SpecCardsGrid cards={data.closing.boundaries} columns={3} tight />

            <p className={styles.tocEyebrow} style={{ marginTop: 22 }}>
              {data.closing.eyebrow}
            </p>
            <h2 className={styles.tocTitle}>{data.closing.title}</h2>

            {data.closing.paragraphs.map((p) => (
              <p key={p} className={styles.prose}>
                {p}
              </p>
            ))}

            <div className={styles.formulaBox}>
              <span className={styles.formulaLabel}>
                {t("PRODUCT CONVICTION", "产品核心信念")}
              </span>
              <p className={styles.formulaText}>{data.closing.manifestoBox}</p>
            </div>

            <div className={styles.colophonCard}>
              <div className={styles.colophonLeft}>
                <h3>{data.closing.ctaHeading}</h3>
                <p>{data.closing.ctaLead}</p>
                <div className={styles.colophonActions}>
                  <Link
                    href={href("/poc?enquiry=ai-gateway")}
                    className={styles.colophonBtnPrimary}
                  >
                    <span>{data.closing.ctaPrimary}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <Link href={href("/docs/lyra")} className={styles.colophonBtnSecondary}>
                    <BookOpen size={13} aria-hidden="true" />
                    <span>{data.closing.ctaDocs}</span>
                  </Link>
                  <Link href={href("/whitepaper")} className={styles.colophonBtnSecondary}>
                    <span>{data.closing.ctaFullWhitepaper}</span>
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

          <SheetFooter copyright={data.cover.copyright} page={16} />
        </article>
      </main>
    </div>
  );
}
