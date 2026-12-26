"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Menu, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trapDialogTab } from "@/components/ui/dialog-focus";
import { getCapabilities } from "./content";
import { getRoleSolutions } from "./solutions-data";
import { useLocale } from "@/components/locale-provider";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import controls from "@/components/site-controls.module.css";
import { localizeHref } from "@/lib/i18n";
import { lyraRepositoryUrl } from "./products-data";
import { FooterContactColumn } from "./footer-contact";
import { getSiteNavigation, type NavigationItem, type NavigationMenu } from "./site-navigation";
import styles from "./site.module.css";

type DropdownKey = NavigationMenu["key"] | null;

function MenuLink({
  item, href, onClick, shortcut = false, current = false,
}: {
  item: NavigationItem;
  href: string;
  onClick: () => void;
  shortcut?: boolean;
  current?: boolean;
}) {
  const { title, icon: Icon, mark, detail } = item;
  const external = href.startsWith("https://");
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const props = {
    href,
    onClick,
    className: shortcut ? styles.menuShortcut : styles.menuRowLink,
    "aria-current": current ? "page" as const : undefined,
  };
  const content = (
    <>
      {mark && <span className={styles[mark]} aria-hidden="true" />}
      {Icon && <Icon size={shortcut ? 15 : 22} strokeWidth={1.7} aria-hidden="true" />}
      <span className={shortcut ? undefined : styles.menuRowBody}>
        {shortcut ? title : <strong>{title}</strong>}
        {detail && <span className={styles.menuRowDesc}>{detail}</span>}
      </span>
      {(!shortcut || external) && (
        <Arrow size={shortcut ? 14 : 16} className={shortcut ? undefined : styles.menuRowArrow} aria-hidden="true" />
      )}
    </>
  );
  if (external) return <a {...props} target="_blank" rel="noopener noreferrer">{content}</a>;
  if (href.startsWith("#")) return <a {...props}>{content}</a>;
  return <Link {...props}>{content}</Link>;
}

function useSiteCopy() {
  const locale = useLocale();
  return {
    locale,
    t: (en: string, zh: string) => (locale === "en" ? en : zh),
    href: (path: string) => localizeHref(path, locale),
    capabilities: getCapabilities(locale),
    solutions: getRoleSolutions(locale),
  };
}

export function Brand({ compact = false }: { compact?: boolean }) {
  const file = compact ? "logo-mark" : "logo-lockup";
  return (
    <span className={compact ? styles.brandMark : styles.brandLockup}>
      <Image
        className={styles.lightAsset}
        src={`/sites/fusion/brand/${file}.svg`}
        width={compact ? 26 : 152}
        height={compact ? 31 : 39}
        alt="SkyMythos.ai"
        loading="eager"
        unoptimized
      />
      <Image
        className={styles.darkAsset}
        src={`/sites/fusion/brand/${file}-dark.svg`}
        width={compact ? 26 : 152}
        height={compact ? 31 : 39}
        alt="SkyMythos.ai"
        loading="eager"
        unoptimized
      />
    </span>
  );
}

export function GitHubMark() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function SiteHeader() {
  const { locale, t, href, capabilities, solutions } = useSiteCopy();
  const pathname = usePathname() || "/";
  const base = pathname.replace(/^\/zh(?=\/|$)/, "").replace(/\/$/, "") || "/";
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const openMenuRef = useRef<DropdownKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hoverOpenedRef = useRef<{ key: DropdownKey; at: number }>({
    key: null,
    at: 0,
  });
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const isHome = base === "/";
  const { menus, products, solutionsMenu } = getSiteNavigation(locale, solutions);
  const isPricingActive = base.startsWith("/pricing");
  const isSecurityActive = base.startsWith("/security");
  const isDocsActive = base.startsWith("/docs");
  const githubLabel = t("SkyMythos on GitHub", "SkyMythos 的 GitHub 组织");

  const setMenuState = (next: DropdownKey) => {
    openMenuRef.current = next;
    setOpenMenu(next);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      if (menuPanel.current?.contains(document.activeElement)) return;
      setMenuState(null);
    }, 140);
  };

  const closeLanguagePopovers = () => {
    const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    for (const el of document.querySelectorAll<HTMLElement>("[data-language-menu]")) {
      if (hasPopover && el.matches(":popover-open")) {
        el.hidePopover();
      } else if (el.hasAttribute("data-open")) {
        el.removeAttribute("data-open");
      }
    }
  };

  const openDropdown = (key: Exclude<DropdownKey, null>) => {
    cancelClose();
    closeLanguagePopovers();
    if (openMenuRef.current !== key) {
      hoverOpenedRef.current = { key, at: performance.now() };
    }
    setMenuState(key);
  };

  const toggleMenu = (key: Exclude<DropdownKey, null>) => {
    cancelClose();
    closeLanguagePopovers();
    if (
      openMenuRef.current === key &&
      hoverOpenedRef.current.key === key &&
      performance.now() - hoverOpenedRef.current.at < 350
    ) {
      hoverOpenedRef.current = { key: null, at: 0 };
      return;
    }
    setMenuState(openMenuRef.current === key ? null : key);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        header.current &&
        !header.current.contains(event.target)
      ) {
        setMenuState(null);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menuPanel.current?.contains(document.activeElement)) {
        menuTrigger.current?.focus();
      }
      setMenuState(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      cancelClose();
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    const dialog = mobile.current;
    if (!mobileOpen || !dialog || dialog.open) return;
    dialog.showModal();
  }, [mobileOpen]);

  const closeMobile = () => mobile.current?.close();

  const closeDropdown = () => setMenuState(null);
  const renderMenuItem = (item: NavigationItem) => (
    <MenuLink
      key={item.path}
      item={item}
      href={href(item.path)}
      current={base === item.path}
      onClick={closeDropdown}
    />
  );

  return (
    <>
      {openMenu && (
        <div
          className={styles.headerScrim}
          aria-hidden="true"
          onClick={() => setMenuState(null)}
        />
      )}
      <header
        className={styles.header}
        ref={header}
        data-elevated={scrolled || Boolean(openMenu)}
        data-menu-open={Boolean(openMenu)}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        <div className={styles.headerInner}>
          <div className={styles.headerLeft}>
            <Link
              href={href("/")}
              className={styles.brandGroup}
              aria-label={t("SkyMythos home", "SkyMythos 首页")}
            >
              <Brand />
            </Link>
            <span className={styles.brandDivider} aria-hidden="true" />

            <nav aria-label={t("Main navigation", "主导航")} className={styles.desktopNav}>
              {menus.map(({ key, title, id, items, overview, shortcuts }) => {
                const expanded = openMenu === key;
                const active = base === "/" + key || base.startsWith("/" + key + "/")
                  || (key === "harness" && base.startsWith("/product/"));
                return (
                  <div
                    key={key}
                    className={styles.navDropdownHost}
                    data-menu={key}
                    onMouseEnter={() => openDropdown(key)}
                    onBlur={(event) => {
                      if (openMenuRef.current === key && !event.currentTarget.contains(event.relatedTarget)) {
                        closeDropdown();
                      }
                    }}
                  >
                    <button
                      ref={expanded ? menuTrigger : undefined}
                      type="button"
                      className={styles.navItem}
                      data-active={openMenu ? expanded : active}
                      aria-expanded={expanded}
                      aria-controls={id}
                      onClick={() => toggleMenu(key)}
                    >
                      {title}
                      <ChevronDown size={13} strokeWidth={1.75} className={styles.navChevron} aria-hidden="true" />
                    </button>
                    {expanded && (
                      <div
                        ref={menuPanel}
                        id={id}
                        className={styles.dropdownPanel}
                        role="region"
                        aria-label={title}
                      >
                        {overview && renderMenuItem(overview)}
                        <div className={styles.menuRows}>{items.map(renderMenuItem)}</div>
                        <div className={styles.menuShortcuts}>
                          {shortcuts.map(item => (
                            <MenuLink
                              key={item.path}
                              item={item}
                              href={href(item.path)}
                              shortcut
                              onClick={closeDropdown}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              <Link
                href={href("/pricing")}
                className={styles.navItem}
                data-active={isPricingActive}
                onMouseEnter={scheduleClose}
              >
                {t("Pricing", "定价")}
              </Link>

              <Link
                href={href("/security")}
                className={styles.navItem}
                data-active={isSecurityActive}
                onMouseEnter={scheduleClose}
              >
                {t("Security", "安全合规")}
              </Link>
            </nav>
          </div>

          <div className={styles.headerActions}>
            <div className={styles.utilityGroup} onMouseEnter={scheduleClose}>
              <a
                href="https://github.com/skymythos"
                className={controls.iconControl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={githubLabel}
                title={githubLabel}
              >
                <GitHubMark />
              </a>
              <ThemeToggle />
              <LanguageSwitch
                onOpenChange={(open) => {
                  if (open) setMenuState(null);
                }}
              />
            </div>
            <span className={styles.clusterDivider} aria-hidden="true" />
            <Link
              href={href("/docs")}
              className={styles.docsNavLink}
              data-active={isDocsActive}
              onMouseEnter={scheduleClose}
            >
              <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
              {t("Docs", "产品文档")}
            </Link>
            <Link
              className={styles.headerCta}
              href={href("/poc")}
              onMouseEnter={scheduleClose}
            >
              {t("Book a Demo", "预约演示")}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className={styles.mobileToggle}
              ref={trigger}
              aria-label={t("Open navigation", "打开导航")}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <dialog
            ref={mobile}
            className={styles.mobileDialog}
            aria-label={t("Site navigation", "网站导航")}
            onKeyDown={trapDialogTab}
            onClose={() => {
              setMobileOpen(false);
              trigger.current?.focus();
            }}
          >
            <div className={styles.mobileDialogHeader}>
              <Link href={href("/")} onClick={closeMobile}>
                <Brand />
              </Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("Close navigation", "关闭导航")}
                onClick={closeMobile}
                autoFocus
              >
                <X />
              </Button>
            </div>
            <nav aria-label={t("Mobile navigation", "移动导航")}>
              <p>{t("Our Products", "产品")}</p>
              {products.map(item => (
                <MenuLink key={item.path} item={item} href={href(item.path)} onClick={closeMobile} />
              ))}
              <p className={styles.mobileSectionLabel}>{t("Solutions by role", "岗位解决方案")}</p>
              <div className={styles.mobileRoles}>
                {solutionsMenu.items.map(({ path, title, icon: Icon }) => (
                  <Link key={path} href={href(path)} onClick={closeMobile}>
                    {Icon && <Icon size={18} strokeWidth={1.7} aria-hidden="true" />}
                    {title}
                  </Link>
                ))}
              </div>
              <div className={styles.mobileShortcuts}>
                {solutionsMenu.shortcuts.map(({ path, title }) => (
                  <Link key={path} href={href(path)} onClick={closeMobile}>
                    {title} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
              <div className={styles.mobileOther}>
                <Link href={isHome ? "#developers" : href("/#developers")} onClick={closeMobile}>
                  {t("Developers", "开发者")}
                </Link>
                <Link href={isHome ? "#about" : href("/#about")} onClick={closeMobile}>
                  {t("About us", "关于我们")}
                </Link>
                <Link href={href("/")} onClick={closeMobile}>
                  {t("Home", "官网首页")}
                </Link>
                <Link href={href("/harness#editions")} onClick={closeMobile}>
                  {t("Harness editions", "Harness 版本对比")}
                </Link>
                <Link href={href("/pricing")} onClick={closeMobile}>
                  {t("Pricing", "定价")}
                </Link>
                <Link href={href("/security")} onClick={closeMobile}>
                  {t("Privacy & security", "安全合规")}
                </Link>
                <Link href={href("/docs")} onClick={closeMobile}>
                  {t("Documentation", "产品文档")}
                </Link>
                <Link href={href("/whitepaper")} onClick={closeMobile}>
                  {t("Harness whitepaper", "Harness 白皮书")}
                </Link>
                <Link href={href("/ai-gateway/whitepaper")} onClick={closeMobile}>
                  {t("Gateway whitepaper", "网关白皮书")}
                </Link>
              </div>
              <p className={styles.mobileSectionLabel}>{t("Harness features", "Harness 功能")}</p>
              <div className={styles.mobileRoles}>
                {capabilities.map((item) => (
                  <Link
                    key={item.slug}
                    href={href(`/product/${item.slug}`)}
                    onClick={closeMobile}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <Link
                className={styles.primaryLink}
                href={href("/poc")}
                onClick={closeMobile}
              >
                {t("Book a Demo", "预约演示")} <ArrowRight size={16} />
              </Link>
            </nav>
          </dialog>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  const { t, href, capabilities } = useSiteCopy();
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerIdentity}>
          <Link href={href("/")} aria-label={t("SkyMythos home", "SkyMythos 首页")}>
            <Brand />
          </Link>
          <p>
            {t(
              "AI tools for developers and teams, from local coding to enterprise deployment.",
              "为开发者和企业打造 AI 工具，支持本地开发、模型接入和智能体私有化部署。",
            )}
          </p>
        </div>
        <div>
          <h3>{t("Products", "产品")}</h3>
          <Link href={href("/harness")}>SkyMythos Harness</Link>
          <Link href={href("/ai-gateway")}>AI-Gateway</Link>
          <Link href={href("/solir")}>Solir</Link>
          <a href="https://apigo.ai" target="_blank" rel="noopener noreferrer">
            APIGO Cloud
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          {capabilities.slice(0, 3).map((item) => (
            <Link href={href(`/product/${item.slug}`)} key={item.slug}>
              {item.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>{t("Solutions & security", "方案与安全")}</h3>
          <Link href={href("/solutions")}>{t("All solutions", "全部解决方案")}</Link>
          <Link href={href("/solutions/engineering")}>{t("Engineering & R&D", "产研工程")}</Link>
          <Link href={href("/solutions/hr")}>{t("Human Resources", "HR 协同")}</Link>
          <Link href={href("/solutions/finance")}>{t("Finance & Audit", "财务审计")}</Link>
          <Link href={href("/security")}>{t("Privacy & Security", "安全合规")}</Link>
          <Link href={href("/pricing")}>{t("Pricing & Licensing", "定价说明")}</Link>
        </div>
        <div>
          <h3>{t("Resources", "文档与开源")}</h3>
          <Link href={href("/#developers")}>{t("Developers", "开发者")}</Link>
          <Link href={href("/docs")}>{t("Harness Docs", "Harness 文档")}</Link>
          <Link href={href("/docs/lyra")}>{t("AI-Gateway Docs", "AI-Gateway 文档")}</Link>
          <Link href={href("/docs/solir")}>{t("Solir Docs", "Solir 文档")}</Link>
          <Link href={href("/whitepaper")}>{t("Harness Whitepaper", "Harness 白皮书")}</Link>
          <Link href={href("/ai-gateway/whitepaper")}>{t("AI-Gateway Whitepaper", "AI-Gateway 白皮书")}</Link>
          <a
            href={lyraRepositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("AI-Gateway GitHub", "AI-Gateway GitHub")}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/skymythos/Solir"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Solir GitHub", "Solir GitHub")}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
        <FooterContactColumn />
      </div>
      <div className={styles.footerBottom}>
        <span>© 2026 SkyMythos.ai</span>
        <Link href={href("/privacy")}>{t("Privacy Notice", "隐私说明")}</Link>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { t } = useSiteCopy();
  return (
    <div className={styles.fusionSite}>
      <a href="#main-content" className={styles.skipLink}>
        {t("Skip to main content", "跳至主要内容")}
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
