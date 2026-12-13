"use client";
import { profile } from "@/data/site";
import { useLang } from "./lang";
import { ThemeToggle } from "./theme";

const links = [
  { id: "home", th: "หน้าแรก", en: "Home" },
  { id: "about", th: "เกี่ยวกับ", en: "About" },
  { id: "projects", th: "ผลงาน", en: "Projects" },
  { id: "skills", th: "ทักษะ", en: "Skills" },
  { id: "experience", th: "ประสบการณ์", en: "Experience" },
  { id: "certificates", th: "เกียรติบัตร", en: "Certificates" },
];

export function Navbar() {
  const { lang, toggle, t } = useLang();
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-line bg-card/90 py-2 pl-2 pr-2 shadow-[0_8px_30px_rgba(10,36,70,0.08)] backdrop-blur">
        <a href="#home" className="flex items-center gap-2 font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.logo} alt="" className="h-full w-full object-contain" />
          </span>
          {profile.brand}.
        </a>
        <ul className="hidden gap-7 text-sm lg:flex">
          {links.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} className="hover:text-primary">{t(l)}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={toggle} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted">
            <span className={lang === "th" ? "font-bold text-primary" : ""}>TH</span> / <span className={lang === "en" ? "font-bold text-primary" : ""}>EN</span>
          </button>
          <a href="#contact" className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white dark:bg-primary">
            {t({ th: "ติดต่อ", en: "Contact" })}
          </a>
        </div>
      </nav>
    </header>
  );
}
