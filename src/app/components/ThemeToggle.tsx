"use client";
import { useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

// Light is the brand default; a visitor's choice is remembered in localStorage.
// The root layout applies the saved theme before first paint, so there is no flash.
// Other components (logos) listen for the "themechange" event.
export const THEME_EVENT = "themechange";

export function currentTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

const subscribeTheme = (cb: () => void) => {
  window.addEventListener(THEME_EVENT, cb);
  return () => window.removeEventListener(THEME_EVENT, cb);
};

// Server render and first hydration use "light"; React then switches to the real theme.
export function useTheme() {
  return useSyncExternalStore(subscribeTheme, currentTheme, () => "light");
}

export default function ThemeToggle({ className = "" }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`theme-toggle ${className}`}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {theme === "dark" ? <FiSun /> : <FiMoon />}
    </button>
  );
}
