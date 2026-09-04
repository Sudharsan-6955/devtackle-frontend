import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/useTheme";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light mode" : "Switch to Night mode"}
      title={isDark ? "Switch to Light mode" : "Switch to Night mode"}
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 active:scale-95 ${
        isDark
          ? "border-amber-500/30 bg-amber-500/10 text-amber-400 hover:border-amber-500/60 hover:bg-amber-500/20 hover:shadow-[0_0_15px_rgba(245,158,11,0.25)]"
          : "border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-600 hover:shadow-[0_2px_10px_rgba(245,158,11,0.15)]"
      } ${className}`}
    >
      <Sun
        size={17}
        className={`transition-all duration-300 ${
          isDark
            ? "rotate-0 scale-100 opacity-100 text-amber-400"
            : "-rotate-90 scale-0 opacity-0 text-slate-700"
        }`}
      />
      <Moon
        size={17}
        className={`absolute transition-all duration-300 ${
          isDark
            ? "rotate-90 scale-0 opacity-0 text-amber-400"
            : "rotate-0 scale-100 opacity-100 text-slate-700"
        }`}
      />
    </button>
  );
};

export default ThemeToggle;
