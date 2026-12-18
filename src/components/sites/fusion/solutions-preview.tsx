"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getRoleSolutions, type RoleScenario, type RoleSlug } from "./solutions-data";
import site from "./site.module.css";
import styles from "./solutions.module.css";

type RoleStory = { title: string; description: string };

const stories: Record<Locale, Record<RoleSlug, RoleStory>> = {
  zh: {
    product: {
      title: "评审前找出遗漏的需求",
      description: "成员调岗后，原来的文件还能打开吗？Harness 对照权限规范和需求文档，列出这类容易漏掉的情况。产品和研发带着同一份清单开会，逐项敲定规则。",
    },
    engineering: {
      title: "让跨模块的代码改动更容易审阅",
      description: "一个接口变了，哪些调用方也得改？Harness 根据需求和仓库规范，在隔离环境里准备代码改动，附上验证记录。工程师可以从具体差异入手，决定是否合并。",
    },
    operations: {
      title: "把分散的声音带进产品周会",
      description: "工单、社群和问卷里，客户可能在用不同的说法描述同一个问题。Harness 把相似反馈归在一起，整理成周报。团队可以点回原话，判断哪些问题值得先解决。",
    },
    sales: {
      title: "看清标书里的每一项要求",
      description: "收到招标文件后，Harness 把评分点和资格要求逐项列出，对照产品资料起草技术应答。售前同事可以集中核实承诺，和销售一起确认最终报价。",
    },
    finance: {
      title: "月末对账，从差异开始查起",
      description: "渠道结算单和内部台账对不上时，Harness 按订单逐笔核对，把存疑的记录单独列成一张表。财务主管据此复核原始凭证，决定如何调账。",
    },
    legal: {
      title: "让合同里的例外条款更醒目",
      description: "合作方发来的合同里，哪些约定偏离了公司范本？Harness 按审查指引标出差异，附上修订建议。法务可以把时间留给真正需要谈判的条款。",
    },
    hr: {
      title: "调岗手续，按合同和制度逐项核对",
      description: "准备调岗材料时，Harness 对照员工合同和最新手册，起草调岗确认书，列出待办手续。人事和法务核准后，再与员工沟通。",
    },
    "it-admin": {
      title: "团队变动后，及时复查访问权限",
      description: "同事转组了，还能查看哪些项目资料？Harness 把成员变动、知识库授权和工具调用记录放到一起，生成一份复查清单，由管理员确认哪些权限需要收回。",
    },
  },
  en: {
    product: {
      title: "Catch missing requirements before the review",
      description: "Can people still open old files when they change teams? Harness compares the spec with access policies to flag cases like this. Product and engineering bring the same checklist to the meeting and agree on the rules.",
    },
    engineering: {
      title: "Review changes across modules",
      description: "When an API changes, which callers need updates? Harness prepares a patch in an isolated environment and records the checks it ran. Engineers review the diff and decide whether to merge.",
    },
    operations: {
      title: "Bring customer voices to the weekly review",
      description: "A ticket and a survey comment may describe the same issue. Harness groups related reports in a weekly brief and links to the original words, so teams can decide what to tackle first.",
    },
    sales: {
      title: "Cover every requirement in a bid",
      description: "Harness matches the buyer’s scoring criteria with your product materials and drafts a technical response. Sales engineers check each commitment before the sales lead signs off on pricing.",
    },
    finance: {
      title: "Start month-end close with the exceptions",
      description: "Harness matches partner statements against internal orders and lists the entries that differ. Finance leads can check the source records and decide which adjustments to make.",
    },
    legal: {
      title: "See where a contract departs from your terms",
      description: "Harness compares a partner’s draft with the company template and suggests revisions. Counsel can focus on the clauses that need negotiation.",
    },
    hr: {
      title: "Prepare a transfer with the right paperwork",
      description: "Harness checks the employee’s contract against the current handbook and drafts a transfer letter and checklist. HR and legal review the terms before talking with the employee.",
    },
    "it-admin": {
      title: "Revisit permissions when people change teams",
      description: "Harness compares team changes with knowledge permissions and tool activity. IT administrators get a list of access rights to check and decide which ones to revoke.",
    },
  },
};

export function RoleWorkSample({
  roleName,
  scenario,
  locale,
  heading: Heading = "h3",
}: {
  roleName: string;
  scenario: RoleScenario;
  locale: Locale;
  heading?: "h2" | "h3";
}) {
  const zh = locale === "zh";
  return (
    <article className={styles.previewPaper}>
      <div className={styles.paperHeader}>
        <strong>Harness <span aria-hidden="true">/</span> {roleName}</strong>
        <span>{zh ? "工作示例" : "Work sample"}</span>
      </div>
      <div className={styles.paperBody}>
        <p className={styles.paperTag}>{scenario.label}</p>
        <Heading>{scenario.deliverableTitle}</Heading>
        <ul className={styles.paperPoints}>
          {scenario.deliverablePoints.slice(0, 3).map((point) => <li key={point}>{point}</li>)}
        </ul>
        <div className={styles.paperSources}>
          <span>{zh ? "参考资料" : "Sources"}</span>
          <p>{scenario.sources.join(" · ")}</p>
        </div>
      </div>
    </article>
  );
}

export function RoleSolutionsPreview({ locale = "en" }: { locale?: Locale }) {
  const solutions = [...getRoleSolutions(locale)].sort((a, b) => Number(b.slug === "product") - Number(a.slug === "product"));
  const [selectedSlug, setSelectedSlug] = useState<RoleSlug>("product");
  const tabRefs = useRef<Partial<Record<RoleSlug, HTMLButtonElement | null>>>({});
  const tabsWrapRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;

  useEffect(() => {
    const wrap = tabsWrapRef.current;
    const tab = tabRefs.current[selectedSlug];
    if (!wrap || !tab) return;
    const bounds = wrap.getBoundingClientRect();
    const tabBounds = tab.getBoundingClientRect();
    if (tabBounds.left < bounds.left) wrap.scrollLeft -= bounds.left - tabBounds.left + 12;
    else if (tabBounds.right > bounds.right) wrap.scrollLeft += tabBounds.right - bounds.right + 12;
  }, [selectedSlug, locale]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % solutions.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + solutions.length) % solutions.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = solutions.length - 1;
    else return;
    event.preventDefault();
    const slug = solutions[next].slug;
    setSelectedSlug(slug);
    tabRefs.current[slug]?.focus({ preventScroll: true });
  }

  return (
    <section className={styles.previewSection} id="solutions" aria-labelledby={`${id}-heading`}>
      <div className={site.container}>
        <div className={styles.previewNavHeading}>
          <h2 id={`${id}-heading`}>{text("团队应用场景", "Teams at work")}</h2>
          <Link href={localizeHref("/solutions", locale)} className={styles.previewLink}>
            {text("查看全部岗位", "View all roles")} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div ref={tabsWrapRef} className={styles.roleTabsWrap}>
          <div className={styles.roleTabs} role="tablist" aria-label={text("按岗位切换解决方案", "Switch role solutions")}>
            {solutions.map((role, index) => (
              <button
                key={role.slug}
                ref={(element) => { tabRefs.current[role.slug] = element; }}
                type="button"
                role="tab"
                id={`${id}-tab-${role.slug}`}
                aria-controls={`${id}-panel-${role.slug}`}
                aria-selected={role.slug === selectedSlug}
                tabIndex={role.slug === selectedSlug ? 0 : -1}
                onClick={() => setSelectedSlug(role.slug)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {role.shortLabel}
              </button>
            ))}
          </div>
        </div>
        {solutions.map((role) => {
          const selected = role.slug === selectedSlug;
          const story = stories[locale][role.slug];
          const deliverable = role.subgroups[0]?.scenarios[0];
          return (
            <div
              key={role.slug}
              id={`${id}-panel-${role.slug}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${role.slug}`}
              tabIndex={0}
              hidden={!selected}
              className={styles.previewStage}
            >
              {selected && <>
                <div className={styles.previewCanvas}>
                  {deliverable && <RoleWorkSample roleName={role.name} scenario={deliverable} locale={locale} />}
                </div>
                <div className={styles.previewCopy}>
                  <div className={styles.previewText}>
                    <h3>{story.title}</h3>
                    <p className={styles.previewSummary}>{story.description}</p>
                    <Link href={localizeHref(`/solutions/${role.slug}`, locale)} className={styles.previewLink}>
                      {text(`了解${role.name}方案`, `Explore ${role.name}`)} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
