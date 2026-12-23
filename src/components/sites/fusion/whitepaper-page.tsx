import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { harnessScreenRoot, lyraScreenRoot } from "@/lib/screenshot-roots";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getPublication, type Paper } from "./whitepaper-publication-data";
import type { IllustratedSheet } from "./whitepaper-publication-types";
import { WhitepaperTools } from "./whitepaper-tools";
import styles from "./whitepaper.module.css";

const folio = (value: number) => String(value).padStart(2, "0");

function CoverIllustration({ gateway }: { gateway: boolean }) {
  return (
    <svg viewBox="0 0 720 302" className={styles.art} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="ink" x1="0" y1="0" x2="1" y2="0.3">
          <stop stopColor={gateway ? "#26106d" : "#002279"} />
          <stop offset="0.55" stopColor={gateway ? "#7952e6" : "#215fff"} />
          <stop offset="1" stopColor={gateway ? "#ed87c4" : "#17afcb"} />
        </linearGradient>
      </defs>
      <rect width="720" height="302" fill="currentColor" />
      <g stroke="url(#ink)" strokeWidth="1.7">
        {Array.from({ length: 64 }, (_, i) => {
          const y = i * 4;
          const d = gateway
            ? `M-4 ${16 + y} C210 ${12 + y} 214 ${392 - y} 360 ${238 - y} S535 ${27 + y} 724 ${24 + y}`
            : `M-4 ${106 + y} L204 ${12 + y} Q228 ${1 + y} 252 ${16 + y} L438 ${206 - y} Q468 ${222 - y} 500 ${204 - y} L724 ${92 - y}`;
          return <path key={i} d={d} />;
        })}
      </g>
    </svg>
  );
}

function Exhibit({ page, directory, locale }: { page: IllustratedSheet; directory: string; locale: Locale }) {
  if (page.figure) {
    const { file, alt, caption } = page.figure;
    const src = `${directory}/${locale}/${file}`;
    return (
      <figure className={styles.figure}>
        <a href={src} target="_blank" rel="noopener" aria-label={locale === "zh" ? `查看原图，${alt}` : `Open full size, ${alt}`}>
          <Image src={src} alt={alt} width={1440} height={900} loading="eager" unoptimized />
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
        <figcaption>{caption}</figcaption>
      </figure>
    );
  }
  const { headers, rows } = page.table;
  return (
    <table className={styles.matrix}>
      <thead>
        <tr>{headers.map(label => <th scope="col" key={label}>{label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(([name, ...details]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {details.map((detail, column) => (
              <td key={headers[column + 1]} data-label={headers[column + 1]}>{detail}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function WhitepaperPage({ locale, paper }: { locale: Locale; paper: Paper }) {
  const zh = locale === "zh";
  const gateway = paper === "gateway";
  const { subject, title, summary, audience, pages } = getPublication(paper, locale);
  const directory = gateway ? `${lyraScreenRoot}/lyra-whitepaper` : `${harnessScreenRoot}/whitepaper`;
  const href = (path: string) => localizeHref(path, locale);
  const entries = pages.flatMap(({ section, continuations = [], ...first }, index) =>
    [first, ...continuations].map((sheet, part) => ({
      sheet,
      section,
      start: part === 0,
      id: `page-${index + 3}${part ? `-${part + 1}` : ""}`,
    })),
  ).map((entry, index) => ({ ...entry, number: index + 3 }));
  const total = entries.length + 2;
  const sections = Object.entries(Object.groupBy(entries.filter(entry => entry.start), entry => entry.section));
  const footer = (number: number) => (
    <footer className={styles.footer}>
      <span>SkyMythos.ai · {subject}</span>
      <span>{folio(number)} / {total}</span>
    </footer>
  );

  return (
    <div className={styles.publication} data-edition={paper}>
      <WhitepaperTools locale={locale} gateway={gateway} />
      <main id="main-content" className={styles.stream} data-whitepaper="">
        <article id="page-1" className={styles.cover}>
          <header className={styles.masthead}>
            <Image src="/sites/fusion/brand/logo-lockup.svg" width={165} height={42} alt="SkyMythos.ai" loading="eager" decoding="sync" unoptimized />
            <span>{zh ? "2026 年 12 月" : "December 2026"}</span>
          </header>
          <div className={styles.coverText}>
            <div className={styles.kicker}>{subject}　/　{zh ? "产品白皮书" : "Product whitepaper"}</div>
            <h1>{title}</h1>
            <p>{summary}</p>
          </div>
          <CoverIllustration gateway={gateway} />
          <div className={styles.audience}>
            <strong>{zh ? "适合读者" : "For"}</strong>
            <span>{audience}</span>
          </div>
          <footer className={styles.footer}>
            <span>skymythos.ai{href(gateway ? "/ai-gateway/whitepaper" : "/whitepaper")}</span>
            <span>{zh ? `共 ${total} 页` : `${total} pages`}</span>
          </footer>
        </article>
        <article id="page-2" className={styles.toc}>
          <header className={styles.running}>
            <span>{subject}</span>
            <span>{zh ? "阅读指南" : "Reading guide"}</span>
          </header>
          <h2>{zh ? "目录" : "Contents"}</h2>
          <nav aria-label={zh ? "白皮书目录" : "Whitepaper contents"}>
            {sections.map(([section, items], index) => (
              <section key={section}>
                <h3><span>{folio(index + 1)}</span>{section}</h3>
                {items?.map(item => (
                  <a key={item.id} href={`#${item.id}`}>
                    <span>{item.sheet.title}</span>
                    <span>{folio(item.number)}</span>
                  </a>
                ))}
              </section>
            ))}
          </nav>
          {footer(2)}
        </article>
        {entries.map(({ id, number, section, sheet }) => (
          <article key={id} id={id} className={styles.chapter} data-illustrated={"body" in sheet ? undefined : Boolean(sheet.figure)}>
            <header className={styles.running}>
              <span>{subject}</span>
              <span>{section}</span>
            </header>
            <h2>{sheet.title}</h2>
            <p className={styles.lead}>{sheet.lead}</p>
            {"body" in sheet ? (
              <div className={styles.prose}>
                {sheet.body.map(({ heading, paragraphs }) => (
                  <section key={heading}>
                    <h3>{heading}</h3>
                    {paragraphs.map(text => <p key={text}>{text}</p>)}
                  </section>
                ))}
              </div>
            ) : (
              <>
                <Exhibit page={sheet} directory={directory} locale={locale} />
                <div className={styles.points}>
                  {sheet.points.map(([heading, text]) => (
                    <section key={heading}>
                      <h3>{heading}</h3>
                      <p>{text}</p>
                    </section>
                  ))}
                </div>
                <aside className={styles.takeaway}>
                  <h3>{sheet.takeaway[0]}</h3>
                  <p>{sheet.takeaway[1]}</p>
                </aside>
              </>
            )}
            {number === total && (
              <div className={styles.links}>
                <Link href={href("/poc")}>{zh ? "预约演示" : "Book a demo"} <ArrowUpRight size={15} /></Link>
                <Link href={href(gateway ? "/docs/lyra" : "/docs")}>{zh ? "产品文档" : "Documentation"}</Link>
                <Link href={href(gateway ? "/whitepaper" : "/ai-gateway/whitepaper")}>
                  {gateway ? "SkyMythos Harness" : "Lyra Gateway"} {zh ? "白皮书" : "whitepaper"}
                </Link>
                <a href="mailto:support@skymythos.ai">support@skymythos.ai</a>
              </div>
            )}
            {footer(number)}
          </article>
        ))}
      </main>
    </div>
  );
}
