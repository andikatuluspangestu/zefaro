import type { CSSProperties, ReactNode } from "react";
import { useInView } from "./useInView";

/** Rises into place with a spatial spring when it scrolls into view. Visible at once without scripts or with reduced motion. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`reveal${seen ? " in" : ""} ${className}`.trim()} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
