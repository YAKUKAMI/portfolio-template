"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { T } from "@/data/site";

type Lang = "th" | "en";
const Ctx = createContext<{ lang: Lang; toggle: () => void }>({ lang: "th", toggle: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("th");
  return <Ctx.Provider value={{ lang, toggle: () => setLang(lang === "th" ? "en" : "th") }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const { lang, toggle } = useContext(Ctx);
  const t = (s: T) => s[lang];
  return { lang, toggle, t };
}
