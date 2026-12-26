"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  ExternalLink,
  MessageSquarePlus,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import styles from "./doc-feedback.module.css";

const GITHUB_NEW_ISSUE_URL =
  "https://github.com/skymythos/SkyMythos-ai.github.io/issues/new";
const SITE_ORIGIN = "https://skymythos.ai";
const SELECTION_ROOT_SELECTOR = "[data-doc-selection-root]";
const MAX_QUOTE_CHARS = 500;
const MAX_TITLE_SNIPPET_CHARS = 32;

type Opinion = "helpful" | "unhelpful";

type SelectionSelectionMeta = {
  text: string;
  sectionId?: string;
  sectionTitle?: string;
};

type SelectionRect = {
  top: number;
  bottom: number;
  left: number;
  width: number;
  viewportWidth: number;
  viewportHeight: number;
};

type SelectionSnapshot = SelectionSelectionMeta & {
  rect: SelectionRect;
};

type SelectionState =
  | { mode: "idle" }
  | { mode: "trigger"; snapshot: SelectionSnapshot }
  | { mode: "composing"; snapshot: SelectionSnapshot };

async function copyToClipboard(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      /* Ignore clipboard denial when browser restricts writeText. */
    }
  }
  return false;
}

function buildIssueUrl({
  locale,
  pageTitle,
  pagePath,
  opinion,
  selection,
  comment,
}: {
  locale: Locale;
  pageTitle: string;
  pagePath: string;
  opinion?: Opinion;
  selection?: SelectionSelectionMeta;
  comment: string;
}): { issueUrl: string; issueBody: string } {
  const zh = locale === "zh";
  const normalizedPath = pagePath.endsWith("/") ? pagePath : `${pagePath}/`;
  const trimmedComment = comment.trim();

  if (selection) {
    const cleaned = selection.text.trim();
    const capped =
      cleaned.length > MAX_QUOTE_CHARS
        ? `${cleaned.slice(0, MAX_QUOTE_CHARS)}…`
        : cleaned;
    const quotedBlock = capped
      .split(/\r?\n/)
      .map((line) => `> ${line}`)
      .join("\n");
    const singleLine = cleaned.replace(/\s+/g, " ").trim();
    const shortSnippet =
      singleLine.length > MAX_TITLE_SNIPPET_CHARS
        ? `${singleLine.slice(0, MAX_TITLE_SNIPPET_CHARS)}…`
        : singleLine;
    const sectionSuffix = selection.sectionId ? `#${selection.sectionId}` : "";
    const sectionUrl = `${SITE_ORIGIN}${normalizedPath}${sectionSuffix}`;
    const sectionLabel = selection.sectionTitle
      ? ` § ${selection.sectionTitle}`
      : "";
    const pageDisplay = selection.sectionTitle
      ? `${pageTitle} — ${selection.sectionTitle}`
      : pageTitle;

    const issueTitle = `[Docs Comment] ${pageTitle}${sectionLabel} — "${shortSnippet}"`;
    const issueBody = zh
      ? [
          "## 文档页面",
          `- 页面：[${pageDisplay}](${sectionUrl})`,
          `- 路径：\`${normalizedPath}${sectionSuffix}\``,
          "- 语言：zh-CN",
          "- 类型：📝 划线评论",
          "",
          "## 划线原文",
          quotedBlock,
          "",
          "## 评论与建议",
          trimmedComment || "（未填写补充说明）",
        ].join("\n")
      : [
          "## Documentation Page",
          `- Page: [${pageDisplay}](${sectionUrl})`,
          `- Path: \`${normalizedPath}${sectionSuffix}\``,
          "- Language: en",
          "- Type: 📝 Selection comment",
          "",
          "## Selected Text",
          quotedBlock,
          "",
          "## Comment",
          trimmedComment || "(No additional comment provided)",
        ].join("\n");

    const params = new URLSearchParams({
      template: "docs_feedback.md",
      labels: "documentation,feedback",
      title: issueTitle,
      body: issueBody,
    });

    return {
      issueUrl: `${GITHUB_NEW_ISSUE_URL}?${params.toString()}`,
      issueBody,
    };
  }

  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const activeOpinion = opinion ?? "helpful";
  const ratingLabel = zh
    ? activeOpinion === "helpful"
      ? "有帮助"
      : "需改进"
    : activeOpinion === "helpful"
      ? "Helpful"
      : "Needs improvement";

  const issueTitle = `[Docs Feedback] ${pageTitle} (${ratingLabel})`;
  const issueBody = zh
    ? [
        "## 文档页面",
        `- 页面：[${pageTitle}](${canonicalUrl})`,
        `- 路径：\`${normalizedPath}\``,
        "- 语言：zh-CN",
        `- 评价：${activeOpinion === "helpful" ? "👍 有帮助" : "👎 需改进"}`,
        "",
        "## 反馈内容",
        trimmedComment || "（未填写补充说明）",
      ].join("\n")
    : [
        "## Documentation Page",
        `- Page: [${pageTitle}](${canonicalUrl})`,
        `- Path: \`${normalizedPath}\``,
        "- Language: en",
        `- Rating: ${activeOpinion === "helpful" ? "👍 Helpful" : "👎 Needs improvement"}`,
        "",
        "## Feedback",
        trimmedComment || "(No additional comment provided)",
      ].join("\n");

  const params = new URLSearchParams({
    template: "docs_feedback.md",
    labels: "documentation,feedback",
    title: issueTitle,
    body: issueBody,
  });

  return {
    issueUrl: `${GITHUB_NEW_ISSUE_URL}?${params.toString()}`,
    issueBody,
  };
}

function isIgnoredSelectionNode(node: Node | null): boolean {
  if (!node) return false;
  const el =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as HTMLElement)
      : node.parentElement;
  return Boolean(
    el?.closest("button, input, textarea, select, [data-doc-feedback-ignore]"),
  );
}

function cleanHeadingText(heading: HTMLElement): string {
  const anchorText = heading.querySelector("a[data-card]")?.textContent;
  if (anchorText) {
    return anchorText.replace(/\s+/g, " ").trim();
  }
  const clone = heading.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll("button, .sr-only, [aria-hidden='true']")
    .forEach((node) => node.remove());
  return (clone.textContent ?? "").replace(/\s+/g, " ").trim();
}

function resolveNearestSection(
  node: Node,
  root: HTMLElement,
): { sectionId?: string; sectionTitle?: string } {
  const startEl =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as HTMLElement)
      : node.parentElement;
  if (!startEl) return {};

  const directHeading = startEl.closest<HTMLElement>("h2[id], h3[id], h4[id]");
  if (directHeading && root.contains(directHeading)) {
    const title = cleanHeadingText(directHeading);
    return {
      sectionId: directHeading.id,
      sectionTitle: title || undefined,
    };
  }

  const headings = Array.from(
    root.querySelectorAll<HTMLElement>("h2[id], h3[id], h4[id]"),
  );
  let nearest: HTMLElement | null = null;
  for (const heading of headings) {
    const rel = heading.compareDocumentPosition(startEl);
    if ((rel & Node.DOCUMENT_POSITION_FOLLOWING) !== 0) {
      nearest = heading;
    } else {
      break;
    }
  }
  if (!nearest) return {};
  const title = cleanHeadingText(nearest);
  return {
    sectionId: nearest.id,
    sectionTitle: title || undefined,
  };
}

function readSelectionSnapshot(): SelectionSnapshot | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
    return null;
  }

  const text = selection.toString();
  if (text.trim().length < 2) {
    return null;
  }

  const root = document.querySelector<HTMLElement>(SELECTION_ROOT_SELECTOR);
  if (!root) {
    return null;
  }

  const range = selection.getRangeAt(0);
  if (
    !root.contains(range.commonAncestorContainer) ||
    isIgnoredSelectionNode(selection.anchorNode) ||
    isIgnoredSelectionNode(selection.focusNode)
  ) {
    return null;
  }

  let rawRect = range.getBoundingClientRect();
  if (rawRect.width === 0 && rawRect.height === 0) {
    const firstClientRect = range.getClientRects()[0];
    if (!firstClientRect) return null;
    rawRect = firstClientRect;
  }
  if (
    rawRect.width === 0 &&
    rawRect.height === 0
  ) {
    return null;
  }
  if (rawRect.bottom < 72 || rawRect.top > window.innerHeight) {
    return null;
  }

  const { sectionId, sectionTitle } = resolveNearestSection(
    range.startContainer,
    root,
  );

  return {
    text,
    sectionId,
    sectionTitle,
    rect: {
      top: rawRect.top,
      bottom: rawRect.bottom,
      left: rawRect.left,
      width: rawRect.width,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    },
  };
}

function DocSelectionPopover({
  locale,
  pageTitle,
  pagePath,
}: {
  locale: Locale;
  pageTitle: string;
  pagePath: string;
}) {
  const zh = locale === "zh";
  const textareaId = useId();
  const [selectionState, setSelectionState] = useState<SelectionState>({
    mode: "idle",
  });
  const [selectionComment, setSelectionComment] = useState("");
  const [selectionOpened, setSelectionOpened] = useState<{
    issueUrl: string;
    copied: boolean;
  } | null>(null);

  const isPointerDownRef = useRef(false);
  const evalTimerRef = useRef<number | null>(null);
  const composerRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const stateModeRef = useRef<SelectionState["mode"]>("idle");
  const commentRef = useRef("");
  const openedRef = useRef<{ issueUrl: string; copied: boolean } | null>(null);

  useEffect(() => {
    stateModeRef.current = selectionState.mode;
  }, [selectionState.mode]);

  useEffect(() => {
    commentRef.current = selectionComment;
  }, [selectionComment]);

  useEffect(() => {
    openedRef.current = selectionOpened;
  }, [selectionOpened]);

  useEffect(() => {
    if (selectionState.mode === "composing") {
      textareaRef.current?.focus();
    }
  }, [selectionState.mode]);

  useEffect(() => {
    const scheduleEvaluate = () => {
      if (evalTimerRef.current !== null) {
        window.clearTimeout(evalTimerRef.current);
      }
      evalTimerRef.current = window.setTimeout(() => {
        evalTimerRef.current = null;
        if (stateModeRef.current === "composing") return;
        const snapshot = readSelectionSnapshot();
        setSelectionState(
          snapshot ? { mode: "trigger", snapshot } : { mode: "idle" },
        );
      }, 30);
    };

    const handlePointerDown = (event: PointerEvent) => {
      isPointerDownRef.current = true;
      if (stateModeRef.current === "composing") {
        const target = event.target as Node | null;
        if (target && composerRef.current?.contains(target)) {
          return;
        }
        if (commentRef.current.trim() === "" && openedRef.current === null) {
          setSelectionState({ mode: "idle" });
          setSelectionComment("");
          setSelectionOpened(null);
        }
      }
    };

    const handlePointerUp = () => {
      isPointerDownRef.current = false;
      scheduleEvaluate();
    };

    const handlePointerCancel = () => {
      isPointerDownRef.current = false;
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === "Escape") return;
      scheduleEvaluate();
    };

    const handleSelectionChange = () => {
      if (stateModeRef.current !== "trigger" || isPointerDownRef.current) {
        return;
      }
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.toString().trim().length < 2) {
        setSelectionState({ mode: "idle" });
      }
    };

    const handleViewportChange = () => {
      if (stateModeRef.current === "trigger") {
        const snapshot = readSelectionSnapshot();
        setSelectionState(
          snapshot ? { mode: "trigger", snapshot } : { mode: "idle" },
        );
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && stateModeRef.current !== "idle") {
        setSelectionState({ mode: "idle" });
        setSelectionOpened(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointercancel", handlePointerCancel);
    document.addEventListener("mouseup", handlePointerUp);
    document.addEventListener("touchend", handlePointerUp, { passive: true });
    document.addEventListener("keyup", handleKeyUp);
    document.addEventListener("selectionchange", handleSelectionChange);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleViewportChange, { passive: true });
    window.addEventListener("resize", handleViewportChange, { passive: true });

    return () => {
      if (evalTimerRef.current !== null) {
        window.clearTimeout(evalTimerRef.current);
      }
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerCancel);
      document.removeEventListener("mouseup", handlePointerUp);
      document.removeEventListener("touchend", handlePointerUp);
      document.removeEventListener("keyup", handleKeyUp);
      document.removeEventListener("selectionchange", handleSelectionChange);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleViewportChange);
      window.removeEventListener("resize", handleViewportChange);
    };
  }, []);

  if (selectionState.mode === "idle" || typeof document === "undefined") {
    return null;
  }

  const { snapshot } = selectionState;
  const { rect } = snapshot;

  if (selectionState.mode === "trigger") {
    const centerX = Math.min(
      Math.max(84, rect.left + rect.width / 2),
      Math.max(84, rect.viewportWidth - 84),
    );
    const pillTop =
      rect.top >= 124
        ? rect.top - 44
        : Math.min(rect.viewportHeight - 48, rect.bottom + 8);

    return createPortal(
      <button
        type="button"
        data-doc-feedback-ignore=""
        className={styles.selectionPill}
        style={{ left: `${centerX}px`, top: `${pillTop}px` }}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          setSelectionComment("");
          setSelectionOpened(null);
          setSelectionState({ mode: "composing", snapshot });
        }}
      >
        <MessageSquarePlus size={14} aria-hidden="true" />
        <span>{zh ? "划线评论" : "Comment on selection"}</span>
      </button>,
      document.body,
    );
  }

  const selectionDraft = buildIssueUrl({
    locale,
    pageTitle,
    pagePath,
    selection: {
      text: snapshot.text,
      sectionId: snapshot.sectionId,
      sectionTitle: snapshot.sectionTitle,
    },
    comment: selectionComment,
  });

  const isMobileViewport = rect.viewportWidth <= 640;
  const cardWidth = Math.min(380, rect.viewportWidth - 24);
  const desktopLeft = Math.min(
    Math.max(12, rect.left),
    Math.max(12, rect.viewportWidth - cardWidth - 12),
  );
  const desktopTop =
    rect.bottom + 320 <= rect.viewportHeight
      ? Math.max(80, rect.bottom + 10)
      : Math.max(
          80,
          Math.min(rect.top - 310, Math.max(80, rect.viewportHeight - 340)),
        );

  const handleCloseComposer = () => {
    setSelectionState({ mode: "idle" });
    setSelectionComment("");
    setSelectionOpened(null);
  };

  const handleOpenSelectionIssue = () => {
    const { issueUrl, issueBody } = selectionDraft;
    setSelectionOpened({ issueUrl, copied: false });
    void copyToClipboard(issueBody).then((copied) => {
      if (copied) {
        setSelectionOpened({ issueUrl, copied: true });
      }
    });
  };

  return createPortal(
    <div
      ref={composerRef}
      role="dialog"
      aria-modal="false"
      aria-label={zh ? "划线评论" : "Comment on selection"}
      data-doc-feedback-ignore=""
      className={styles.composerCard}
      style={
        isMobileViewport
          ? undefined
          : { left: `${desktopLeft}px`, top: `${desktopTop}px` }
      }
    >
      <div className={styles.composerHeader}>
        <div className={styles.composerTitleGroup}>
          <p className={styles.composerTitle}>
            {zh ? "划线评论" : "Comment on selection"}
          </p>
          {snapshot.sectionTitle && (
            <span className={styles.sectionBadge} title={snapshot.sectionTitle}>
              § {snapshot.sectionTitle}
            </span>
          )}
        </div>
        <button
          type="button"
          className={styles.composerClose}
          aria-label={zh ? "关闭划线评论" : "Close selection comment"}
          onClick={handleCloseComposer}
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <blockquote className={styles.selectionQuote}>
        {snapshot.text.trim()}
      </blockquote>

      <label className={styles.fieldLabel} htmlFor={textareaId}>
        {zh
          ? "补充你对这段内容的疑问或修改建议"
          : "Add your question or suggested improvement"}
      </label>
      <textarea
        ref={textareaRef}
        id={textareaId}
        className={styles.textarea}
        rows={3}
        maxLength={1200}
        value={selectionComment}
        onChange={(event) => {
          setSelectionComment(event.target.value);
          if (selectionOpened) setSelectionOpened(null);
        }}
        placeholder={
          zh
            ? "例如：这里的参数含义不够清晰、步骤顺序需要调整…"
            : "For example: parameter details are unclear, or a step is missing..."
        }
      />
      <p className={styles.hint}>
        {zh
          ? "提示：评论将作为公开 GitHub Issue 提交，请勿包含密钥、Token 或内部敏感资料。"
          : "Note: Comments open a public GitHub Issue. Do not include secrets, tokens, or private data."}
      </p>

      <div className={styles.actions}>
        <a
          href={selectionDraft.issueUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.submitButton}
          onClick={handleOpenSelectionIssue}
        >
          <span>{zh ? "前往 GitHub 提交评论" : "Open GitHub Issue"}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
        <button
          type="button"
          className={styles.cancelButton}
          onClick={handleCloseComposer}
        >
          {zh ? "取消" : "Cancel"}
        </button>
      </div>

      {selectionOpened && (
        <div className={styles.statusBox} role="status">
          <Check size={15} className={styles.statusIcon} aria-hidden="true" />
          <p className={styles.statusText}>
            {zh ? (
              <>
                已在新标签页打开包含划线引用的 GitHub Issue 草稿
                {selectionOpened.copied ? "（评论正文也已复制到剪贴板）" : ""}
                ，请在 GitHub 页面点击 Submit new issue 完成发布。{" "}
                <a
                  href={selectionOpened.issueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.statusLink}
                >
                  重新打开 Issue 草稿
                </a>
              </>
            ) : (
              <>
                Opened a pre-filled GitHub Issue draft with your selected quote
                in a new tab
                {selectionOpened.copied
                  ? " and copied the draft to the clipboard"
                  : ""}
                . Click Submit new issue on GitHub to publish it.{" "}
                <a
                  href={selectionOpened.issueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.statusLink}
                >
                  Reopen Issue draft
                </a>
              </>
            )}
          </p>
        </div>
      )}
    </div>,
    document.body,
  );
}

/**
 * Renders an inline documentation feedback widget and text-selection comment
 * popover that open pre-filled GitHub Issue drafts without requiring a backend.
 */
export function DocFeedback({
  locale,
  pageTitle,
  pagePath,
}: {
  locale: Locale;
  pageTitle: string;
  pagePath: string;
}) {
  const zh = locale === "zh";
  const textareaId = useId();
  const [opinion, setOpinion] = useState<Opinion | null>(null);
  const [comment, setComment] = useState("");
  const [openedState, setOpenedState] = useState<{
    issueUrl: string;
    copied: boolean;
  } | null>(null);

  const handleSelectOpinion = (next: Opinion) => {
    if (opinion === next && comment.trim() === "" && openedState === null) {
      setOpinion(null);
      return;
    }
    setOpinion(next);
    setOpenedState(null);
  };

  const issueDraft = opinion
    ? buildIssueUrl({
        locale,
        pageTitle,
        pagePath,
        opinion,
        comment,
      })
    : null;

  const handleOpenIssue = () => {
    if (!issueDraft) return;
    const { issueUrl, issueBody } = issueDraft;
    setOpenedState({ issueUrl, copied: false });
    void copyToClipboard(issueBody).then((copied) => {
      if (copied) {
        setOpenedState({ issueUrl, copied: true });
      }
    });
  };

  return (
    <>
      <DocSelectionPopover
        locale={locale}
        pageTitle={pageTitle}
        pagePath={pagePath}
      />
      <section
        className={styles.container}
        data-doc-feedback-ignore=""
        aria-label={zh ? "文档反馈" : "Documentation feedback"}
      >
        <div className={styles.promptRow}>
          <div className={styles.promptCopy}>
            <p className={styles.promptTitle}>
              {zh ? "这篇文档对你有帮助吗？" : "Was this page helpful?"}
            </p>
            <p className={styles.promptSubhint}>
              {zh
                ? "也可在正文中直接划线选中文字，针对具体段落提交评论。"
                : "Tip: Highlight any passage in the article to comment on specific text."}
            </p>
          </div>
          <div className={styles.ratingGroup}>
            <button
              type="button"
              className={`${styles.ratingButton} ${
                opinion === "helpful" ? styles.ratingButtonActive : ""
              }`}
              aria-pressed={opinion === "helpful"}
              onClick={() => handleSelectOpinion("helpful")}
            >
              <ThumbsUp size={14} aria-hidden="true" />
              <span>{zh ? "有帮助" : "Yes"}</span>
            </button>
            <button
              type="button"
              className={`${styles.ratingButton} ${
                opinion === "unhelpful" ? styles.ratingButtonActive : ""
              }`}
              aria-pressed={opinion === "unhelpful"}
              onClick={() => handleSelectOpinion("unhelpful")}
            >
              <ThumbsDown size={14} aria-hidden="true" />
              <span>{zh ? "需改进" : "Could be better"}</span>
            </button>
          </div>
        </div>

        {opinion !== null && issueDraft !== null && (
          <div className={styles.panel}>
            <label className={styles.fieldLabel} htmlFor={textareaId}>
              {zh
                ? opinion === "helpful"
                  ? "欢迎补充哪些内容对你有帮助，或还有什么改进建议（选填）"
                  : "请告诉我们哪里不清楚、有误或缺失（将为你生成 GitHub Issue 草稿）"
                : opinion === "helpful"
                  ? "What worked well, or what else could we improve? (optional)"
                  : "What was unclear, inaccurate, or missing? (opens a GitHub Issue draft)"}
            </label>
            <textarea
              id={textareaId}
              className={styles.textarea}
              rows={3}
              maxLength={1500}
              value={comment}
              onChange={(event) => {
                setComment(event.target.value);
                if (openedState) setOpenedState(null);
              }}
              placeholder={
                zh
                  ? "例如：哪一步操作不够清楚、参数或截图需要补充…"
                  : "For example: unclear steps, missing parameters, or outdated screenshots..."
              }
            />
            <p className={styles.hint}>
              {zh
                ? "提示：反馈通过公开 GitHub Issue 提交，请勿包含密钥、Token 或内部敏感资料。"
                : "Note: Feedback opens a public GitHub Issue. Do not include secrets, tokens, or private data."}
            </p>
            <div className={styles.actions}>
              <a
                href={issueDraft.issueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.submitButton}
                onClick={handleOpenIssue}
              >
                <span>
                  {zh ? "前往 GitHub 提交 Issue" : "Open GitHub Issue"}
                </span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={() => setOpinion(null)}
              >
                {zh ? "收起" : "Cancel"}
              </button>
            </div>
            {openedState && (
              <div className={styles.statusBox} role="status">
                <Check
                  size={15}
                  className={styles.statusIcon}
                  aria-hidden="true"
                />
                <p className={styles.statusText}>
                  {zh ? (
                    <>
                      已在新标签页打开预填好的 GitHub Issue 草稿
                      {openedState.copied ? "（反馈内容也已复制到剪贴板）" : ""}
                      ，请在 GitHub 页面点击 Submit new issue 完成提交。{" "}
                      <a
                        href={openedState.issueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.statusLink}
                      >
                        重新打开 Issue 草稿
                      </a>
                    </>
                  ) : (
                    <>
                      Opened a pre-filled GitHub Issue draft in a new tab
                      {openedState.copied
                        ? " and copied your feedback to the clipboard"
                        : ""}
                      . Click Submit new issue on GitHub to publish it.{" "}
                      <a
                        href={openedState.issueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.statusLink}
                      >
                        Reopen Issue draft
                      </a>
                    </>
                  )}
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
