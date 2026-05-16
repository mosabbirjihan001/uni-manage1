import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type ThemePalette = "blue" | "emerald" | "rose" | "amber";

interface ThemeContextType {
  mode: ThemeMode;
  palette: ThemePalette;
  setMode: (mode: ThemeMode) => void;
  setPalette: (palette: ThemePalette) => void;
}

const THEME_MODE_KEY = "uniManageThemeMode";
const THEME_PALETTE_KEY = "uniManageThemePalette";

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<ThemeMode>(() => (localStorage.getItem(THEME_MODE_KEY) as ThemeMode) || "light");
  const [palette, setPaletteState] = useState<ThemePalette>(() => (localStorage.getItem(THEME_PALETTE_KEY) as ThemePalette) || "blue");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    root.dataset.theme = palette;
    localStorage.setItem(THEME_MODE_KEY, mode);
    localStorage.setItem(THEME_PALETTE_KEY, palette);
  }, [mode, palette]);

  const setMode = (nextMode: ThemeMode) => setModeState(nextMode);
  const setPalette = (nextPalette: ThemePalette) => setPaletteState(nextPalette);

  return (
    <ThemeContext.Provider value={{ mode, palette, setMode, setPalette }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
