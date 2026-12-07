import { LINKS } from "../copy";
import { guides } from "../guides";
import { usePrefs } from "../prefs";
import { Logo } from "./Logo";

export function Footer() {
  const { t, path, home } = usePrefs();
  const f = t.footer;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <a className="brand" href={path === home ? "#top" : home} aria-label="Zefaro">
              <Logo />
              Zefaro
            </a>
            <p style={{ marginTop: 10 }}>{f.line}</p>
            <p style={{ marginTop: 6 }}>{f.legal}</p>
          </div>
          <ul>
            <li><a href={LINKS.repo}>{f.links.github}</a></li>
            <li><a href={LINKS.download}>{f.links.releases}</a></li>
            <li><a href={LINKS.changelog}>{f.links.changelog}</a></li>
            <li><a href={LINKS.issues}>{f.links.issues}</a></li>
            <li><a href={LINKS.license}>{f.links.license}</a></li>
          </ul>
        </div>
        <nav className="footer-guides" aria-label={f.guides}>
          <span>{f.guides}</span>
          {guides.map((g) => (
            <a key={g.id} href={g.path} hrefLang="id">
              {g.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
