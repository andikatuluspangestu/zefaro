import { LINKS } from "../copy";
import { usePrefs } from "../prefs";

export function Install() {
  const { t } = usePrefs();
  const g = t.get;
  return (
    <section className="sec sec-alt" id="install">
      <div className="wrap">
        <h2 className="h2">{g.title}</h2>
        <div className="install">
          <div className="panel">
            <dl className="facts">
              {g.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a className="btn btn-primary btn-lg" href={LINKS.download}>
              <i className="fa-solid fa-download" aria-hidden="true" />
              {g.cta}
            </a>
            <p className="note">
              <a className="link" href={LINKS.download}>
                {g.verify}
              </a>
            </p>
            <p className="note">{g.note}</p>
            <h3 className="mini">{g.altTitle}</h3>
            {g.alt.map((a) => (
              <div className="cmd" key={a.label}>
                <span>{a.label}</span>
                <pre>
                  <code>{a.cmd}</code>
                </pre>
              </div>
            ))}
          </div>
          <div>
            <ol className="steps">
              {g.steps.map((s) => (
                <li key={s.title}>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
            <h3 className="mini">{g.reqsTitle}</h3>
            <ul className="reqs">
              {g.reqs.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
