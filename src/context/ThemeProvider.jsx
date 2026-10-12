import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { ThemeContext } from "./ThemeContext";

const applyThemeToDOM = (themeValue) => {
  const root = document.documentElement;
  if (themeValue === "dark") {
    root.classList.add("dark");
    root.setAttribute("data-theme", "dark");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.setAttribute("data-theme", "light");
    root.style.colorScheme = "light";
  }

  try {
    localStorage.setItem("devtackle_theme", themeValue);
    localStorage.setItem("devsolve_theme", themeValue);
  } catch {
    // ignore
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("devtackle_theme") || localStorage.getItem("devsolve_theme");
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // ignore
    }
    return "light"; // Default to Light Mode for new users
  });

  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    // Fallback if browser does not support View Transitions API or prefers reduced motion
    if (
      typeof document === "undefined" ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      applyThemeToDOM(nextTheme);
      setTheme(nextTheme);
      return;
    }

    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    // Unified GPU-accelerated whole-screen transition (0ms lag, all elements in sync)
    const transition = document.startViewTransition(() => {
      applyThemeToDOM(nextTheme);
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.finished.finally(() => {
      root.classList.remove("theme-transitioning");
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDark: theme === "dark",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
