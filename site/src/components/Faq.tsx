import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { Reveal } from "./Reveal";

export function Faq() {
  const { t } = usePrefs();
  const [before, after] = t.faq.text.split("GitHub");
  return (
    <section className="faq" id="faq">
      <Reveal className="faq-head">
        <h2 className="md-headline-l">{t.faq.title}</h2>
        <p className="md-body-l">
          {before}
          <a className="link" href={LINKS.issues}>
            GitHub
          </a>
          {after}
        </p>
      </Reveal>
      {/* Every answer is in the page, so search engines and crawlers read all of them. */}
      <Reveal className="qas" delay={100}>
        {t.faq.items.map((it, i) => (
          <details className="qa" key={it.q} open={i === 0}>
            <summary className="state">
              <span className="md-title-m">{it.q}</span>
              <i className="fa-solid fa-plus" aria-hidden="true" />
            </summary>
            <p className="md-body-m">{it.a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
