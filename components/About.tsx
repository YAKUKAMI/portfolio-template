"use client";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/site";
import { useLang } from "./lang";
import { Eyebrow } from "./Section";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-6 py-20 md:grid-cols-[2fr_3fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-b from-sky to-primary">
        {profile.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.photo} alt="" className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2 object-contain" />
        )}
      </div>
      <div>
        <Eyebrow>{t({ th: "เกี่ยวกับผม", en: "About me" })}</Eyebrow>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          {t({ th: "สวัสดีครับ ผม", en: "Hi, I'm " })}
          {profile.short}
        </h2>
        <p className="mt-5 leading-relaxed text-muted">{t(profile.bio)}</p>
        <blockquote className="mt-6 border-l-2 border-primary pl-4 font-medium">“{t(profile.quote)}”</blockquote>
        <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
          {profile.info.map((row) => (
            <div key={row.label.en} className="flex gap-6 border-b border-line py-3 text-sm">
              <dt className="w-20 shrink-0 text-muted2">{t(row.label)}</dt>
              <dd className="font-medium">{t(row.value)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
          <a href="#contact" className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-white">
            {t({ th: "ติดต่อจ้างงาน", en: "Hire me" })} <ArrowUpRight size={14} />
          </a>
          <a href="#projects" className="flex items-center gap-1">{t({ th: "ดูผลงาน", en: "View projects" })} <ArrowRight size={14} /></a>
          {profile.cv && (
            <a href={profile.cv} className="flex items-center gap-1"><Download size={14} /> {t({ th: "ดาวน์โหลด CV", en: "Download CV" })}</a>
          )}
        </div>
      </div>
    </section>
  );
}
