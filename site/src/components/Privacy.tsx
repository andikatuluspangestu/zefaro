import { usePrefs } from "../prefs";

/** A short statement and the reasons beside it. */
export function Privacy() {
  const { t } = usePrefs();
  const p = t.privacy;
  return (
    <section className="privacy" id="privacy">
      <div className="privacy-lead">
        <h2 className="md-headline-l">{p.title}</h2>
        <p className="md-title-l nos">{p.struck.map((w) => `No ${w}.`).join(" ")}</p>
        <p className="md-title-l">{p.final}</p>
      </div>
      <div className="privacy-side">
        <p className="md-body-l">{p.lead}</p>
        <dl className="privacy-list">
          {p.items.map((it) => (
            <div key={it.title}>
              <dt className="md-title-m">{it.title}</dt>
              <dd className="md-body-m">{it.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
