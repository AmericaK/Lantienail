/**
 * Lantie Nail — English / Korean language switch.
 *
 * Copy lives beside the page that shows it, as a pair:
 *
 *     const copy = { title: { en: "Our studio", ko: "저희 매장" } };
 *     const { t } = useLang();
 *     <h2>{t(copy.title)}</h2>
 *
 * Each value may be plain text or JSX, so headings keep their line breaks
 * and italics in both languages.
 *
 * The visitor's choice is remembered in their browser. On a first visit the
 * language follows their browser setting: Korean for a Korean browser,
 * English for everyone else.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ko";

/** A piece of copy in both languages. */
export type Bi<T = ReactNode> = { en: T; ko: T };

const STORE_KEY = "lantie-lang";

function readStoredLang(): Lang | null {
  try {
    const saved = window.localStorage.getItem(STORE_KEY);
    if (saved === "en" || saved === "ko") return saved;
  } catch {
    // Private browsing can block storage.
  }
  return null;
}

function browserPrefersKorean(): boolean {
  try {
    const tags = [navigator.language, ...(navigator.languages ?? [])];
    return tags.some((tag) => typeof tag === "string" && tag.toLowerCase().startsWith("ko"));
  } catch {
    return false;
  }
}

function initialLang(): Lang {
  return readStoredLang() ?? (browserPrefersKorean() ? "ko" : "en");
}

type LanguageValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  /** Picks the current language out of a {en, ko} pair. */
  t: <T>(pair: Bi<T>) => T;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORE_KEY, next);
    } catch {
      // Ignore: the choice simply is not remembered.
    }
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, t: (pair) => pair[lang] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLang must be used inside <LanguageProvider>");
  return value;
}

/** The English / 한국어 switch used in the header and the mobile menu. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`lang-switch ${className}`.trim()} role="group" aria-label="Language">
      <button
        type="button"
        className={lang === "en" ? "is-active" : undefined}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}>
        EN
      </button>
      <button
        type="button"
        className={lang === "ko" ? "is-active" : undefined}
        aria-pressed={lang === "ko"}
        onClick={() => setLang("ko")}
        lang="ko">
        한국어
      </button>
    </div>
  );
}
