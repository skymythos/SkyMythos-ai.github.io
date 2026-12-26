"use client";

import { Blocks, ChevronDown, Users } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./harness-page.module.css";

export function HarnessDetails({
  id,
  title,
  children,
}: {
  id: "architecture" | "editions" | "technical" | "comparison";
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const Icon = id === "architecture" || id === "technical" ? Blocks : Users;

  useEffect(() => {
    const reveal = (hash: string) => {
      const target = document.getElementById(hash.slice(1));
      if (!target || !ref.current?.contains(target)) return;
      ref.current.open = true;
      target.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const onHashChange = () => reveal(location.hash);
    const onLink = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || !link.hash || link.target === "_blank") return;
      if (
        link.origin !== location.origin ||
        link.pathname.replace(/\/$/, "") !== location.pathname.replace(/\/$/, "")
      )
        return;
      reveal(link.hash);
    };
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onLink, true);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onLink, true);
    };
  }, []);

  return (
    <details className={styles.details} ref={ref} id={id} suppressHydrationWarning>
      <summary>
        <Icon size={23} />
        <h2 id={id === "editions" ? "harness-editions-heading" : undefined}>{title}</h2>
        <ChevronDown size={22} />
      </summary>
      {children}
    </details>
  );
}
