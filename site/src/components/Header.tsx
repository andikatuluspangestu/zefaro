import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { Logo } from "./Logo";

export function Header() {
  const { t, dark, toggleTheme, toggleLang, path, home } = usePrefs();
  // On a guide, the section links lead back to the home page's sections.
  const at = path === home ? "" : home;

  return (
    <header className="hd">
      <div className="wrap hd-in">
        <a className="brand" href={at || "#top"} aria-label="Zefaro">
          <Logo />
          Zefaro
        </a>
        <nav className="nav" aria-label="Sections">
          <a href={`${at}#features`}>{t.nav.features}</a>
          <a href={`${at}#inside`}>{t.nav.inside}</a>
          <a href={`${at}#install`}>{t.nav.how}</a>
          <a href={`${at}#faq`}>{t.nav.faq}</a>
        </nav>
        <div className="hd-end">
          <a
            className="icon-btn"
            href={home === "/" ? "/id/" : "/"}
            hrefLang={home === "/" ? "id" : "en"}
            onClick={(e) => {
              e.preventDefault();
              toggleLang();
            }}
            aria-label={t.nav.lang}
            title={t.nav.lang}
          >
            {t.nav.langShort}
          </a>
          <button className="icon-btn" onClick={toggleTheme} aria-label={t.nav.theme} title={t.nav.theme} aria-pressed={dark}>
            <i className={`fa-solid ${dark ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
          </button>
          <a className="btn btn-primary btn-sm" href={LINKS.download}>
            <i className="fa-solid fa-download" aria-hidden="true" />
            <span className="long">{t.nav.download}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
