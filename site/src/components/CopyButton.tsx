import { useEffect, useState } from "react";
import { usePrefs } from "../prefs";

/** Copies `text` to the clipboard and says so for a moment. */
export function CopyButton({ text }: { text: string }) {
  const { t } = usePrefs();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), 1800);
    return () => window.clearTimeout(id);
  }, [done]);
  return (
    <button
      type="button"
      className="btn btn-text btn-sm state"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => setDone(true), () => undefined);
      }}
    >
      <span aria-live="polite">{done ? t.nav.copied : t.nav.copy}</span>
    </button>
  );
}
