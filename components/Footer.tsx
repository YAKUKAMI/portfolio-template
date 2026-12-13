"use client";
import { discord, profile, socials } from "@/data/site";
import { useLang } from "./lang";
import { SocialIcon } from "./Section";

const menu = [
  { id: "home", th: "หน้าแรก", en: "Home" },
  { id: "about", th: "เกี่ยวกับ", en: "About" },
  { id: "projects", th: "ผลงาน", en: "Projects" },
  { id: "skills", th: "ทักษะ", en: "Skills" },
  { id: "experience", th: "ประสบการณ์", en: "Experience" },
  { id: "certificates", th: "เกียรติบัตร", en: "Certificates" },
  { id: "contact", th: "ติดต่อ", en: "Contact" },
];

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="px-6 pb-8">
      <div className="mx-auto max-w-6xl rounded-3xl bg-navy p-8 text-white md:p-10 dark:border dark:border-line">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold">{profile.short}</h3>
            <p className="mt-3 max-w-xs whitespace-pre-line text-sm text-white/70">{t(profile.role)}</p>
          </div>
          <div>
            <p className="mb-3 text-xs text-white/50">{t({ th: "เมนู", en: "Menu" })}</p>
            <ul className="space-y-2 text-sm">
              {menu.map((m) => <li key={m.id}><a href={`#${m.id}`} className="hover:text-sky">{t(m)}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs text-white/50">{t({ th: "ช่องทางติดต่อ", en: "Contact" })}</p>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => <SocialIcon key={s.name} s={s} />)}
            </div>
            <p className="mt-5 text-sm">{profile.email}</p>
            <p className="mt-1 text-sm text-white/70">Discord: {discord}</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/60">
          © {new Date().getFullYear()} {profile.short}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
