"use client";
import { useEffect, useRef, useState } from "react";
import { Award, Cpu, FolderGit2, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { stats } from "@/data/site";
import { useLang } from "./lang";
import { Eyebrow } from "./Section";

const icons: Record<string, LucideIcon> = { Award, Cpu, FolderGit2, TrendingUp, Users };

const compact = (n: number) => (n >= 1e6 ? `${Math.round(n / 1e6)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : `${n}`);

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
  return <span ref={ref}>{compact(n)}</span>;
}

export function Stats() {
  const { t } = useLang();
  return (
    <section id="stats" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <Eyebrow>Highlights</Eyebrow>
          <h2 className="mt-2 text-2xl font-bold">{t({ th: "ผลลัพธ์การเติบโต", en: "Growth in Numbers" })}</h2>
        </div>
        <p className="text-xs text-muted">{t({ th: "ประสบการณ์และผลงาน", en: "Experience and results" })}</p>
      </div>
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-card md:grid-cols-5">
        {stats.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <div key={i} className="border-line p-6 [&:not(:last-child)]:border-r">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-soft text-primary"><Icon size={16} /></span>
              <div className="mt-6 text-3xl font-bold">
                <CountUp to={s.value} />
                <span className="text-xl text-primary">{s.suffix}</span>
              </div>
              <div className="mt-1 text-sm font-medium">{t(s.label)}</div>
              <div className="text-xs text-muted2">{t(s.sub)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
