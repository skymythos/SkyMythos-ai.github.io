"use client";

import { ArrowUpRight, Check, Download, Laptop, Monitor, Smartphone, SquareTerminal, X, type LucideIcon } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";
import release from "../../../../public/solir-release.json";
import site from "./site.module.css";
import styles from "./solir-download.module.css";

type Platform = { name: string; icon: LucideIcon; format?: string };

const dialogId = "solir-download";
const macInstallers = release.installers.map(({ arch, size, url }) => ({
  chip: arch === "arm64" ? "Apple Silicon" : "Intel",
  size: `${(size / 1_000_000).toFixed(1)} MB`,
  url,
}));
const noSubscription = () => () => {};
const desktop: Platform[] = [
  { name: "macOS", icon: Laptop, format: "Apple Silicon / Intel" },
  { name: "Windows", icon: Monitor, format: "EXE / MSI" },
  { name: "Linux", icon: SquareTerminal, format: "DEB / AppImage" },
];
const mobile: Platform[] = [
  { name: "iOS", icon: Smartphone },
  { name: "Android", icon: Smartphone },
];

function devicePlatform() {
  const { userAgent, maxTouchPoints } = navigator;
  if (/Android/.test(userAgent)) return "Android";
  if (/iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) return "iOS";
  if (/Windows/.test(userAgent)) return "Windows";
  if (/Linux/.test(userAgent)) return "Linux";
  return "macOS";
}

export function SolirDownloadButton({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <button
      type="button"
      className={className ?? `${site.primaryLink} ${styles.trigger}`}
      aria-haspopup="dialog"
      aria-controls={dialogId}
      onClick={() => {
        const dialog = document.getElementById(dialogId);
        if (dialog instanceof HTMLDialogElement) dialog.showModal();
      }}
    >
      <Download size={17} aria-hidden="true" />
      {locale === "zh" ? "下载 Solir" : "Download Solir"}
    </button>
  );
}

function MacDownloads({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const channel = release.prerelease ? (zh ? "预发布版" : "Pre-release") : (zh ? "正式版" : "Stable");
  return (
    <>
      <div className={styles.installers}>
        {macInstallers.map(({ chip, url, size }) => (
          <a
            key={chip}
            className={site.primaryLink}
            href={url}
            aria-label={zh ? `下载 ${chip} 版 DMG，${size}` : `Download DMG for ${chip}, ${size}`}
          >
            <span><Download size={16} aria-hidden="true" />{chip}</span>
            <small>DMG · {size}</small>
          </a>
        ))}
      </div>
      <div className={styles.release}>
        <span id="solir-download-status">{release.tag} · {channel}</span>
        <div>
          <a href={release.notesUrl} target="_blank" rel="noopener noreferrer">
            {zh ? "安装说明" : "Install notes"} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          {release.checksumUrl && <a href={release.checksumUrl}>SHA-256</a>}
        </div>
      </div>
    </>
  );
}

export function SolirDownloadDialog({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const device = useSyncExternalStore(noSubscription, devicePlatform, () => "macOS");
  const [platform, setPlatform] = useState<string>();
  const selected = platform ?? device;
  const groups = [
    { label: zh ? "桌面端" : "Desktop", options: desktop },
    { label: zh ? "移动端" : "Mobile", options: mobile },
  ];

  return (
    <dialog
      id={dialogId}
      data-top-layer-dialog=""
      className={styles.dialog}
      aria-labelledby="solir-download-title"
      aria-describedby="solir-download-status"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <form method="dialog" className={styles.panel}>
        <div className={styles.heading}>
          <span className={site.solirMark} aria-hidden="true" />
          <h2 id="solir-download-title">{zh ? "下载 Solir" : "Download Solir"}</h2>
          <button type="submit" className={styles.close} aria-label={zh ? "关闭" : "Close"}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {groups.map(({ label, options }) => (
          <fieldset key={label} className={styles.group}>
            <legend>{label}</legend>
            {options.map(({ name, icon: Icon, format }) => (
              <label key={name} className={styles.option}>
                <input
                  type="radio"
                  name="platform"
                  value={name}
                  checked={selected === name}
                  onChange={() => setPlatform(name)}
                />
                <Icon size={17} aria-hidden="true" />
                {name}
                {format && <span>{format}</span>}
                <Check size={16} className={styles.check} aria-hidden="true" />
              </label>
            ))}
          </fieldset>
        ))}
        <div aria-live="polite">
          {selected === "macOS" ? (
            <MacDownloads locale={locale} />
          ) : (
            <button type="button" className={styles.pending} disabled>
              <Download size={16} aria-hidden="true" />
              <span id="solir-download-status">
                {zh ? `${selected} 版暂未开放下载` : `${selected} · Not yet available`}
              </span>
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
