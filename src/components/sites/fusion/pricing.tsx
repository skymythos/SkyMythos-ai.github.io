import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { PricingComparison } from "./pricing-comparison";
import { getPricingCopy, type OpenSourceTierCard, type PricingPlanCard } from "./pricing-data";
import { SiteShell } from "./site-shell";
import home from "./home.module.css";
import site from "./site.module.css";
import styles from "./pricing.module.css";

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

function PlanCard({ plan, locale }: { plan: PricingPlanCard; locale: Locale }) {
  const enterprise = plan.id === "enterprise";
  const titleId = `plan-${plan.id}-title`;
  return (
    <article className={styles.plan} data-edition={plan.id} aria-labelledby={titleId}>
      <Image
        className={styles.art}
        src={`/sites/fusion/pricing/${plan.id}.svg`}
        width={300}
        height={218}
        alt=""
        loading="eager"
        unoptimized
      />
      <h2 id={titleId}>{plan.name}</h2>
      <p className={styles.price}>{plan.priceLabel}</p>
      <p className={styles.terms}>{plan.terms}</p>
      <p className={styles.summary}>
        {plan.summaryParts.map((part) => <span key={part}>{part}</span>)}
      </p>
      <div className={styles.actions}>
        <Link
          href={localizeHref(plan.primaryHref, locale)}
          className={`${styles.button} ${enterprise ? site.primaryLink : site.secondaryLink}`}
        >
          {plan.shortCta} <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link href={localizeHref(plan.secondaryAction.href, locale)} className={styles.link}>
          {plan.secondaryAction.label} <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function OpenSourceProduct({ card, locale }: { card: OpenSourceTierCard; locale: Locale }) {
  return (
    <article className={styles.product}>
      <header className={styles.productTitle}>
        <span
          className={card.id === "solir" ? `${site.solirMark} ${styles.solir}` : site.gatewayMark}
          aria-hidden="true"
        />
        <h3>{card.name}</h3>
        <span className={styles.license}>{card.license}</span>
      </header>
      <p className={styles.productPrice}>
        <strong>{card.priceLabel}</strong> {card.priceUnit}
      </p>
      <p className={styles.summary}>{card.tagline}</p>
      <ul>
        {card.highlights.map((feature) => (
          <li key={feature.href}>
            <Check size={16} aria-hidden="true" />
            <Link href={localizeHref(feature.href, locale)} prefetch={false} className={styles.docLink}>
              <span>{feature[locale]}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <a
          href={card.primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.button} ${site.secondaryLink}`}
        >
          {card.primaryLabel} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <Link href={localizeHref(card.secondaryHref, locale)} className={styles.link}>
          {card.secondaryLabel} <ArrowRight size={15} aria-hidden="true" />
        </Link>
        {card.tertiaryLabel && card.tertiaryHref && (
          <a href={card.tertiaryHref} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {card.tertiaryLabel} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function PricingPage({ locale = "en" }: { locale?: Locale }) {
  const { title, subtitle, plans, featureGroups, openSource, privateBanner } = getPricingCopy(locale);
  const zh = locale === "zh";

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <section id="comparison" className={styles.intro} aria-labelledby="pricing-page-title">
          <div className={styles.container}>
            <header className={styles.heading}>
              <h1 id="pricing-page-title">{title}</h1>
              <p>{subtitle}</p>
            </header>
            <div className={styles.plans}>
              {plans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} locale={locale} />
              ))}
            </div>
            <p className={styles.note}>
              <span>
                <Info size={16} aria-hidden="true" />
                {zh
                  ? "模型调用与算力费用由你和供应商另行结算。"
                  : "Your providers bill model usage and compute separately."}
              </span>
              <Link href={localizeHref("/docs/licensing-and-support#editions", locale)} className={styles.link}>
                {zh ? "了解授权与支持范围" : "Review licensing and support"}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        <div className={styles.container}>
          <PricingComparison groups={featureGroups} locale={locale} />
          <section className={styles.openSource} aria-labelledby="oss-pricing-title">
            <header>
              <h2 id="oss-pricing-title">{openSource.title}</h2>
              <p>{openSource.subtitle}</p>
            </header>
            <div className={styles.products}>
              {openSource.cards.map((card) => (
                <OpenSourceProduct key={card.id} card={card} locale={locale} />
              ))}
            </div>
          </section>

          <section id="private" className={styles.contact} aria-labelledby="private-banner-heading">
            <div>
              <h2 id="private-banner-heading">{privateBanner.title}</h2>
              <p>{privateBanner.description}</p>
            </div>
            <div className={styles.actions}>
              <Link href={localizeHref(privateBanner.primaryHref, locale)} className={`${styles.button} ${site.primaryLink}`}>
                {privateBanner.primaryLabel} <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={localizeHref(privateBanner.secondaryHref, locale)} className={styles.link}>
                {privateBanner.secondaryLabel} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
