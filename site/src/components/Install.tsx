import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { CopyButton } from "./CopyButton";
import { Reveal } from "./Reveal";

/** The download in one card, with the steps beside it. */
export function Install() {
  const { t } = usePrefs();
  const g = t.get;
  return (
    <section className="install" id="install">
      <Reveal className="install-main">
        <h2 className="md-headline-l">{g.title}</h2>
        <dl className="facts">
          {g.facts.map(([k, v]) => (
            <div key={k}>
              <dt className="md-body-m">{k}</dt>
              <dd className="md-title-s">{v}</dd>
            </div>
          ))}
        </dl>
        <a className="btn btn-filled btn-xl state" href={LINKS.download}>
          <i className="fa-solid fa-download" aria-hidden="true" />
          {g.cta}
        </a>
        <p className="md-body-m note">
          <a className="link" href={LINKS.download}>
            {g.verify}
          </a>
        </p>
        <p className="md-body-m note">{g.note}</p>

        <h3 className="md-title-m sub">{g.altTitle}</h3>
        {g.alt.map((a) => (
          <div className="cmd" key={a.label}>
            <span className="md-label">{a.label}</span>
            <pre>
              <code>{a.cmd}</code>
            </pre>
            <CopyButton text={a.cmd} />
          </div>
        ))}
      </Reveal>
      <Reveal className="install-side" delay={120}>
        <ol className="steps">
          {g.steps.map((s, i) => (
            <li key={s.title}>
              <span className="md-title-m">
                {i + 1}. {s.title}
              </span>
              <span className="md-body-m">{s.text}</span>
            </li>
          ))}
        </ol>
        <h3 className="md-title-m sub">{g.reqsTitle}</h3>
        <ul className="reqs md-body-m">
          {g.reqs.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
