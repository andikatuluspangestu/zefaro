import { usePrefs } from "../prefs";

export function Privacy() {
  const { t } = usePrefs();
  const p = t.privacy;
  return (
    <section className="sec" id="privacy">
      <div className="wrap">
        <h2 className="h2">{p.title}</h2>
        <p className="sec-lead">{p.lead}</p>
        <ul className="checks">
          {p.items.map((it) => (
            <li key={it.title}>
              <i className="fa-solid fa-check" aria-hidden="true" />
              <div>
                <b>{it.title}</b>
                <span>{it.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
