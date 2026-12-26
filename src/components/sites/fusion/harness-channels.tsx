import Image from "next/image";
import Link from "next/link";
import { Bot, Ellipsis, Workflow, ArrowUpRight, Expand, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { harnessDemoImage, channelIcon, type ImChannel } from "./harness-media";
import { channelsFor } from "./harness-copy";
import { HarnessLightbox } from "./harness-lightbox";
import styles from "./harness-highlights.module.css";

export type ChannelSelection = ImChannel | "all" | "more";

const anchors = [
  [143, 74],
  [463, 74],
  [553, 210],
  [460, 348],
  [145, 348],
  [52, 210],
];
const traces = [
  "M142 73 L213 113 Q226 120 226 134 L226 153 Q226 168 240 177 L304 220",
  "M463 73 L392 113 Q379 120 379 134 L379 153 Q379 168 365 177 L304 220",
  "M553 210 L452 210 Q443 210 430 215 L304 220",
  "M460 348 L460 324 Q460 308 445 302 L304 220",
  "M145 348 L145 324 Q145 308 160 302 L304 220",
  "M52 210 L154 210 Q163 210 176 215 L304 220",
];
export function ChannelNetwork({
  locale,
  select,
}: {
  locale: Locale;
  select: (channel: ChannelSelection) => void;
}) {
  const zh = locale === "zh";
  const platforms = channelsFor(locale);
  return (
    <div className={styles.network}>
      <svg className={styles.traces} viewBox="0 0 608 440" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="harness-floor">
            <stop stopColor="#6a9af8" stopOpacity=".41" />
            <stop offset="1" stopColor="#9bceff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="harness-track" x1="0" y1="0" x2=".97" y2=".45">
            <stop stopColor="#a9d1ff" />
            <stop offset=".55" stopColor="#668dff" />
            <stop offset="1" stopColor="#87bdff" />
          </linearGradient>
          <linearGradient id="harness-side" x2="1" y2="0">
            <stop stopColor="#6fb8ff" />
            <stop offset=".13" stopColor="#3876fa" />
            <stop offset=".49" stopColor="#1542dd" />
            <stop offset=".51" stopColor="#3572ff" />
            <stop offset=".89" stopColor="#2556ee" />
            <stop offset="1" stopColor="#76adff" />
          </linearGradient>
          <linearGradient id="harness-blue-lid" x1="0" y1=".06" x2=".84" y2=".64">
            <stop stopColor="#99daff" />
            <stop offset=".33" stopColor="#529bff" />
            <stop offset=".83" stopColor="#2259f6" />
            <stop offset="1" stopColor="#1343ed" />
          </linearGradient>
          <linearGradient id="harness-glass-lid" x1=".2" y1="0" x2=".8" y2=".9">
            <stop stopColor="white" />
            <stop offset=".47" stopColor="#88bbfd" />
            <stop offset="1" stopColor="#e8f5ff" />
          </linearGradient>
          <linearGradient id="harness-glass-edge" x2="1" y2="0">
            <stop stopColor="#639cff" />
            <stop offset=".14" stopColor="#effaff" />
            <stop offset=".45" stopColor="#a4c7ff" />
            <stop offset=".51" stopColor="white" />
            <stop offset=".75" stopColor="#8fbaff" />
            <stop offset="1" stopColor="#bfe7ff" />
          </linearGradient>
          <path
            id="harness-slab"
            d="M-103 0Q-103 -6 -92 -12L-18 -52Q0 -62 18 -52L92 -12Q114 0 92 12L18 52Q0 62 -18 52L-92 12Q-103 6 -103 0Z"
          />
          <path id="harness-depth" d="M-103 0V17Q-103 23 -92 29L-18 69Q0 79 18 69L92 29Q103 23 103 17V0Z" />
        </defs>
        <ellipse cx="304" cy="251" rx="244" ry="150" fill="url(#harness-floor)" />
        {[136, 185, 252, 321, 395].map((rx, i) => (
          <ellipse
            key={i}
            cx="304"
            cy="219"
            rx={rx}
            ry={rx * 0.57}
            stroke="currentColor"
            strokeWidth={i === 2 ? 1.15 : 0.8}
            strokeOpacity={[0.4, 0.37, 0.29, 0.18, 0.12][i]}
            strokeDasharray={i === 1 ? "2 7" : undefined}
          />
        ))}
        {traces.map((d, i) => (
          <g key={i}>
            <path
              d={d}
              stroke="url(#harness-track)"
              strokeOpacity=".73"
              strokeWidth="1.55"
              strokeDasharray={i === 5 ? "4 6" : undefined}
            />
            {i !== 5 && (
              <path
                d={d}
                className={styles.signal}
                strokeLinecap="round"
                strokeWidth="3"
                stroke="#4483ff"
                strokeDasharray="2 260"
                style={{ animationDelay: -i * 0.82 + "s" }}
              />
            )}
          </g>
        ))}
        <g className={styles.prism}>
          {[258, 231, 201].map((y, i) => (
            <g
              key={i}
              transform={"translate(304 " + y + ") scale(" + [1.09, 1.04, 1][i] + ")"}
              opacity={i === 0 ? 0.75 : 1}
            >
              <use
                href="#harness-depth"
                fill={i === 2 ? "url(#harness-side)" : "url(#harness-glass-edge)"}
                stroke={i === 2 ? "#5185fb" : "#93bdfa"}
                strokeWidth=".85"
              />
              <use
                href="#harness-slab"
                fill={i === 2 ? "url(#harness-blue-lid)" : "url(#harness-glass-lid)"}
                stroke="#eefbff"
                strokeWidth="1.7"
              />
              {i === 2 && <use href="#harness-slab" transform="scale(.94)" stroke="#d2eeff" opacity=".27" />}
            </g>
          ))}
          <image
            x="271"
            y="155"
            width="67"
            height="80"
            href={"/sites/fusion/brand/logo-mark-dark.svg"}
            transform="translate(0 40) scale(1 .81)"
          />
        </g>
      </svg>
      {anchors.map(([x, y], i) => {
        const p = platforms[i];
        return (
          <button
            type="button"
            key={i}
            style={{ left: x / 6.08 + "%", top: y / 4.4 + "%" }}
            className={styles.brandNode}
            data-platform={p?.id ?? "upcoming"}
            onClick={() => select(p?.id ?? "more")}
            aria-label={
              p
                ? zh
                  ? "查看" + p.label + "接入方式"
                  : p.label + " integration"
                : zh
                  ? "查看后续接入计划"
                  : "More integrations"
            }
          >
            <span>
              {p ? (
                <Image unoptimized width={36} height={36} alt="" src={channelIcon(p.id)} />
              ) : (
                <Ellipsis size={38} />
              )}
            </span>
            <b>{p ? p.label : zh ? "更多 IM 规划中" : "More planned"}</b>
          </button>
        );
      })}
    </div>
  );
}

export function Integrations({
  locale,
  selected,
  choose,
}: {
  locale: Locale;
  selected: ChannelSelection;
  choose: (id: ChannelSelection) => void;
}) {
  const zh = locale === "zh";
  const t = (c: string, e: string) => (zh ? c : e);
  const platforms = channelsFor(locale);
  const platform = platforms.find((item) => item.id === selected);
  const [open, setOpen] = useState(false);
  const src = harnessDemoImage(locale, platform?.id ?? "channels");
  const title = platform
    ? platform.label + t(" · 机器人配置", " · Bot setup")
    : t("托管智能体 · 接入通道", "Managed agent · Channels");
  const choices = [
    { id: "all", label: t("通道总览", "Overview") },
    ...platforms,
    { id: "more", label: t("更多 IM", "More") },
  ] as const;
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const parent = track.current;
    const el = parent?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (parent && el && parent.clientWidth < parent.scrollWidth)
      parent.scrollLeft = el.offsetLeft - (parent.clientWidth - el.offsetWidth) / 2;
  }, [selected, locale]);
  return (
    <section className={`${styles.integrations} ${styles.wrap}`} id="integrations">
      <h2 className={styles.sectionTitle}>{t("企业 IM 接入指南", "Connect the apps your team uses")}</h2>
      <p className={styles.sectionSub}>
        {t(
          "选择团队使用的平台，查看托管智能体的机器人配置。",
          "Choose a platform to see how to configure its bot in Harness.",
        )}
      </p>
      <div
        ref={track}
        className={styles.platformSelect}
        role="group"
        aria-label={t("选择 IM 平台", "Choose a platform")}
      >
        {choices.map((c) => (
          <button
            type="button"
            key={c.id}
            data-channel={c.id}
            aria-pressed={c.id === selected}
            onClick={() => choose(c.id)}
          >
            {c.id === "all" ? (
              <Workflow size={20} />
            ) : c.id === "more" ? (
              <Ellipsis size={20} />
            ) : (
              <Image unoptimized width={36} height={36} src={channelIcon(c.id)} alt="" />
            )}
            {c.label}
          </button>
        ))}
      </div>
      <div className={styles.channelCase} key={selected}>
        <div className={styles.channelCopy}>
          {platform ? (
            <>
              <div className={styles.channelIndex}>
                <Image unoptimized width={36} height={36} src={channelIcon(platform.id)} alt="" />
                {platform.label}
                <small>{platform.tech}</small>
              </div>
              <h3>{platform.title}</h3>
              <p>{platform.detail}</p>
              <div className={styles.requirements}>
                <b>{t("绑定所需信息", "Required credentials")}</b>
                <span>{platform.fields}</span>
              </div>
              <Link
                className={styles.textLink}
                href={localizeHref("/docs/im-integration/" + platform.id, locale)}
              >
                {t("查看" + platform.label + "接入指南", "Read the " + platform.label + " guide")}
                <ArrowUpRight size={16} />
              </Link>
            </>
          ) : selected === "more" ? (
            <>
              <div className={styles.channelIndex}>
                <Ellipsis size={20} />
                {t("规划中", "Planned")}
              </div>
              <h3>{t("更多企业 IM 将陆续接入", "More chat integrations are planned")}</h3>
              <p>
                {t(
                  "正在评估新的企业 IM 渠道。欢迎告诉我们团队使用的平台和希望数字员工接手的工作。",
                  "We’re evaluating additional enterprise chat platforms. Tell us which app your team uses and what work you’d like an agent to handle.",
                )}
              </p>
              <Link className={styles.textLink} href={localizeHref("/poc", locale)}>
                {t("沟通接入需求", "Discuss your requirements")}
                <ArrowUpRight size={16} />
              </Link>
            </>
          ) : (
            <>
              <div className={styles.channelIndex}>
                <Bot size={20} />
                Managed Agents
              </div>
              <h3>{t("一个智能体，多个接入通道", "One agent, multiple channels")}</h3>
              <ol className={styles.setup}>
                <li>
                  {t(
                    "新建托管智能体，或从数字员工导入职责、指令和技能。",
                    "Create a managed agent or import a role, instructions and skills from an AI employee.",
                  )}
                </li>
                <li>
                  {t(
                    "保存草稿，在「概览」的「接入通道」中为各平台绑定机器人。",
                    "Save the draft. In Overview, open Channels and bind a bot for each platform.",
                  )}
                </li>
                <li>
                  {t(
                    "发布首个版本后即可私聊。群内 @ 消息取决于平台和事件订阅。",
                    "Publish a version to start direct chats. Group mentions depend on the platform and event subscriptions.",
                  )}
                </li>
              </ol>
              <Link className={styles.textLink} href={localizeHref("/docs/im-integration", locale)}>
                {t("查看五个平台的能力对比", "Compare all five platforms")}
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>
        <div className={styles.channelArt}>
          {selected === "more" ? (
            <div className={styles.supported}>
              <strong>{t("目前支持的平台", "Available today")}</strong>
              {platforms.map((c) => (
                <button type="button" key={c.id} onClick={() => choose(c.id)}>
                  <Image unoptimized width={36} height={36} src={channelIcon(c.id)} alt="" />
                  {c.label}
                  <ChevronRight size={17} />
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              className={platform ? `${styles.channelShot} ${styles.formImage}` : styles.channelShot}
              onClick={() => setOpen(true)}
            >
              <Image unoptimized width={1380} height={896} src={src} alt={title} />
              <span>
                <Expand size={15} />
                {t("放大查看控制台 · 示例数据", "View console · Sample data")}
              </span>
            </button>
          )}
        </div>
      </div>
      <p className={styles.scopeNote}>
        {t(
          "社区版与企业版均支持一对一会话。企业版还支持多智能体群组协作、群内定时报告和共享沙箱。",
          "Both editions support direct messages. Enterprise adds multi-agent group collaboration, scheduled group reports and a shared sandbox.",
        )}
      </p>
      {open && <HarnessLightbox locale={locale} src={src} title={title} onClose={() => setOpen(false)} />}
    </section>
  );
}
