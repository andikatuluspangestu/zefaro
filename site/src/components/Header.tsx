import { useRef } from "react";
import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { Logo } from "./Logo";

/** Material 3 small top app bar. Below the medium window class the links fold into a Menu. */
export function Header() {
  const { t, dark, toggleTheme, toggleLang, path, home } = usePrefs();
  // On a guide, the section links lead back to the home page's sections.
  const at = path === home ? "" : home;
  const menu = useRef<HTMLDetailsElement>(null);
  const links = [
    { id: "features", label: t.nav.features },
    { id: "inside", label: t.nav.inside },
    { id: "install", label: t.nav.how },
    { id: "faq", label: t.nav.faq },
  ];

  return (
    <header className="appbar">
      <div className="appbar-in">
        <a className="brand" href={at || "#top"} aria-label="Zefaro">
          <Logo />
          <span>Zefaro</span>
        </a>
        <nav className="appbar-nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.id} className="btn btn-text state" href={`${at}#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="appbar-end">
          <details className="menu" ref={menu}>
            <summary className="btn btn-text state">{t.nav.menu}</summary>
            <div className="menu-list">
              {links.map((l) => (
                <a key={l.id} className="state" href={`${at}#${l.id}`} onClick={() => menu.current?.removeAttribute("open")}>
                  {l.label}
                </a>
              ))}
            </div>
          </details>
          <a
            className="btn btn-text state"
            href={home === "/" ? "/id/" : "/"}
            hrefLang={home === "/" ? "id" : "en"}
            onClick={(e) => {
              e.preventDefault();
              toggleLang();
            }}
            title={t.nav.lang}
            aria-label={t.nav.lang}
          >
            {t.nav.langShort}
          </a>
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
