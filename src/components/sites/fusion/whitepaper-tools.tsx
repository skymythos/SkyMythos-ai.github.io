"use client";

import Link from "next/link";
import { ArrowLeft, List, Printer } from "lucide-react";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { localizeHref, type Locale } from "@/lib/i18n";
import styles from "./whitepaper.module.css";

export function WhitepaperTools({ locale, gateway }: { locale: Locale; gateway: boolean }) {
  const zh = locale === "zh";
  const print = zh ? "打印 / 导出 PDF" : "Print / Export PDF";
  const contents = zh ? "目录" : "Contents";
  return (
    <nav className={styles.toolbar} aria-label={zh ? "白皮书操作" : "Whitepaper actions"}>
      <Link href={localizeHref(gateway ? "/ai-gateway" : "/", locale)} className={styles.back}>
        <ArrowLeft size={16} aria-hidden="true" />
        {gateway ? "Lyra Gateway" : "SkyMythos.ai"}
      </Link>
      <a href="#page-2" aria-label={contents} className={styles.contentsLink}>
        <List size={16} aria-hidden="true" />
        <span>{contents}</span>
      </a>
      <ThemeToggle compact />
      <LanguageSwitch compact />
      <button type="button" className={styles.print} aria-label={print} onClick={() => window.print()}>
        <Printer size={16} aria-hidden="true" />
        <span>{print}</span>
      </button>
    </nav>
  );
}
