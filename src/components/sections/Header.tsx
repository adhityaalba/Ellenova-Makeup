"use client";

import { useEffect, useState } from "react";
import type { Dict, Locale } from "@/content/dictionaries";
import { WaButton } from "@/components/ui/WaButton";

type Props = { dict: Dict; locale: Locale };

const SECTIONS = ["looks", "services", "portfolio", "booking", "faq", "contact"] as const;

export function Header({ dict, locale }: Props) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = SECTIONS.map((key) => ({ href: `#${key}`, label: dict.nav[key] }));

  return (
    <>
      <header className="site-header" data-solid={solid}>
        <div className="container">
          <a className="wordmark" href={`/${locale}`} aria-label="Ellenova Makeup">
            <span className="wordmark__name">Ellenova</span>
            <span className="wordmark__sub">Makeup</span>
          </a>
          <nav className="nav" aria-label="Utama">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LangSwitch locale={locale} label={dict.nav.langLabel} />
            <WaButton className="header-cta" message={dict.wa.general} label={dict.cta.short} variant={solid ? "solid" : "light"} source="header" />
            <button className="menu-btn" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <span />
              <b className="visually-hidden">{dict.nav.menu}</b>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu velvet" data-open={open} aria-hidden={!open} inert={!open}>
        <div className="mobile-menu__top">
          <span className="wordmark">
            <span className="wordmark__name">Ellenova</span>
            <span className="wordmark__sub">Makeup</span>
          </span>
          <button className="close-btn" type="button" onClick={() => setOpen(false)}>
            {dict.nav.close}
          </button>
        </div>
        <nav aria-label={dict.nav.menu}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <LangSwitch locale={locale} label={dict.nav.langLabel} />
          <WaButton message={dict.wa.general} label={dict.cta.primary} variant="light" source="menu" />
        </div>
      </div>
    </>
  );
}

function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const keepHash = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const hash = window.location.hash;
    if (hash) {
      e.preventDefault();
      window.location.assign(e.currentTarget.getAttribute("href") + hash);
    }
  };
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {(["id", "en"] as const).map((l) => (
        <a key={l} href={`/${l}`} hrefLang={l} lang={l} aria-current={l === locale} onClick={keepHash}>
          <span>{l.toUpperCase()}</span>
        </a>
      ))}
    </div>
  );
}
