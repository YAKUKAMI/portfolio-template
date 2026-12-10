"use client";
import { useState } from "react";
import { certificates } from "@/data/site";
import { useLang } from "./lang";
import { Section, FilterTabs, categoriesOf } from "./Section";

export function Certificates() {
  const { t } = useLang();
  const [cat, setCat] = useState("All");
  const shown = certificates.filter((c) => cat === "All" || c.category === cat);
  return (
    <Section id="certificates" eyebrow={t({ th: "ความสำเร็จ", en: "Achievements" })} title={t({ th: "เกียรติบัตรของผม", en: "My Certificates" })}>
      <FilterTabs options={categoriesOf(certificates)} value={cat} onChange={setCat} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <div key={c.title} className="overflow-hidden rounded-2xl border border-line bg-card">
            <div className="aspect-[4/3] bg-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {c.image && <img src={c.image} alt={c.title} className="h-full w-full object-cover" />}
            </div>
            <div className="p-4">
              <p className="text-xs text-accent2">{c.category}</p>
              <h3 className="mt-1 font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-500">{c.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
