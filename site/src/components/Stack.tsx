import type { CSSProperties } from "react";
import { usePrefs } from "../prefs";

/** Four views of the app, each next to a few sentences; the image side alternates. */
export function Stack() {
  const { t } = usePrefs();
  const s = t.stack;
  return (
    <section className="stack" id="features">
      <h2 className="md-headline-l">{s.title}</h2>
      <div className="stack-list">
        {s.items.map((it, i) => (
          <article key={it.label} className={`stack-card sc${i}`} style={{ "--i": i } as CSSProperties}>
            <div className="stack-copy">
              <span className="md-label tag">{it.label}</span>
              <h3 className="md-headline-m">{it.title}</h3>
              {it.text.map((p) => (
                <p key={p} className="md-body-l">
                  {p}
                </p>
              ))}
            </div>
            <figure className="stack-shot">
              <img src={it.img} width={2200} height={1400} alt={it.alt} loading="lazy" decoding="async" />
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
