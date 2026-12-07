import { usePrefs } from "../prefs";
import { Reveal } from "./Reveal";

/** What Zefaro runs, grouped by what it does, each group in its own brand color. */
export function Included() {
  const { t } = usePrefs();
  const s = t.included;
  return (
    <section className="included" id="inside">
      <Reveal className="included-head">
        <h2 className="md-headline-l">{s.title}</h2>
        <p className="md-body-l">{s.text}</p>
      </Reveal>
      <div className="groups">
        {s.groups.map((g, i) => (
          <Reveal key={g.name} className={`group g${i}`} delay={i * 90}>
            <h3 className="md-title-l">{g.name}</h3>
            <p className="md-body-m blurb">{g.blurb}</p>
            <dl>
              {g.items.map((r) => (
                <div key={r.name}>
                  <dt className="md-title-m">
                    {r.name}
                    <span className="md-label tagline">{r.tag}</span>
                  </dt>
                  <dd className="md-body-m">{r.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
