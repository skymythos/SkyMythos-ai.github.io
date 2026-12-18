import { CheckCircle2, ChevronRight, GitPullRequest, Layers, LoaderCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import styles from "./gateway-preview.module.css";

export const gatewayCalls = [
  { model: "gpt-5.2", duration: 1420, cost: 0.015350, synthesis: false },
  { model: "deepseek-r1", duration: 1890, cost: 0.002940, synthesis: false },
  { model: "gemini-2.5-pro", duration: 1310, cost: 0.007325, synthesis: false },
  { model: "claude-sonnet-4-5", duration: 1640, cost: 0.016205, synthesis: true },
];

export const gatewayTotal = gatewayCalls.reduce((sum, call) => sum + call.cost, 0).toFixed(6);
const parallelTime = Math.max(...gatewayCalls.map(call => call.synthesis ? 0 : call.duration));
const timelineSeconds = Math.ceil(Math.max(...gatewayCalls.map(call => call.duration + (call.synthesis ? parallelTime : 0))) / 1000);
const position = (ms: number) => (ms / (timelineSeconds * 1000)) * 100 + "%";

export function GatewayPreview({ locale, phase }: { locale: Locale; phase: number }) {
  const text = (zh: string, en: string) => locale === "zh" ? zh : en;
  const completed = phase === 3;
  const states = [
    text("收到请求", "Received"),
    text("并行评审中", "Reviewing"),
    text("合成中", "Synthesizing"),
    text("已完成", "Completed"),
  ];
  return (
    <span className={styles.preview}>
      <span className={styles.bar}>
        <strong className={styles.brand}><span>L</span>Lyra Gateway</strong>
        <span className={styles.breadcrumb}>
          <ChevronRight />{text("执行记录", "Executions")}<ChevronRight />lyra/code-review-pro
        </span>
        <span className={styles.example}>{text("示例", "Example")}</span>
        <span className={styles.state} data-complete={completed}>
          {completed ? <CheckCircle2 /> : <LoaderCircle />}{states[phase]}
        </span>
      </span>
      <span className={styles.body}>
        <span className={styles.request}>
          <GitPullRequest />
          <strong>{text("代码评审", "Code review")}</strong>
          <span>{text("检查 retry.ts 中将重试上限从 1 次改为 3 次的影响。", "Review the change in retry.ts that raises the retry limit from 1 to 3.")}</span>
        </span>
        <span className={styles.timeline}>
          <span className={styles.head}>
            <span>{text("执行阶段", "Stage")}</span>
            <span>{text("模型", "Model")}</span>
            <span className={styles.axis}>
              {Array.from({ length: timelineSeconds + 1 }, (_, i) => <span key={i}>{i}s</span>)}
            </span>
            <span>{text("耗时", "Latency")}</span>
            <span>{text("费用 (USD)", "Cost (USD)")}</span>
          </span>
          {gatewayCalls.map(({ model, duration, cost, synthesis }) => {
            const start = synthesis ? 2 : 1;
            const done = phase > start;
            const started = phase >= start;
            const offset = synthesis ? parallelTime : 0;
            return (
              <span className={styles.row} key={model} data-synthesis={synthesis} data-started={started}>
                <span className={styles.kind}>{synthesis ? text("结果合成", "Synthesis") : text("并行评审", "Review")}</span>
                <strong>{model}</strong>
                <span className={styles.track} style={{ backgroundSize: position(1000) + " 100%" }}>
                  <span className={styles.barFill} style={{ left: position(offset), width: position(duration) }} />
                </span>
                <span>{done ? duration.toLocaleString("en-US") + " ms" : "—"}</span>
                <span>{done ? "$" + cost.toFixed(6) : "—"}</span>
              </span>
            );
          })}
        </span>
        <span className={styles.summary}>
          <span className={styles.response}>
            <strong><Layers />{text("综合意见", "Review summary")}</strong>
            <span>{completed
              ? text("仅在临时故障时重试，逐次延长间隔，防止重复提交。", "Retry transient failures with backoff. Prevent duplicate submissions.")
              : text("等待合成结果…", "Waiting for the combined review…")}</span>
          </span>
          <span className={styles.cost}>
            <span>{text("费用合计", "Total cost")}</span>
            <strong>{completed ? "$" + gatewayTotal : "—"}</strong>
          </span>
        </span>
      </span>
    </span>
  );
}
