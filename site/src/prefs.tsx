// Language and theme. The language comes from the URL (/ is English, /id/ Indonesian), so each
// has its own address for search engines; switching goes to the other address. The theme is
// remembered in localStorage and applied from index.html before the first paint; it follows
// Windows until the visitor picks one. Everything here also runs at build time, where there
// is no window, to prerender each page.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { copy, type Copy } from "./copy";
import { homePath, type Lang } from "./seo";

export type { Lang };
const browser = typeof window !== "undefined";

const LANG_KEY = "zefaro-site.lang";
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
  lang: Lang;
  /** The page's own path, e.g. "/id/alternatif-xampp/". */
  path: string;
  /** This language's home page. */
  home: string;
  t: Copy;
  toggleLang: () => void;
  dark: boolean;
  toggleTheme: () => void;
};
const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ lang, path, children }: { lang: Lang; path: string; children: ReactNode }) {
  const [dark, setDark] = useState<boolean>(initialDark);
  const [chosen, setChosen] = useState<boolean>(() => store.get(THEME_KEY) !== null);
  useEffect(() => {
    document.documentElement.lang = lang;
    store.set(LANG_KEY, lang);
  }, [lang]);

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

  // The other language lives at another address. Guides are Indonesian only, so from one
  // the switch goes to the English home page.
  const toggleLang = useCallback(() => {
    const next: Lang = lang === "en" ? "id" : "en";
    store.set(LANG_KEY, next);
    window.location.assign(homePath(next));
  }, [lang]);
  const toggleTheme = useCallback(() => {
    const next = !dark;
    setDark(next);
    setChosen(true);
    store.set(THEME_KEY, next ? "dark" : "light");
  }, [dark]);

  const value = useMemo(
    () => ({ lang, path, home: homePath(lang), t: copy[lang], toggleLang, dark, toggleTheme }),
    [lang, path, dark, toggleLang, toggleTheme],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePrefs outside PrefsProvider");
  return v;
}
