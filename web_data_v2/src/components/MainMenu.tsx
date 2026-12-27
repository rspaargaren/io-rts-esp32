import { useEffect, useState } from "preact/hooks";
import { useLocation } from "preact-iso";
import useI18n from "../hooks/useI18n";
import { LANGUAGE_STORAGE_KEY } from "../models/Constants";

const THEME_STORAGE_KEY = "io-homecontrol-theme";

function getStoredValue(key: string, fallback: string) {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function MainMenu() {
  const { path } = useLocation();
  const t = useI18n();
  const [language, setLanguage] = useState<string>(() =>
    getStoredValue(LANGUAGE_STORAGE_KEY, "en"),
  );
  const [theme, setTheme] = useState<string>(() =>
    getStoredValue(THEME_STORAGE_KEY, "charcoal"),
  );

  useEffect(() => {
    try {
      t.setLang(language);
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage failures.
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures.
    }
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const getClassName = (href: string) =>
    path === href ? "nav-btn active" : "nav-btn";

  return (
    <nav class="bottom-nav">
      <a class={`${getClassName("/home")} menu-home-link`} href={"/home"}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9v12h14V9M9 21v-7h6v7" />
        </svg>
        <span data-i18n="nav.home">Home</span>
      </a>
      <a class={getClassName("/")} href={"/"}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </svg>
        <span data-i18n="nav.devices">Devices</span>
      </a>
      <a class={getClassName("/log")} href={"/log"}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
        <span data-i18n="nav.help">Log</span>
      </a>
      <a class={getClassName("/settings")} href={"/settings"}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        <span data-i18n="nav.settings">Settings</span>
      </a>
      <div class="menu-pickers">
        <select
          class="hdr-btn"
          aria-label="Language"
          onChange={(e) => setLanguage(e.currentTarget.value)}
          value={language}
        >
          <option value="nl">NL</option>
          <option value="en">EN</option>
          <option value="de">DE</option>
          <option value="fr">FR</option>
        </select>
        <select
          class="hdr-btn"
          aria-label="Theme"
          onChange={(e) => setTheme(e.currentTarget.value)}
          value={theme}
        >
          <option value="charcoal">● Charcoal</option>
          <option value="navy">◑ Navy</option>
          <option value="light">○ Light</option>
          <option value="purple">◆ Purple</option>
        </select>
      </div>
    </nav>
  );
}
