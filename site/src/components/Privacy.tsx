import { usePrefs } from "../prefs";

/** One statement on the accent container, with the reasons beside it. */
export function Privacy() {
  const { t } = usePrefs();
  const p = t.privacy;
  return (
    <section className="privacy" id="privacy">
      <div className="privacy-lead">
        <h2 className="md-display-s">{p.title}</h2>
        <p className="md-body-l">{p.lead}</p>
      </div>
      <dl className="privacy-list">
        {p.items.map((it) => (
          <div key={it.title}>
            <dt className="md-title-m">{it.title}</dt>
            <dd className="md-body-m">{it.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
