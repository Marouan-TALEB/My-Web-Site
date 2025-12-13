import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ColorTheme = "teal" | "purple" | "orange" | "blue" | "rose";
export type Mode = "light" | "dark";

interface ThemeContextType {
  colorTheme: ColorTheme;
  mode: Mode;
  setColorTheme: (theme: ColorTheme) => void;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const colorThemes: Record<ColorTheme, { primary: string; accent: string; label: string; preview: string }> = {
  teal: { primary: "174 72% 56%", accent: "199 89% 48%", label: "Teal", preview: "#4fd1c5" },
  purple: { primary: "270 70% 60%", accent: "280 80% 70%", label: "Purple", preview: "#a855f7" },
  orange: { primary: "25 95% 55%", accent: "35 95% 60%", label: "Orange", preview: "#f97316" },
  blue: { primary: "217 91% 60%", accent: "210 100% 70%", label: "Blue", preview: "#3b82f6" },
  rose: { primary: "350 80% 60%", accent: "340 90% 70%", label: "Rose", preview: "#f43f5e" },
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => {
    return (localStorage.getItem("colorTheme") as ColorTheme) || "teal";
  });
  
  const [mode, setMode] = useState<Mode>(() => {
    return (localStorage.getItem("mode") as Mode) || "dark";
  });

  useEffect(() => {
    localStorage.setItem("colorTheme", colorTheme);
    const root = document.documentElement;
    const theme = colorThemes[colorTheme];
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--ring", theme.primary);
  }, [colorTheme]);

  useEffect(() => {
    localStorage.setItem("mode", mode);
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [mode]);

  const toggleMode = () => {
    setMode(prev => prev === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ colorTheme, mode, setColorTheme, setMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
