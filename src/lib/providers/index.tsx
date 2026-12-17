"use client";

import { createContext, type Dispatch, FC, ReactNode, useContext, useState } from "react";
import { readPreference, savePreference, type Theme } from "../preferences";
import type { Locale } from "../i18n";

interface LayoutProps {
  children: ReactNode;
  lang?: Locale;
}

interface ThemeSettings {
  resolvedTheme: Theme;
  setTheme: Dispatch<Theme>;
}

const ThemeContext = createContext<ThemeSettings>({ resolvedTheme: "dark", setTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

const LocaleContext = createContext<Locale>("pl");
export const useLocale = () => useContext(LocaleContext);

const Providers: FC<LayoutProps> = ({ children, lang = "pl" }) => {
  const [resolvedTheme, updateTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && !document.documentElement.classList.contains("dark")
      ? "light"
      : "dark"
  );

  function setTheme(theme: Theme) {
    document.documentElement.classList.toggle("dark", theme === "dark");
    updateTheme(theme);
    const saved = readPreference();
    if (saved === "dark" || saved === "light") savePreference(theme);
  }

  return (
    <LocaleContext.Provider value={lang}>
      <ThemeContext.Provider value={{ resolvedTheme, setTheme }}>
        {children}
      </ThemeContext.Provider>
    </LocaleContext.Provider>
  );
};

export default Providers;
