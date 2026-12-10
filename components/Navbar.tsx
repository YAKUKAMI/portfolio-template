"use client";
import { profile } from "@/data/site";
import { useLang } from "./lang";

const links = [
  { id: "home", th: "หน้าแรก", en: "Home" },
  { id: "about", th: "เกี่ยวกับ", en: "About" },
  { id: "projects", th: "ผลงาน", en: "Projects" },
  { id: "skills", th: "ทักษะ", en: "Skills" },
  { id: "certificates", th: "เกียรติบัตร", en: "Certificates" },
];

export function Navbar() {
  const { lang, toggle, t } = useLang();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold">
          {profile.short}<span className="text-accent">.</span>
        </a>
        <ul className="hidden gap-6 text-sm text-gray-300 md:flex">
          {links.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} className="hover:text-white">{t(l)}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="rounded-md border border-line px-2 py-1 text-xs">
            {lang === "th" ? "EN" : "TH"}
          </button>
          <a href="#contact" className="rounded-full bg-accent px-4 py-2 text-sm font-semibold">
            {t({ th: "ติดต่อ", en: "Contact Me" })}
          </a>
        </div>
      </nav>
    </header>
  );
}
