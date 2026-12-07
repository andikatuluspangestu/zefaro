import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = usePrefs();
  const f = t.footer;
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <a className="brand" href="#top" aria-label="Zefaro">
            <Logo />
            <span>Zefaro</span>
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
    </footer>
  );
}
