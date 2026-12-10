"use client";
import { useState } from "react";
import { projects } from "@/data/site";
import { useLang } from "./lang";
import { Section, FilterTabs, categoriesOf } from "./Section";

const badge = { Featured: "bg-accent", Active: "bg-emerald-600", "Not Active": "bg-gray-600" };

export function Projects() {
  const { t } = useLang();
  const [cat, setCat] = useState("All");
  const shown = projects.filter((p) => cat === "All" || p.category === cat);
  return (
    <Section id="projects" eyebrow={t({ th: "ผลงาน", en: "Portfolio" })} title={t({ th: "โปรเจกต์ของผม", en: "My Projects" })}>
      <FilterTabs options={categoriesOf(projects)} value={cat} onChange={setCat} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-2xl border border-line bg-card transition hover:-translate-y-1 hover:border-accent">
            <div className="relative aspect-video bg-gradient-to-br from-accent/30 to-accent2/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image && <img src={p.image} alt={p.title} className="h-full w-full object-cover" />}
              <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${badge[p.status]}`}>{p.status}</span>
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <span className="text-sm text-gray-500">{p.year}</span>
              </div>
              <p className="mt-2 text-sm text-gray-400">{t(p.desc)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((tag) => <span key={tag} className="rounded-md bg-line px-2 py-0.5 text-xs">{tag}</span>)}
              </div>
              {p.url && <a href={p.url} className="mt-4 inline-block text-sm text-accent2">{t({ th: "ดูรายละเอียด →", en: "View Details →" })}</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
