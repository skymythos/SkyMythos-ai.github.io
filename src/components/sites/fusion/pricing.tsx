import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Clock3,
  Cpu,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
  X,
  type LucideIcon,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  getPricingCopy,
  type ComparisonCell,
  type ComparisonGroup,
} from "./pricing-data";
import { SiteShell } from "./site-shell";
import home from "./home.module.css";
import site from "./site.module.css";
import styles from "./pricing.module.css";

const comparisonGroupIcons: Record<ComparisonGroup["id"], LucideIcon> = {
  delivery: Layers3,
  suite: Bot,
  connectivity: Cpu,
  governance: ShieldCheck,
};

export function PricingOverview({ locale = "en" }: { locale?: Locale }) {
  const copy = getPricingCopy(locale).overview;
  return (
    <section
      className={`${site.container} ${styles.overview}`}
      aria-labelledby="pricing-overview-title"
    >
      <div className={styles.overviewLead}>
        <p className={home.eyebrow}>{locale === "zh" ? "定价与部署" : "Pricing and deployment"}</p>
        <h2 id="pricing-overview-title">
          {copy.titleLine1}
          <br />
          {copy.titleLine2}
        </h2>
        <Link href={localizeHref("/pricing", locale)} className={site.textLink}>
          {copy.linkLabel} <ArrowRight size={15} />
        </Link>
      </div>
      <dl className={styles.overviewOptions}>
        {copy.items.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.basis}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ChecklistRow({
  label,
  included,
}: {
  label: string;
  included: boolean;
}) {
  return (
    <li className={included ? styles.itemIncluded : styles.itemMuted}>
      {included ? (
        <Check size={16} className={styles.checkIcon} aria-hidden="true" />
      ) : (
        <X size={16} className={styles.crossIcon} aria-hidden="true" />
      )}
      <span>{label}</span>
    </li>
  );
}

function ComparisonCellView({ cell }: { cell: ComparisonCell }) {
  const icon =
    cell.status === "included" ? (
      <Check size={15} className={styles.checkIcon} aria-hidden="true" />
    ) : cell.status === "excluded" ? (
      <X size={15} className={styles.crossIcon} aria-hidden="true" />
    ) : cell.status === "incoming" ? (
      <Clock3 size={15} className={styles.incomingIcon} aria-hidden="true" />
    ) : (
      <SlidersHorizontal size={15} className={styles.customIcon} aria-hidden="true" />
    );

  return (
    <div
      className={`${styles.cellInner} ${
        cell.status === "excluded" ? styles.cellExcluded : styles.cellActive
      }`}
    >
      {icon}
      <span>{cell.text}</span>
    </div>
  );
}

export function PricingPage({ locale = "en" }: { locale?: Locale }) {
  const copy = getPricingCopy(locale);

  const tableStyle = {
    "--label-byoc": JSON.stringify(copy.comparison.byocColLabel),
    "--label-saas": JSON.stringify(copy.comparison.saasColLabel),
  } as CSSProperties;

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section className={styles.heroBand} aria-labelledby="pricing-page-title">
          <div className={site.container}>
            <header className={styles.heading}>
              <h1 id="pricing-page-title">{copy.title}</h1>
              <p>{copy.subtitle}</p>
            </header>
          </div>
        </section>

        <div className={site.container}>
          <section
            className={styles.enterpriseSection}
            aria-labelledby="enterprise-pricing-title"
          >
            <header className={styles.sectionDividerHead}>
              <h2 id="enterprise-pricing-title">{copy.enterpriseHeading}</h2>
              <p>{copy.enterpriseSubtitle}</p>
            </header>

            <div className={styles.plansGrid}>
              {copy.plans.map((plan) => (
                <article
                  key={plan.id}
                  className={`${styles.planCard} ${plan.featured ? styles.featuredPlanCard : ""} ${plan.incoming ? styles.incomingPlanCard : ""}`}
                  aria-labelledby={`plan-${plan.id}-title`}
                >
                  <header className={styles.planHeader}>
                    <div className={styles.planTitleRow}>
                      <h3 id={`plan-${plan.id}-title`}>{plan.name}</h3>
                      <span
                        className={
                          plan.featured ? styles.statusAvailable : styles.statusMuted
                        }
                      >
                        {plan.availabilityLabel}
                      </span>
                    </div>
                    <p className={styles.modeSubtitle}>{plan.modeSubtitle}</p>
                  </header>

                  <div className={styles.cardSummary}>
                    <div className={styles.priceRow}>
                      <span className={styles.priceLabel}>{plan.priceLabel}</span>
                      <span className={styles.priceUnit}>{plan.priceUnit}</span>
                    </div>
                    <p className={styles.tagline}>{plan.tagline}</p>
                  </div>

                  <div className={styles.planCtaGroup}>
                    <Link
                      href={localizeHref(plan.primaryHref, locale)}
                      className={`${styles.primaryCta} ${
                        plan.featured
                          ? styles.primaryCtaFeatured
                          : styles.primaryCtaIncoming
                      }`}
                    >
                      <span>{plan.primaryCta}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    <Link
                      href={localizeHref(plan.secondaryAction.href, locale)}
                      className={styles.secondaryTextLink}
                    >
                      <span>{plan.secondaryAction.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className={styles.planBody}>
                    <p className={styles.checklistTitle}>{plan.primaryGroupTitle}</p>
                    <ul className={styles.checklist}>
                      {plan.primaryItems.map((item) => (
                        <ChecklistRow key={item.label} {...item} />
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="comparison"
            className={styles.comparisonSection}
            aria-labelledby="pricing-comparison-title"
          >
            <header className={styles.comparisonHeader}>
              <h2 id="pricing-comparison-title">{copy.comparison.title}</h2>
              <p>{copy.comparison.subtitle}</p>
            </header>

            <div className={styles.comparisonCard}>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="pricing-comparison-title"
                className={styles.comparisonScroll}
              >
                <table className={styles.comparisonTable} style={tableStyle}>
                  <caption className={styles.srOnly}>{copy.comparison.title}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={styles.colFeature}>
                        {copy.comparison.featureColLabel}
                      </th>
                      <th scope="col" className={styles.colByoc}>
                        <span className={styles.colHeadTitle}>
                          {copy.comparison.byocColLabel}
                        </span>
                        <span className={styles.colHeadSub}>
                          {copy.comparison.byocColSub}
                        </span>
                      </th>
                      <th scope="col" className={styles.colSaas}>
                        <span className={styles.colHeadTitle}>
                          {copy.comparison.saasColLabel}
                        </span>
                        <span className={styles.colHeadSub}>
                          {copy.comparison.saasColSub}
                        </span>
                      </th>
                    </tr>
                  </thead>

                  {copy.comparison.groups.map((group) => {
                    const GroupIcon = comparisonGroupIcons[group.id];
                    return (
                      <tbody key={group.id}>
                        <tr className={styles.groupRow}>
                          <th colSpan={3} scope="colgroup">
                            <span className={styles.groupRowInner}>
                              <GroupIcon size={15} aria-hidden="true" />
                              <span>{group.title}</span>
                            </span>
                          </th>
                        </tr>
                        {group.rows.map((row) => (
                          <tr key={row.feature} className={styles.featureRow}>
                            <th scope="row" className={styles.featureCell}>
                              {row.feature}
                            </th>
                            <td className={styles.cellByoc}>
                              <ComparisonCellView cell={row.byoc} />
                            </td>
                            <td className={styles.cellSaas}>
                              <ComparisonCellView cell={row.saas} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    );
                  })}
                </table>
              </div>
            </div>
          </section>

          <section className={styles.ossSection} aria-labelledby="oss-pricing-title">
            <header className={styles.sectionDividerHead}>
              <h2 id="oss-pricing-title">{copy.openSource.title}</h2>
              <p>{copy.openSource.subtitle}</p>
            </header>

            <div className={styles.plansGrid}>
              {copy.openSource.cards.map((card) => (
                <article key={card.id} className={styles.ossCard}>
                  <header className={styles.cardHeader}>
                    <div className={styles.planTitleRow}>
                      <h3>{card.name}</h3>
                      <span className={styles.metaText}>{card.license}</span>
                    </div>
                  </header>

                  <div className={styles.cardSummary}>
                    <div className={styles.priceRow}>
                      <span className={styles.priceLabel}>{card.priceLabel}</span>
                      <span className={styles.priceUnit}>{card.priceUnit}</span>
                    </div>
                    <p className={styles.tagline}>{card.tagline}</p>
                  </div>

                  <ul className={styles.ossHighlights}>
                    {card.highlights.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <footer className={styles.ossActions}>
                    <a
                      href={card.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.ossPrimaryBtn}
                    >
                      <span>{card.primaryLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <div className={styles.ossLinkRow}>
                      <Link
                        href={localizeHref(card.secondaryHref, locale)}
                        className={styles.ossSecondaryLink}
                      >
                        <span>{card.secondaryLabel}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      {card.tertiaryLabel && card.tertiaryHref && (
                        <a
                          href={card.tertiaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.ossSecondaryLink}
                        >
                          <span>{card.tertiaryLabel}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </section>

          <section
            id="private"
            className={styles.privateBanner}
            aria-labelledby="private-banner-heading"
          >
            <div className={styles.privateCopy}>
              <h2 id="private-banner-heading">{copy.privateBanner.title}</h2>
              <p>{copy.privateBanner.description}</p>
            </div>

            <div className={styles.privateActions}>
              <Link
                href={localizeHref(copy.privateBanner.primaryHref, locale)}
                className={styles.bannerPrimaryBtn}
              >
                <span>{copy.privateBanner.primaryLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href={localizeHref(copy.privateBanner.secondaryHref, locale)}
                className={styles.secondaryTextLink}
              >
                <span>{copy.privateBanner.secondaryLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
