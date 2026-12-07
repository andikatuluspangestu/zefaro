import { useRef } from "react";
import { defineMessages } from "@/i18n";
import { cn } from "@/lib/utils";

/** The terminal dock: the terminal as a panel along the bottom of any page. */
export const dockMessages = defineMessages({
  en: {
    show: "Show the terminal (Ctrl+`)",
    hide: "Hide the terminal (Ctrl+`)",
    resize: "Resize the terminal",
    expand: "Open the terminal as a page",
    close: "Hide the terminal",
  },
  id: {
    show: "Tampilkan terminal (Ctrl+`)",
    hide: "Sembunyikan terminal (Ctrl+`)",
    resize: "Ubah tinggi terminal",
    expand: "Buka terminal sebagai halaman",
    close: "Sembunyikan terminal",
  },
});

const KEY = "zefaro.terminal.dockHeight";
export const DOCK_MIN = 160;
const DOCK_DEFAULT = 280;

/** The tallest the dock may be: most of the window, but never all of it. */
export const dockMax = () => Math.max(DOCK_MIN, Math.round(window.innerHeight * 0.7));
export const clampDock = (h: number) => Math.min(dockMax(), Math.max(DOCK_MIN, Math.round(h)));

export function cachedDockHeight(): number {
  try {
    const v = Number(localStorage.getItem(KEY));
    if (Number.isFinite(v) && v >= DOCK_MIN) return clampDock(v);
  } catch {
    /* storage can be blocked */
  }
  return DOCK_DEFAULT;
}

function saveDockHeight(h: number) {
  try {
    localStorage.setItem(KEY, String(h));
  } catch {
    /* ignore */
  }
}

/**
 * The edge of the dock you drag to resize it. A separator, so it also works from the keyboard:
 * focus it and press the up or down arrow.
 */
export function DockHandle({ height, onChange, label }: { height: number; onChange: (h: number) => void; label: string }) {
  const drag = useRef<{ y: number; h: number } | null>(null);
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      aria-label={label}
      aria-valuenow={height}
      aria-valuemin={DOCK_MIN}
      aria-valuemax={dockMax()}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { y: e.clientY, h: height };
      }}
      onPointerMove={(e) => {
        if (drag.current) onChange(clampDock(drag.current.h + (drag.current.y - e.clientY)));
      }}
      onPointerUp={() => {
        drag.current = null;
        saveDockHeight(height);
      }}
      onKeyDown={(e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const next = clampDock(height + (e.key === "ArrowUp" ? 24 : -24));
        onChange(next);
        saveDockHeight(next);
      }}
      className={cn(
        "absolute inset-x-0 -top-1 z-20 h-2 cursor-row-resize touch-none outline-none",
        "after:absolute after:inset-x-0 after:top-[3px] after:h-px after:bg-border after:transition-colors hover:after:bg-primary focus-visible:after:h-0.5 focus-visible:after:bg-ring"
      )}
    />
  );
}
