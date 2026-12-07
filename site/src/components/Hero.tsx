import { LINKS } from "../copy";
import { usePrefs } from "../prefs";

export function Hero() {
  const { t } = usePrefs();
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1 className="display">{t.hero.title}</h1>
        <p className="lead">{t.hero.lead}</p>
        <div className="actions">
          <a className="btn btn-primary btn-lg" href={LINKS.download}>
            <i className="fa-brands fa-windows" aria-hidden="true" />
            {t.hero.cta}
          </a>
          <a className="btn btn-outline btn-lg" href={LINKS.repo}>
            <i className="fa-brands fa-github" aria-hidden="true" />
            {t.hero.source}
          </a>
        </div>
        <p className="meta">{t.hero.meta}</p>
        <figure className="shot">
          <img className="shot-light" src="/screenshots/zefaro-01-home.png" width={1920} height={1200} alt={t.features.shotAlt} fetchPriority="high" />
          <img className="shot-dark" src="/screenshots/zefaro-06-dark-home.png" width={1920} height={1200} alt="" aria-hidden="true" />
        </figure>
      </div>
    </section>
  );
}
