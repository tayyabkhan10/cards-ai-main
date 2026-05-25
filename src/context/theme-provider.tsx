"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "light" | "dark";
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // Load saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme;
    if (saved) setTheme(saved);
    setMounted(true);
  }, []);

  // Apply theme class to HTML tag
 // Apply theme class to HTML tag
useEffect(() => {
  if (!mounted) return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");  // ✅ Adds 'dark' class to <html>
  } else {
    root.classList.remove("dark");
  }
  localStorage.setItem("theme", theme);
}, [theme, mounted]);

  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  // ✅ REMOVED the early return that was breaking the context
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};