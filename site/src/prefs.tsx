// The theme. It is remembered in localStorage and applied from index.html before the first paint;
// it follows Windows until the visitor picks one. This also runs at build time, where there is no
// window, to prerender the page.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { copy, type Copy } from "./copy";

const browser = typeof window !== "undefined";
const THEME_KEY = "zefaro-site.theme";

const store = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage can be blocked */
    }
  },
};

function initialDark(): boolean {
  if (!browser) return false;
  const saved = store.get(THEME_KEY);
  if (saved) return saved === "dark";
  return matchMedia("(prefers-color-scheme: dark)").matches;
}

type Prefs = {
  t: Copy;
  dark: boolean;
  toggleTheme: () => void;
};
const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState<boolean>(initialDark);
  const [chosen, setChosen] = useState<boolean>(() => store.get(THEME_KEY) !== null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  // Until the visitor picks a theme, follow Windows when it changes.
  useEffect(() => {
    if (chosen) return;
    const query = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => setDark(query.matches);
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, [chosen]);

  const toggleTheme = useCallback(() => {
    const next = !dark;
    setDark(next);
    setChosen(true);
    store.set(THEME_KEY, next ? "dark" : "light");
  }, [dark]);

  const value = useMemo(() => ({ t: copy, dark, toggleTheme }), [dark, toggleTheme]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePrefs outside PrefsProvider");
  return v;
}
