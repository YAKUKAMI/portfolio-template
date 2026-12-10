"use client";
import { useState } from "react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { projects } from "@/data/site";
import { useLang } from "./lang";
import { Section, FilterTabs, categoriesOf } from "./Section";

export function Projects() {
  const { t } = useLang();
  const [cat, setCat] = useState("All");
  const shown = projects.filter((p) => cat === "All" || p.category === cat);
  return (
    <Section
      id="projects"
      eyebrow={t({ th: "ผลงาน", en: "Portfolio" })}
      title={t({ th: "โปรเจกต์", en: "My" })}
      accent={t({ th: "ของผม", en: "Projects" })}
      sub={t({ th: "ผลงานและโปรเจกต์ที่ผ่านมา", en: "Past work and projects" })}
    >
      <FilterTabs options={categoriesOf(projects)} value={cat} onChange={setCat} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-2xl border border-line bg-card p-2 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br from-soft to-sky/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image ? (
                <img src={p.image} alt={p.title} className="h-full w-full object-cover object-top" loading="lazy" />
              ) : (
                <span className="flex h-full items-center justify-center text-3xl font-bold text-primary/70">{p.title}</span>
              )}
              {p.featured && <span className="absolute left-2 top-2 rounded-md bg-navy px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">FEATURED</span>}
              <span className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${p.active ? "bg-emerald-500" : "bg-ink/70"}`}>
                {p.active ? "Active" : "Not Active"}
              </span>
            </div>
            <div className="p-3">
              <span className="rounded-md bg-soft px-2 py-0.5 text-[10px] text-primary">{p.category}</span>
              <h3 className="mt-2 font-bold">{p.title}</h3>
              <p className="text-xs text-muted">{t(p.subtitle)} · {p.year}</p>
              <p className="mt-2 line-clamp-3 text-sm text-muted">{t(p.desc)}</p>
              {p.award && <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-primary"><Trophy size={12} className="mt-0.5 shrink-0" />{t(p.award)}</p>}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-full border border-line px-2 py-0.5 text-[10px]">{tag}</span>)}
                {p.tags.length > 3 && <span className="text-[10px] text-muted2">+{p.tags.length - 3}</span>}
              </div>
              {p.url && (
                <a href={p.url} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary">
                  {p.url.includes("github.com") ? t({ th: "ดูโค้ด", en: "View code" }) : t({ th: "เปิดเว็บ", en: "Visit site" })} <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
