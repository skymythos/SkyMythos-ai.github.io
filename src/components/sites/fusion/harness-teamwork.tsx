import Image from "next/image";
import { useState, useRef, type TouchEvent } from "react";
import { ArrowRight, Expand, ScanSearch, CheckCircle2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { harnessDemoImage, channelIcon } from "./harness-media";
import { HarnessLightbox } from "./harness-lightbox";
import styles from "./harness-highlights.module.css";

export function StoryArt({ locale, visit }: { locale: Locale; visit: () => void }) {
  const zh = locale === "zh";
  const t = (c: string, e: string) => (zh ? c : e);
  return (
    <button
      type="button"
      className={styles.storyArt}
      onClick={visit}
      aria-label={t("查看支付服务值班群协作实例", "See the payments team walkthrough")}
    >
      <svg className={styles.handoff} viewBox="0 0 598 428" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="harness-handoff-path" x1="0" x2="1" y1="0" y2="0">
            <stop stopColor="#76baff" />
            <stop offset=".47" stopColor="#2b5dff" />
            <stop offset="1" stopColor="#89b4ff" />
          </linearGradient>
        </defs>
        <g transform="rotate(-16 294 210)">
          {[132, 163, 204, 262, 327, 395].map((r, i) => (
            <ellipse
              key={r}
              cx="294"
              cy="210"
              rx={r}
              ry={r * 0.48}
              stroke="#5c99ed"
              strokeWidth={i === 1 ? 1.3 : 0.8}
              opacity={0.43 - i * 0.05}
            />
          ))}
        </g>
        {[
          "M435 85 V111 Q435 130 412 130 H113 Q87 130 87 157 V191",
          "M88 238 V273 Q88 295 111 295 H433 Q462 295 462 316 V348",
        ].map((d) => (
          <g key={d}>
            <path d={d} stroke="url(#harness-handoff-path)" strokeWidth="2" />
            <path
              d={d}
              pathLength="100"
              stroke="white"
              strokeWidth="3"
              strokeDasharray="3 97"
              strokeLinecap="round"
              className={styles.lightRun}
            />
          </g>
        ))}
      </svg>
      <span className={`${styles.lineAsk} ${styles.sampleMsg}`}>
        <span className={styles.appTile}>
          <Image unoptimized width={36} height={36} src={channelIcon("feishu")} alt="" />
        </span>
        <span>
          <small>
            {t("飞书 · 支付服务值班群", "Feishu · Payments On-call")}
            <time>09:40</time>
          </small>
          <b>
            <em>{t("@告警分诊助手", "@Incident Triage")}</em>{" "}
            {t("还有几笔支付要查？", "How many payments are still open?")}
          </b>
        </span>
      </span>
      <span className={`${styles.lineBot} ${styles.sampleMsg}`}>
        <span className={styles.appTile}>
          <Image unoptimized width={36} height={36} src={"/sites/fusion/brand/logo-mark-dark.svg"} alt="" />
        </span>
        <span>
          <small>
            {t("告警分诊助手", "Incident Triage")}
            <time>09:41</time>
          </small>
          <b>
            {t("12 笔超时，10 笔重试成功。", "12 timeouts. 10 successful retries.")}
            <br />
            {t("剩下 2 笔已交给支付排障助手。", "I assigned the last two to the payments agent.")}
          </b>
        </span>
      </span>
      <span className={`${styles.lineDone} ${styles.sampleMsg}`}>
        <span className={styles.appTile}>
          <ScanSearch />
        </span>
        <span>
          <small>
            {t("支付排障助手", "Payments Investigator")}
            <time>09:49</time>
          </small>
          <b>
            <CheckCircle2 />
            {t("核查完成，未发现重复扣款", "Checked both. No duplicate charges.")}
          </b>
        </span>
      </span>
    </button>
  );
}
export function Teamwork({
  locale,
  selected,
  go,
}: {
  locale: Locale;
  selected: number;
  go: (i: number) => void;
}) {
  const zh = locale === "zh";
  const t = (c: string, e: string) => (zh ? c : e);
  const [open, show] = useState(false);
  const touch = useRef<number[]>([]);
  const list = [
    [
      t("绑定机器人", "Bind a bot"),
      t("为值守助手绑定飞书", "Connect the on-call bot"),
      t(
        "在 Managed Agents 里选择飞书，填写独立应用的凭据。钉钉、Lark、企业微信和 Slack 也能分别绑定。",
        "Select Feishu in Managed Agents and bind a dedicated app. You can also connect DingTalk, Lark, WeCom and Slack separately.",
      ),
      "bind-im",
      "bind-small",
      "Managed Agents · " + t("飞书配置", "Feishu setup"),
    ],
    [
      t("分配角色", "Set roles"),
      t("两位助手在群里分工", "Give each agent a role"),
      t(
        "管理员在群沙箱中登记两位智能体。告警分诊助手负责响应群消息，支付排障助手接收委派。",
        "A group admin registers both agents in Group Sandbox. The triage agent handles messages and the investigator accepts delegated work.",
      ),
      "group-agents",
      "group-agents-small",
      t("群沙箱 · 驻群智能体", "Group Sandbox · Group agents"),
    ],
    [
      t("群里交办", "Assign work"),
      t("在原群里 @ 值守助手", "Ask in the Feishu group"),
      t(
        "同事给出 12 笔超时、10 笔重试成功的情况，请助手核对差额并委派排查。消息同步到控制台，追问仍在飞书群里进行。",
        "The team reports 12 timeouts and 10 successful retries. They ask the bot to check the difference and delegate the investigation. The console mirrors the conversation.",
      ),
      "chatlog",
      "chatlog-small",
      t("支付服务值班群 · 消息记录", "Payments On-call · Chat history"),
    ],
    [
      t("核对结果", "Review"),
      t("查清剩下的两笔支付", "Check the two payments"),
      t(
        "支付排障助手核对了两笔记录，未发现重复扣款。打开委派记录，可以查看谁发起、谁接手和最终结论。",
        "The investigator checks both transactions and finds no duplicate charges. The delegation record shows who asked, who took the work and what they found.",
      ),
      "group-delegations",
      "group-delegations-small",
      t("群沙箱 · 协作委派", "Group Sandbox · Delegation"),
    ],
  ];
  const [, title, body, image, narrow, caption] = list[selected];
  const file = (s: string) => harnessDemoImage(locale, s);
  function swipe(e: TouchEvent) {
    if (!touch.current.length || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - touch.current[0],
      dy = e.changedTouches[0].clientY - touch.current[1];
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4)
      go((selected + (dx < 0 ? 1 : list.length - 1)) % list.length);
    touch.current = [];
  }
  return (
    <section id="collaboration" className={`${styles.teamwork} ${styles.wrap}`}>
      <header className={styles.caseTitle}>
        <div>
          {t("企业版群组协作", "Enterprise group collaboration")}
          <span> / </span>
          {t("值班案例", "On-call example")} · PAY-4821
        </div>
        <h2 className={styles.sectionTitle}>
          {t("一条支付告警，两个助手接力排查", "Two agents investigate one payment alert")}
        </h2>
      </header>
      <div className={styles.caseSteps} role="group" aria-label={t("协作步骤", "Teamwork steps")}>
        {list.map(([label], i) => (
          <button
            type="button"
            data-case-step={i}
            aria-pressed={i === selected}
            key={i}
            onClick={() => go(i)}
          >
            <span>0{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <div
        className={styles.caseLayout}
        onTouchStart={(e) =>
          (touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : [])
        }
        onTouchCancel={() => (touch.current = [])}
        onTouchEnd={swipe}
      >
        <div className={styles.caseCopy}>
          <div key={selected} aria-live="polite">
            <small>
              <Image unoptimized width={36} height={36} src={channelIcon("feishu")} alt="" />
              {t("飞书 · 支付服务值班群", "Feishu · Payments On-call")}
            </small>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
          <button type="button" className={styles.textLink} onClick={() => go((selected + 1) % list.length)}>
            {selected === list.length - 1
              ? t("重新查看案例", "Replay the example")
              : zh
                ? "下一步，" + list[selected + 1][0]
                : list[selected + 1][0]}
            <ArrowRight size={16} />
          </button>
        </div>
        <button type="button" className={styles.storyShot} data-current={selected} onClick={() => show(true)}>
          <span className={styles.storyImage} key={image}>
            <picture>
              <source media="(max-width:700px)" srcSet={file(narrow)} />
              <Image unoptimized width={1380} height={896} src={file(image)} alt={caption} />
            </picture>
          </span>
          <span>
            <Expand size={15} />
            {caption} · {t("示例数据", "Sample data")}
          </span>
        </button>
      </div>
      {open && (
        <HarnessLightbox locale={locale} src={file(image)} title={caption} onClose={() => show(false)} />
      )}
    </section>
  );
}
