"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";

import { cn } from "@/lib/utils";

/**
 * Switches the whole site between light and dark mode.
 *
 * Dark mode is just a "dark" class on the <html> element: every colour in
 * globals.css has a dark value, so one class flips the entire site.
 *
 * There is no React state here on purpose. Which icon shows is decided by CSS
 * (`dark:hidden` / `hidden dark:block`), so the button can never disagree with
 * the page, and there is nothing for React to get wrong while it hydrates.
 */
const ThemeToggle = ({ className }: { className?: string }) => {
  // In development React remounts once and resets the <html> attributes, which
  // wipes the class the script in layout.tsx added. This puts it back.
  // It does nothing in production.
  useLayoutEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-ink/15 px-3 py-2 text-xs font-semibold text-ink hover:bg-ink/5",
        className,
      )}
    >
      <Sun className="size-4 dark:hidden" />
      <Moon className="hidden size-4 dark:block" />
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  );
};

export default ThemeToggle;
