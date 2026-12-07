import { useEffect, useRef, useState } from "react";
import { LINKS } from "../copy";
import { usePrefs } from "../prefs";
import { useDismiss } from "./useDismiss";

/** A menu item that copies a command and says so for a moment. */
function CopyItem({ label, text }: { label: string; text: string }) {
  const { t } = usePrefs();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), 1800);
    return () => window.clearTimeout(id);
  }, [done]);
  return (
    <button type="button" className="state" onClick={() => navigator.clipboard.writeText(text).then(() => setDone(true), () => undefined)}>
      <span aria-live="polite">{done ? t.nav.copied : label}</span>
    </button>
  );
}

/**
 * Material 3 Expressive split button: the main action downloads the installer, the trailing part opens
 * the other ways to install. The inner corners are small, and the trailing part morphs to a circle
 * while its menu is open.
 */
export function SplitDownload({ size = "lg" }: { size?: "lg" | "xl" }) {
  const { t } = usePrefs();
  const menu = useRef<HTMLDetailsElement>(null);
  useDismiss(menu);
  const get = t.get;
  return (
    <div className={`split split-${size}`}>
      <a className={`btn btn-filled btn-${size} split-main state`} href={LINKS.download}>
        <i className="fa-brands fa-windows" aria-hidden="true" />
        {t.hero.cta}
      </a>
      <details className="split-menu" ref={menu}>
        <summary className={`btn btn-filled btn-${size} split-trail state`} aria-label={t.hero.more} title={t.hero.more}>
          <i className="fa-solid fa-chevron-down" aria-hidden="true" />
        </summary>
        <div className="menu-list" role="group" aria-label={t.hero.more}>
          <a className="state" href={LINKS.download}>
            {t.hero.menu.installer}
          </a>
          <CopyItem label={t.hero.menu.npx} text={get.alt[0].cmd} />
          <CopyItem label={t.hero.menu.scoop} text={get.alt[1].cmd} />
          <a className="state" href={LINKS.download}>
            {t.hero.menu.notes}
          </a>
        </div>
      </details>
    </div>
  );
}
