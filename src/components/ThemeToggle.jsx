import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
  // Initialize state directly from localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    // If user previously chose dark, or if it's their first visit and system prefers dark
    if (storedTheme === "dark") return true;
    if (storedTheme === "light") return false;
    // Default fallback to system dark preference or dark theme
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Sync DOM class and localStorage whenever state changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <button 
      onClick={toggleTheme} 
      className={cn(
        "fixed top-5 right-5 z-50 p-2.5 rounded-full transition-all duration-300 cursor-pointer",
        "bg-card/50 hover:bg-card border border-border shadow-xs hover:shadow-md",
        "hover:scale-105 active:scale-95",
        "focus:outline-hidden"
      )}
      aria-label="Toggle theme"
    >
      {isDarkMode ? (
        <Sun className="h-6 w-6 text-yellow-400" />
      ) : (
        <Moon className="h-6 w-6 text-blue-900" />
      )}
    </button>
  );
};