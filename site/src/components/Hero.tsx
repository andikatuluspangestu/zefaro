import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { SplitDownload } from "./SplitDownload";

/** Hero moment: emphasized display type with one word in color, a split button, and a screenshot that runs off the edge. */
export function Hero() {
  const { t } = usePrefs();
  const [before, after] = t.hero.title.split("Laravel");
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1 className="md-display">
          {before}
          <span className="em">Laravel</span>
          {after}
        </h1>
        <p className="md-body-l">{t.hero.lead}</p>
        <div className="actions">
          <SplitDownload size="lg" />
          <a className="btn btn-outlined btn-lg state" href={LINKS.repo}>
            <i className="fa-brands fa-github" aria-hidden="true" />
            {t.hero.source}
          </a>
        </div>
        <p className="md-label meta">{t.hero.meta}</p>
      </div>
      <figure className="hero-shot">
        <img className="shot-light" src="/screenshots/zefaro-01-home.png" width={1920} height={1200} alt={t.hero.shotAlt} fetchPriority="high" />
        <img className="shot-dark" src="/screenshots/zefaro-06-dark-home.png" width={1920} height={1200} alt="" aria-hidden="true" />
      </figure>
    </section>
  );
}
