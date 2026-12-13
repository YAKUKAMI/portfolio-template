"use client";
import { ArrowRight, ArrowUpRight, Quote, Sparkles } from "lucide-react";
import { marquee, profile, projects, services, socials } from "@/data/site";
import { useLang } from "./lang";
import { Eyebrow, SocialIcon } from "./Section";

function HireBadge() {
  const text = "HIRE ME • HIRE ME • ";
  return (
    <a href="#contact" className="relative flex h-24 w-24 items-center justify-center rounded-full bg-card shadow-lg">
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0">
        <defs><path id="circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
        <text className="fill-ink text-[10px] font-bold tracking-[4px]"><textPath href="#circle" textLength="224" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white"><ArrowUpRight size={18} /></span>
    </a>
  );
}

// Faded featured-project cards that fill the empty space beside the title (desktop only).
function SideShowcase() {
  const { t } = useLang();
  const picks = projects.filter((p) => p.featured && p.image).slice(0, 2);
  const pos = ["left-6 -rotate-6", "right-6 rotate-6"];
  return (
    <div className="pointer-events-none absolute inset-x-0 top-36 mx-auto hidden max-w-6xl xl:block">
      {picks.map((p, i) => (
        <a key={p.title} href="#projects" className={`pointer-events-auto absolute ${pos[i]} w-52 rounded-2xl bg-card p-2 opacity-60 shadow-lg transition hover:rotate-0 hover:opacity-100`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt="" className="aspect-[4/3] w-full rounded-xl object-cover object-top" />
          <p className="mt-2 truncate px-1 text-left text-xs font-semibold">{p.title}</p>
          <p className="truncate px-1 text-left text-[10px] text-muted2">{t(p.award ?? p.subtitle)}</p>
        </a>
      ))}
    </div>
  );
}

export function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className="grid-bg relative overflow-hidden pt-28">
      <SideShowcase />
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="flex justify-center"><Eyebrow>{t({ th: "สวัสดีครับ!", en: "Hello!" })}</Eyebrow></div>
        <h1 className="mt-4 text-5xl font-bold md:text-7xl">
          {t({ th: "ผม ", en: "I'm " })}
          <span className="italic text-primary">{t(profile.name)}</span>
        </h1>
        <p className="mt-4 text-lg text-muted">{t(profile.role)}</p>
      </div>

      <div className="relative mx-auto mt-6 grid max-w-6xl items-end gap-8 px-6 md:grid-cols-[1fr_auto_1fr]">
        <div className="order-2 pb-16 md:order-1">
          <Quote className="fill-primary text-primary" size={28} />
          <p className="mt-3 max-w-xs text-muted">{t(profile.tagline)}</p>
          <p className="mt-10 font-bold text-primary">
            {profile.highlight.value} {t(profile.highlight.label)}
          </p>
          <p className="text-xs text-muted2">{t(profile.highlight.sub)}</p>
        </div>

        <div className="relative order-1 mx-auto w-[340px] md:order-2">
          <div className="absolute inset-x-0 bottom-0 mx-auto h-[72%] w-full rounded-t-full bg-sky" />
          {profile.heroPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.heroPhoto} alt={t(profile.name)} className="relative mx-auto max-h-[460px]" />
          ) : (
            <div className="relative h-[420px] w-[300px]" />
          )}
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-card p-1.5 shadow-lg">
            <a href="#projects" className="flex items-center gap-3 whitespace-nowrap rounded-full bg-navy py-2 pl-5 pr-2 text-sm font-semibold text-white">
              {t({ th: "ผลงาน", en: "Portfolio" })}
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary"><ArrowRight size={14} /></span>
            </a>
            <a href="#contact" className="whitespace-nowrap px-4 text-sm font-semibold">{t({ th: "จ้างงาน", en: "Hire Me" })}</a>
          </div>
        </div>

        <div className="order-3 flex flex-col items-end gap-6 pb-16">
          <HireBadge />
          <div className="flex max-w-[260px] flex-wrap justify-end gap-2">
            {services.map((s, i) => (
              <span key={s} className={`rounded-full px-3 py-1.5 text-xs font-medium text-white ${i % 2 ? "bg-primary" : "bg-navy"}`}>{s}</span>
            ))}
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white"><Sparkles size={12} /></span>
          </div>
          <div className="text-right">
            <p className="mb-2 text-xs italic text-muted2">{t({ th: "ติดตามผมได้ที่", en: "Follow me on" })}</p>
            <div className="flex flex-wrap justify-end gap-2">
              {socials.map((s) => <SocialIcon key={s.name} s={s} />)}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden bg-navy py-4">
        <div className="marquee items-center text-xl font-semibold text-white">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((s, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <span className="px-8">{s}</span>
              <span className="text-sky">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
