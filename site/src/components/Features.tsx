import { usePrefs } from "../prefs";

export function Features() {
  const { t } = usePrefs();
  return (
    <section className="sec" id="features">
      <div className="wrap">
        <h2 className="h2">{t.features.title}</h2>
        <ul className="cards">
          {t.features.items.map((f) => (
            <li className="card" key={f.title}>
              <span className="card-ico">
                <i className={`fa-solid fa-${f.icon}`} aria-hidden="true" />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
