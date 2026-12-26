"use client";

import { useRef, useState } from "react";
import { ArrowRight, Clock3, GitBranch, RotateCcw } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { StoryProduct } from "./product-stories";
import styles from "./product-lab.module.css";

function Details({ zh, product }: { zh: boolean; product: StoryProduct }) {
  const lyra = product === "lyra";
  const t = (cn: string, en: string) => (zh ? cn : en);
  const [part, setPart] = useState(0);
  const calls = [
    ["claude-example", t("并行候选", "Candidate"), "1.74 s", "1,240", "$0.0066", "0%", "43.5%"],
    ["gemini-example", t("并行候选", "Candidate"), "2.14 s", "1,360", "$0.01122", "2%", "53.5%"],
    ["gpt-example", t("合成回答", "Synthesis"), "1.70 s", "2,460", "$0.024", "57.5%", "42.5%"],
  ];
  const threads = [
    ["fix/retry", "Codex", "GPT-5.4", "+21", "−7", t("待审批", "Pending approval")],
    ["test/retry", "Claude Code", "Sonnet 4.6", "+32", "−2", t("运行中", "Running")],
  ];
  const items = lyra ? calls : threads;
  const row = items[part];
  const notes = lyra
    ? [
        t(
          "请求发出后，第一个候选模型先开始检查。",
          "The first candidate starts reviewing as soon as the request arrives.",
        ),
        t(
          "第二个候选晚 0.08 秒开始。两次评审的执行时间有重叠。",
          "The second candidate starts 0.08 s later. The two reviews overlap.",
        ),
        t(
          "第 2.30 秒，两份评审意见交给合成模型。直到第 4 秒，完整答复返回。",
          "At 2.30 s, both reviews go to the synthesizer. The final reply arrives at 4.00 s.",
        ),
      ]
    : [
        t(
          "修复已就绪。推送本地分支仍需审批，边界测试尚在运行。",
          "The fix is ready. Pushing this branch needs permission, and edge case tests are still running.",
        ),
        t(
          "Claude Code 正在独立线程里补充边界测试。切回修复线程，仍能看到待审批的推送。",
          "Claude Code is adding edge case tests in a separate thread. The push request stays pending in the fix thread.",
        ),
      ];
  return (
    <div className={styles.detailWrap}>
      <section className={styles.proof} id="breakdown">
        <div className={styles.proofTitle}>
          <h3>
            {lyra
              ? t("逐笔核对三次调用", "Three calls, one cost breakdown")
              : t("对照两个工作分支", "Compare the two branches")}
          </h3>
          <span>
            {lyra
              ? t("执行示例 · 合计 $0.04182", "Sample run · $0.04182 total")
              : t("Orbit · 任务示例", "Orbit · Sample threads")}
          </span>
        </div>
        <div className={styles.proofLines}>
          {items.map((it, i) => (
            <button className={styles.proofRow} aria-pressed={i === part} key={it[0]} onClick={() => setPart(i)}>
              <span>
                {lyra ? <Clock3 size={16} /> : <GitBranch size={16} />}
                <strong>{it[0]}</strong>
              </span>
              {lyra ? (
                <>
                  <span className={styles.duration}>
                    <i style={{ left: it[5], width: it[6] }} />
                  </span>
                  <span>{it[2]}</span>
                  <span>{it[4]}</span>
                </>
              ) : (
                <>
                  <span>{it[1]}</span>
                  <span className={styles.diff}>
                    {it[3]} <b>{it[4]}</b>
                  </span>
                  <span>{it[5]}</span>
                </>
              )}
            </button>
          ))}
        </div>
        <div className={styles.explain} aria-live="polite">
          <b>{lyra ? row[1] + " · " + row[3] + " tokens" : row[2] + " · " + t("2 个文件", "2 files")}</b>
          <span>{notes[part]}</span>
        </div>
      </section>
    </div>
  );
}

function Lab({ zh, product }: { zh: boolean; product: StoryProduct }) {
  const [mode, setMode] = useState<"auto" | "composition">("composition");
  const [draft, setDraft] = useState("");
  const [suggestion, setSuggestion] = useState<"pending" | "accepted" | "dismissed">("pending");
  const input = useRef<HTMLTextAreaElement>(null);
  const offer = suggestion === "pending" && !draft;
  const suggestionText = zh ? "先看看接口文档的改动" : "Show me the API documentation changes";
  const accept = () => {
    if (!offer) return;
    setDraft(suggestionText);
    input.current?.focus({ preventScroll: true });
    setSuggestion("accepted");
  };
  const reset = () => {
    setDraft("");
    setSuggestion("pending");
  };

  return (
    <section id="lab" className={styles.labSection}>
      <div id={product === "lyra" ? "gw-routing" : undefined} className={styles.labWrap}>
        <div className={styles.labIntro}>
          <p className={styles.labEyebrow}>{zh ? "交互演练" : "TRY IT OUT"}</p>
          <h2 id={product === "lyra" ? "gw-routing-heading" : undefined}>
            {product === "lyra"
              ? zh
                ? "为评审选择调用方式"
                : "Choose how to route a review"
              : zh
                ? "先改好建议，再发给助手"
                : "Make a suggestion your own"}
          </h2>
          <p>
            {product === "lyra"
              ? zh
                ? "以代码评审为例，切换编排方式，了解模型如何参与。"
                : "Explore how models participate in a code review request."
              : zh
                ? "助手回复后，按 Tab 采纳下一步建议，或按 Esc 忽略。手机上可以点选。"
                : "Press Tab to accept the suggested follow-up, or Esc to dismiss it. On a phone, tap either option."}
          </p>
        </div>
        {product === "lyra" ? (
          <div className={styles.labConsole}>
            <div className={styles.labConsoleHead}>
              <span>lyra/review</span>
              <span>{zh ? "代码评审示例" : "Code review example"}</span>
            </div>
            <div className={styles.labBody}>
              <div className={styles.labModes} role="group" aria-label={zh ? "编排方式" : "Orchestration mode"}>
                <button type="button" aria-pressed={mode === "auto"} onClick={() => setMode("auto")}>
                  Auto
                </button>
                <button type="button" aria-pressed={mode === "composition"} onClick={() => setMode("composition")}>
                  Composition
                </button>
              </div>
              <p className={styles.labModeDescription}>
                {mode === "auto"
                  ? zh
                    ? "路由模型从保存配置时可用的模型中选择，自动跳过当前不可用的候选。"
                    : "Auto chooses from the models available when you saved the configuration. It skips any that are now unavailable."
                  : zh
                    ? "候选模型提供建议，由合成器生成最终回复。最多可配置四个候选。"
                    : "Candidates provide suggestions and a synthesizer produces the final response. Configure up to four candidates."}
              </p>
              <div className={styles.labFlow} aria-live="polite">
                <div className={styles.labFlowStep}>
                  <span>{zh ? "请求" : "REQUEST"}</span>
                  <strong>{zh ? "评审代码" : "Review code"}</strong>
                </div>
                <ArrowRight className={styles.labFlowArrow} size={17} aria-hidden="true" />
                {mode === "auto" ? (
                  <div className={styles.labFlowStep}>
                    <span>{zh ? "路由模型" : "ROUTING MODEL"}</span>
                    <strong>{zh ? "选择可用模型" : "Select an available model"}</strong>
                  </div>
                ) : (
                  <>
                    <div className={styles.labFlowStep}>
                      <span>{zh ? "2 个候选" : "2 CANDIDATES"}</span>
                      <strong>
                        claude-example
                        <br />
                        gemini-example
                      </strong>
                    </div>
                    <ArrowRight className={styles.labFlowArrow} size={17} aria-hidden="true" />
                    <div className={styles.labFlowStep}>
                      <span>{zh ? "合成器" : "SYNTHESIZER"}</span>
                      <strong>gpt-example</strong>
                    </div>
                  </>
                )}
              </div>
              <p className={styles.labFootnote}>
                {zh
                  ? "按实际调用和用量计费。切换示例不会发起请求。"
                  : "Billing follows actual calls and usage. This example sends no requests."}
              </p>
            </div>
          </div>
        ) : (
          <div className={styles.labConsole}>
            <div className={styles.labConsoleHead}>
              <span>Solir</span>
              <span>{zh ? "本地交互示例" : "LOCAL EXAMPLE"}</span>
            </div>
            <div className={styles.labBody}>
              <div className={styles.labTask}>
                <span>{zh ? "当前任务" : "CURRENT TASK"}</span>
                <strong>{zh ? "核对 Orbit 接口文档" : "Check the Orbit API docs"}</strong>
              </div>
              <label className={styles.labLabel} htmlFor="lab-draft">
                {zh ? "草稿" : "Draft"}
              </label>
              <textarea
                ref={input}
                id="lab-draft"
                value={draft}
                placeholder={zh ? "在此编辑你的下一步…" : "Edit your next step here…"}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (offer && event.key === "Tab" && !event.shiftKey) {
                    event.preventDefault();
                    accept();
                  }
                  if (offer && event.key === "Escape") {
                    event.preventDefault();
                    setSuggestion("dismissed");
                  }
                }}
              />
              {offer ? (
                <div className={styles.labSuggestion}>
                  <div>
                    <span>{zh ? "建议" : "SUGGESTION"}</span>
                    <p>{suggestionText}</p>
                  </div>
                  <div className={styles.labActions}>
                    <button type="button" onClick={accept}>
                      {zh ? "采纳" : "Accept"} <kbd>Tab</kbd>
                    </button>
                    <button type="button" onClick={() => setSuggestion("dismissed")}>
                      {zh ? "忽略" : "Dismiss"} <kbd>Esc</kbd>
                    </button>
                  </div>
                </div>
              ) : (
                <div className={styles.labResult} aria-live="polite">
                  {suggestion === "pending"
                    ? zh
                      ? "正在编辑草稿。"
                      : "Editing your draft."
                    : suggestion === "accepted"
                      ? zh
                        ? "建议已加入草稿，可继续编辑。"
                        : "Suggestion added to your draft. Keep editing."
                      : zh
                        ? "建议已忽略。"
                        : "Suggestion dismissed."}
                </div>
              )}
              <div className={styles.labBottom}>
                <span>{zh ? "仅本地演示，不会发送内容。" : "Local demo only. Nothing is sent."}</span>
                <button type="button" onClick={reset}>
                  <RotateCcw size={14} aria-hidden="true" />
                  {zh ? "重置" : "Reset"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductLab({ product, locale }: { product: StoryProduct; locale: Locale }) {
  const zh = locale === "zh";
  return (
    <>
      <Details zh={zh} product={product} />
      <Lab zh={zh} product={product} />
    </>
  );
}
