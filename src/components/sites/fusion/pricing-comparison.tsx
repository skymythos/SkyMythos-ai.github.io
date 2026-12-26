"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  MessagesSquare,
  Minus,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { PlanFeatureGroup } from "./pricing-data";
import styles from "./pricing.module.css";

const featureIcons = {
  agents: MessagesSquare,
  security: ShieldCheck,
  engineering: Workflow,
  knowledge: BookOpen,
  delivery: Server,
};

function Availability({ included, locale }: { included: boolean; locale: Locale }) {
  const Mark = included ? Check : Minus;
  const label = included
    ? { zh: "包含", en: "Included" }
    : { zh: "不包含", en: "Not included" };

  return (
    <td className={included ? styles.included : styles.excluded}>
      <Mark size={18} strokeWidth={included ? 2.25 : 1.75} aria-hidden="true" />
      <span className="sr-only">{label[locale]}</span>
    </td>
  );
}

function FeatureTable({
  group,
  locale,
  differencesOnly,
  expanded,
  onToggle,
}: {
  group: PlanFeatureGroup;
  locale: Locale;
  differencesOnly: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { id, title, shared, enterpriseOnly } = group;
  const Icon = featureIcons[id];
  const rows = differencesOnly ? enterpriseOnly : [...shared, ...enterpriseOnly];
  const labelId = `features-${id}-label`;
  const bodyId = `features-${id}`;

  if (!rows.length) return null;

  return (
    <table className={styles.group} aria-labelledby={labelId}>
      <colgroup>
        <col className={styles.featureColumn} />
        <col />
        <col />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">
            <button
              type="button"
              className={styles.groupToggle}
              aria-expanded={expanded}
              aria-controls={bodyId}
              onClick={(event) => {
                const table = event.currentTarget.closest("table");
                if (table?.tHead && table.getBoundingClientRect().top < table.tHead.getBoundingClientRect().top) {
                  table.scrollIntoView({ block: "start", behavior: "instant" });
                }
                onToggle();
              }}
            >
              <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
              <span id={labelId}>{title[locale]}</span>
              <ChevronDown size={15} aria-hidden="true" />
            </button>
          </th>
          <th scope="col">{locale === "zh" ? "社区版" : "Community"}</th>
          <th scope="col">{locale === "zh" ? "企业版" : "Enterprise"}</th>
        </tr>
      </thead>
      <tbody id={bodyId} hidden={!expanded}>
        {rows.map((feature) => (
          <tr key={feature.en}>
            <th scope="row">
              <Link href={localizeHref(feature.href, locale)} prefetch={false} className={styles.docLink}>
                <span>{feature[locale]}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </th>
            <Availability locale={locale} included={shared.includes(feature)} />
            <Availability locale={locale} included />
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function PricingComparison({ groups, locale }: { groups: PlanFeatureGroup[]; locale: Locale }) {
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [collapsed, setCollapsed] = useState<PlanFeatureGroup["id"][]>([]);
  const zh = locale === "zh";
  const count = groups.reduce(
    (sum, group) => sum + group.enterpriseOnly.length + (differencesOnly ? 0 : group.shared.length),
    0,
  );

  function filterFeatures(onlyDifferences: boolean) {
    setDifferencesOnly(onlyDifferences);
    setCollapsed([]);
  }

  function toggleGroup(id: PlanFeatureGroup["id"]) {
    setCollapsed((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  }

  return (
    <section id="features" className={styles.comparison} aria-labelledby="feature-title">
      <header className={styles.comparisonHeader}>
        <h2 id="feature-title">{zh ? "功能对比" : "Compare features"}</h2>
        <div className={styles.options} role="group" aria-label={zh ? "显示范围" : "Show features"}>
          <button type="button" aria-pressed={!differencesOnly} onClick={() => filterFeatures(false)}>
            {zh ? "全部功能" : "All features"}
          </button>
          <button type="button" aria-pressed={differencesOnly} onClick={() => filterFeatures(true)}>
            {zh ? "仅看差异" : "Differences"}
          </button>
        </div>
      </header>
      <p className="sr-only" role="status">
        {zh ? `共 ${count} 项功能` : `${count} features`}
      </p>
      {groups.map((group) => (
        <FeatureTable
          key={group.id}
          group={group}
          locale={locale}
          differencesOnly={differencesOnly}
          expanded={!collapsed.includes(group.id)}
          onToggle={() => toggleGroup(group.id)}
        />
      ))}
    </section>
  );
}
