import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { FlowGraphic } from "./FlowGraphic";
import { SplitDownload } from "./SplitDownload";

/** The words, and the request path drawn as it runs. */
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
      <FlowGraphic />
    </section>
  );
}
