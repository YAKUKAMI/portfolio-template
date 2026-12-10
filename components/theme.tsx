"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// Runs before paint (inlined in <head>) so the page never flashes the wrong theme.
export const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    // Follow the OS setting until the visitor picks a theme themselves
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem("theme")) return;
      document.documentElement.classList.toggle("dark", e.matches);
      setDark(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  return (
    <button onClick={toggle} aria-label={dark ? "Light mode" : "Dark mode"} className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:text-primary">
      {dark ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
}
