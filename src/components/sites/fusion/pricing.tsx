import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  MessagesSquare,
  Server,
  ShieldCheck,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getPricingCopy, type PlanFeatureGroup } from "./pricing-data";
import { SiteShell } from "./site-shell";
import home from "./home.module.css";
import site from "./site.module.css";
import styles from "./pricing.module.css";

const featureIcons: Record<PlanFeatureGroup["id"], LucideIcon> = {
  agents: MessagesSquare,
  security: ShieldCheck,
  engineering: Workflow,
  knowledge: BookOpen,
  delivery: Server,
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

function PlanFeatures({
  groups,
  enterprise,
  locale,
}: {
  groups: PlanFeatureGroup[];
  enterprise: boolean;
  locale: Locale;
}) {
  const included = locale === "zh" ? "包含" : "Included";
  const excluded = locale === "zh" ? "不包含" : "Not included";

  return (
    <div className={styles.planBody}>
      {groups.map(({ id, title, shared, enterpriseOnly }) => {
        const Icon = featureIcons[id];
        return (
          <section key={id} className={styles.featureGroup}>
            <h3>
              <Icon size={17} aria-hidden="true" />
              {title[locale]}
            </h3>
            <ul className={styles.checklist}>
              {[...shared, ...enterpriseOnly].map((feature, index) => {
                const available = enterprise || index < shared.length;
                const Mark = available ? Check : X;
                return (
                  <li key={feature.en} className={available ? styles.itemIncluded : styles.itemMuted}>
                    <Link
                      className={styles.featureLink}
                      href={localizeHref(feature.href, locale)}
                      prefetch={false}
                    >
                      <Mark size={15} aria-hidden="true" />
                      <span className={styles.srOnly}>{available ? included : excluded} </span>
                      <span>{feature[locale]}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function PricingPage({ locale = "en" }: { locale?: Locale }) {
  const copy = getPricingCopy(locale);

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <div className={`${site.container} ${styles.pricingContainer}`}>
          <section id="comparison" aria-labelledby="pricing-page-title">
            <header className={styles.heading}>
              <h1 id="pricing-page-title">{copy.title}</h1>
              <p>{copy.subtitle}</p>
            </header>

            <div className={styles.editions}>
              {copy.plans.map((plan) => (
                <article
                  key={plan.id}
                  className={`${styles.planCard} ${plan.id === "enterprise" ? styles.featuredPlanCard : ""}`}
                  aria-labelledby={`plan-${plan.id}-title`}
                >
                  <header className={styles.planHeader}>
                    <div className={styles.planTitleRow}>
                      <h2 id={`plan-${plan.id}-title`}>{plan.name}</h2>
                      <span
                        className={
                          plan.id === "enterprise" ? styles.statusAvailable : styles.statusMuted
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
                  </div>
                  <p className={styles.tagline}>{plan.tagline}</p>

                  <div className={styles.planCtaGroup}>
                    <Link
                      href={localizeHref(plan.primaryHref, locale)}
                      className={`${styles.primaryCta} ${
                        plan.id === "enterprise"
                          ? styles.primaryCtaFeatured
                          : styles.primaryCtaSecondary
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

                  <PlanFeatures
                    groups={copy.featureGroups}
                    enterprise={plan.id === "enterprise"}
                    locale={locale}
                  />
                </article>
              ))}
            </div>
            <p className={styles.pricingNote}>
              {locale === "zh"
                ? "模型调用与算力费用由你和供应商另行结算。"
                : "Your providers bill model usage and compute separately."}
              {" "}
              <Link href={localizeHref("/docs/licensing-and-support#editions", locale)}>
                {locale === "zh" ? "了解授权与支持范围" : "Review licensing and support"}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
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
                    {card.highlights.map((feature) => (
                      <li key={feature.href}>
                        <Link
                          className={styles.featureLink}
                          href={localizeHref(feature.href, locale)}
                          prefetch={false}
                        >
                          <Check size={15} aria-hidden="true" />
                          <span>{feature[locale]}</span>
                        </Link>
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
