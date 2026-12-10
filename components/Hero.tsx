"use client";
import { useEffect, useRef, useState } from "react";
import { profile, services, socials, stats } from "@/data/site";
import { useLang } from "./lang";

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1500, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}</span>;
}

function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line py-3">
      <div className="marquee gap-8 text-lg font-semibold text-gray-400">
        {row.map((s, i) => <span key={i} className="whitespace-nowrap">{s} •</span>)}
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className="pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="text-accent2">{t({ th: "สวัสดีครับ!", en: "Hello!" })}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-6xl">
            {t({ th: "ผม", en: "I'm " })}
            <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">{t(profile.name)}</span>
          </h1>
          <p className="mt-4 text-lg text-gray-300">{t(profile.role)}</p>
          <p className="mt-6 max-w-md text-gray-400">{t(profile.tagline)}</p>
          <div className="mt-8 flex gap-4">
            <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-semibold">{t({ th: "ผลงาน", en: "Portfolio" })}</a>
            <a href="#contact" className="rounded-full border border-line px-6 py-3 font-semibold">{t({ th: "จ้างงาน", en: "Hire Me" })}</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-400">
            {socials.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="hover:text-white">{s.name}</a>)}
          </div>
        </div>
        <div className="flex justify-center">
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt={t(profile.name)} className="max-h-[520px] rounded-3xl border border-line object-cover shadow-2xl shadow-accent/20" />
          ) : (
            <div className="aspect-square w-72 rounded-full bg-gradient-to-br from-accent to-accent2 opacity-80 blur-[1px]" />
          )}
        </div>
      </div>
      <Marquee items={Array(6).fill("HIRE ME")} />
      <Marquee items={services} />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-16 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className="rounded-2xl border border-line bg-card p-6 text-center">
            <div className="text-3xl font-bold text-accent2"><CountUp to={s.value} />{s.suffix}</div>
            <div className="mt-2 text-sm text-gray-400">{t(s.label)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
