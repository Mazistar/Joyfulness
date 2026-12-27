"use client";

import Link from "@/components/plain-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";

const NAV_ITEMS = [
  { href: "/articles", label: "הבלוג" },
  { href: "/#questionnaire", label: "המכתב שלך" },
  { href: "/book", label: "משוגעת" },
  { href: "/talks", label: "הרצאות" },
  { href: "/mivchan", label: "גם את משוגעת?" },
  { href: "/about", label: "מי אני" },
];

const MEET_HREF = "/#meet";

type SiteHeaderProps = {
  /** Classes that set the header's look on each page (e.g. "magazine-header", "inner-header article-header"). */
  className?: string;
};

export default function SiteHeader({ className = "inner-header" }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const isHome = className.includes("magazine-header");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const goHome = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={`${className} site-nav${open ? " is-open" : ""}`}>
      <a className="skip-link" href={isHome ? "#top" : "#main"}>דלגי לתוכן</a>
      <Link className={isHome ? "logo-link" : "article-brand"} href="/" onClick={goHome} aria-label="מזל טוב סולומון — דף הבית">
        <span className="name-logo">
          <img src="/images/mark-woman.png" alt="" aria-hidden="true" />
          <span><b>מזל טוב סולומון</b><small>החיים, בגוף ראשון</small></span>
        </span>
      </Link>

      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <nav id="site-menu" aria-label="ניווט ראשי">
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
        ))}
        <Link className="nav-meet" href={MEET_HREF} onClick={close}>מפגש אישי</Link>
      </nav>

      <Link className="header-question" href={MEET_HREF}>מפגש אישי</Link>
    </header>
  );
}
