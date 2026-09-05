import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import PropTypes from "prop-types";

export const ThemeToggle = ({ isMobile = false }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");

    if (storedTheme !== "light") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        isMobile
          ? "relative p-2 rounded-full transition-all duration-300"
          : "relative p-2 rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:bg-white/10"
      )}
      aria-label="Toggle theme"
    >
      <div className="relative flex items-center justify-center">
        {isDarkMode ? (
          <Sun className="h-6 w-6 text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]" />
        ) : (
          <Moon className="h-6 w-6 text-sky-700 drop-shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
        )}
      </div>
    </button>
  );
};

ThemeToggle.propTypes = {
  isMobile: PropTypes.bool,
};
