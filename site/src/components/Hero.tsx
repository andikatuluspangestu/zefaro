import { LINKS } from "../copy";
import { usePrefs } from "../prefs";

export function Hero() {
  const { t } = usePrefs();
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1 className="md-display">{t.hero.title}</h1>
        <p className="md-body-l">{t.hero.lead}</p>
        <div className="actions">
          <a className="btn btn-filled btn-lg state" href={LINKS.download}>
            <i className="fa-brands fa-windows" aria-hidden="true" />
            {t.hero.cta}
          </a>
          <a className="btn btn-outlined btn-lg state" href={LINKS.repo}>
            <i className="fa-brands fa-github" aria-hidden="true" />
            {t.hero.source}
          </a>
        </div>
        <p className="md-label meta">{t.hero.meta}</p>
      </div>
      {/* The screenshot runs off the right edge, cropped to the sidebar and the first cards. */}
      <figure className="hero-shot">
        <img className="shot-light" src="/screenshots/zefaro-01-home.png" width={1920} height={1200} alt={t.hero.shotAlt} fetchPriority="high" />
        <img className="shot-dark" src="/screenshots/zefaro-06-dark-home.png" width={1920} height={1200} alt="" aria-hidden="true" />
      </figure>
    </section>
  );
}
