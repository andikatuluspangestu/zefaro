import { useEffect, useRef, useState } from "react";
import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { Logo } from "./Logo";
import { useDismiss } from "./useDismiss";

const SECTIONS = ["features", "inside", "privacy", "install", "faq"];

/** The section in view: the last one whose top has passed the app bar. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return active;
}

/** Material 3 small top app bar. Below the medium window class the links fold into a Menu. */
export function Header() {
  const { t, dark, toggleTheme } = usePrefs();
  const active = useActiveSection();
  const menu = useRef<HTMLDetailsElement>(null);
  useDismiss(menu);
  const links = [
    { id: "features", label: t.nav.features },
    { id: "inside", label: t.nav.inside },
    { id: "install", label: t.nav.how },
    { id: "faq", label: t.nav.faq },
  ];

  return (
    <header className="appbar">
      <div className="appbar-in">
        <a className="brand" href="#top" aria-label="Zefaro">
          <Logo />
          <span>Zefaro</span>
        </a>
        <nav className="appbar-nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.id} className="nav-link state" href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="appbar-end">
          <details className="menu" ref={menu}>
            <summary className="btn btn-text state">{t.nav.menu}</summary>
            <div className="menu-list">
              {links.map((l) => (
                <a key={l.id} className="state" href={`#${l.id}`} onClick={() => menu.current?.removeAttribute("open")}>
                  {l.label}
                </a>
              ))}
            </div>
          </details>
          <button type="button" className="icon-btn state" onClick={toggleTheme} aria-label={t.nav.theme} title={t.nav.theme} aria-pressed={dark}>
            <i className={`fa-solid ${dark ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
          </button>
          <a className="btn btn-filled state" href={LINKS.download}>
            <i className="fa-solid fa-download" aria-hidden="true" />
            <span className="long">{t.nav.download}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
