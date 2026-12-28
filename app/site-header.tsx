"use client";

import Link from "@/components/plain-link";
import { useEffect, useRef, useState, type MouseEvent } from "react";

const NAV_ITEMS = [
  { href: "/#olamot", label: "העולמות" },
  { href: "/#questionnaire", label: "המכתב שלך" },
  { href: "/book", label: "משוגעת" },
  { href: "/talks", label: "הרצאות" },
  { href: "/about", label: "מי אני" },
];

const WA_HREF = `https://wa.me/972548197733?text=${encodeURIComponent("היי מזל, הגעתי מהאתר ואשמח להכיר")}`;
const WA_ICON = (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>
);

type SiteHeaderProps = {
  /** Classes that set the header's look on each page (e.g. "magazine-header", "inner-header article-header"). */
  className?: string;
};

export default function SiteHeader({ className = "inner-header" }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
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
          <Link key={item.href} href={item.href} onClick={close}>{item.label}</Link>
        ))}
        <a className="nav-meet" href={WA_HREF} target="_blank" rel="noreferrer" onClick={close}>וואטסאפ · בואי נדבר</a>
      </nav>

      <a className="header-question o-wa-btn" href={WA_HREF} target="_blank" rel="noreferrer" aria-label="בואי נדבר בוואטסאפ (נפתח בחלון חדש)">{WA_ICON}<span>בואי נדבר</span></a>
    </header>
  );
}
