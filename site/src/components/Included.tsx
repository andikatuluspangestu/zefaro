import { usePrefs } from "../prefs";

/** A sticky heading beside a Material 3 list: name, what it does, and its version on the right. */
export function Included() {
  const { t } = usePrefs();
  const s = t.inside;
  return (
    <section className="included" id="inside">
      <div className="included-head">
        <h2 className="md-headline-l">{s.title}</h2>
        <p className="md-body-l">{s.text}</p>
      </div>
      <ul className="m3-list">
        {s.rows.map((r) => (
          <li key={r.name}>
            <div className="m3-list-main">
              <span className="md-title-m">{r.name}</span>
              <span className="md-body-m">{r.text}</span>
            </div>
            <span className="md-label m3-list-trail">{r.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
