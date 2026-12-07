import { usePrefs } from "../prefs";

export function Included() {
  const { t } = usePrefs();
  const s = t.inside;
  return (
    <section className="sec sec-alt" id="inside">
      <div className="wrap">
        <h2 className="h2">{s.title}</h2>
        <p className="sec-lead">{s.text}</p>
        <dl className="rows">
          {s.rows.map((r) => (
            <div className="row" key={r.name}>
              <dt>
                {r.name}
                <small>{r.tag}</small>
              </dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
