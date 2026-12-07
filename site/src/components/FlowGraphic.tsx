import { useState, type CSSProperties } from "react";
import { usePrefs } from "../prefs";
import { useInView } from "./useInView";

/**
 * How a name becomes a page, drawn as it happens: the address is typed, then a request goes through
 * Zefaro's DNS, nginx and PHP, each step lighting up in turn. It plays once when it comes into view
 * and again on Replay; it never loops. With reduced motion it shows the finished state.
 */
export function FlowGraphic() {
  const { t } = usePrefs();
  const f = t.flow;
  const [run, setRun] = useState(0);
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <div className="flow" ref={ref} data-play={seen}>
      <div className="flow-head">
        <h2 className="md-title-s">{f.title}</h2>
        <button type="button" className="btn btn-text btn-sm state" onClick={() => setRun((n) => n + 1)}>
          <i className="fa-solid fa-rotate-right" aria-hidden="true" />
          {f.replay}
        </button>
      </div>
      <div className="flow-run" key={run}>
        <div className="flow-url">
          <i className="fa-solid fa-lock anim lock" aria-hidden="true" />
          <span className="scheme">https://</span>
          <span className="typed" style={{ "--n": f.address.length } as CSSProperties}>
            {f.address}
          </span>
        </div>
        <ol className="flow-steps">
          <li className="rail" aria-hidden="true">
            <i className="packet" />
          </li>
          {f.steps.map((s, i) => (
            <li key={s.name} className="flow-step anim" style={{ "--i": i } as CSSProperties}>
              <span className="node" aria-hidden="true" />
              <div>
                <b className="md-title-m">{s.name}</b>
                <span className="md-body-m">{s.text}</span>
              </div>
            </li>
          ))}
        </ol>
        <div className="flow-done anim">
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          {f.done}
        </div>
      </div>
    </div>
  );
}
