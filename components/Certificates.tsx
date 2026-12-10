"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { certificates, type Certificate } from "@/data/site";
import { useLang } from "./lang";
import { Section, FilterTabs, categoriesOf } from "./Section";

function Card({ c }: { c: Certificate }) {
  return (
    <div className="w-64 shrink-0 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative aspect-[16/10] bg-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {c.image && <img src={c.image} alt={c.title} className="h-full w-full object-cover" loading="lazy" />}
        <span className="absolute left-2 top-2 rounded-md bg-navy px-2 py-0.5 text-[10px] font-semibold text-white">{c.category}</span>
      </div>
      <div className="p-3">
        <p className="truncate text-[11px] text-primary">{c.issuer}</p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold">{c.title}</h3>
      </div>
    </div>
  );
}

function Row({ items, reverse }: { items: Certificate[]; reverse?: boolean }) {
  if (!items.length) return null;
  const loop = [...items, ...items];
  return (
    <div className="marquee-hover fade-x overflow-hidden py-2">
      <div className={`marquee gap-4 ${reverse ? "marquee-reverse" : ""}`} style={{ animationDuration: `${items.length * 5}s` }}>
        {loop.map((c, i) => <Card key={i} c={c} />)}
      </div>
    </div>
  );
}

export function Certificates() {
  const { t } = useLang();
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const shown = certificates.filter(
    (c) => (cat === "All" || c.category === cat) && (c.title + c.issuer).toLowerCase().includes(q.toLowerCase()),
  );
  const half = Math.ceil(shown.length / 2);
  return (
    <Section id="certificates" eyebrow={t({ th: "ความสำเร็จ", en: "Achievements" })} title={t({ th: "เกียรติบัตร", en: "My" })} accent={t({ th: "ของผม", en: "Certificates" })}>
      <div className="mx-auto mb-6 flex max-w-sm items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5">
        <Search size={16} className="text-muted2" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t({ th: "ค้นหาเกียรติบัตร...", en: "Search certificates..." })} className="w-full bg-transparent text-sm outline-none" />
      </div>
      <FilterTabs options={categoriesOf(certificates)} value={cat} onChange={setCat} />
      {shown.length === 0 && <p className="text-center text-muted">{t({ th: "ไม่พบเกียรติบัตร", en: "No certificates found" })}</p>}
      {shown.length > 0 && shown.length < 6 ? (
        <div className="flex flex-wrap justify-center gap-4">{shown.map((c) => <Card key={c.title} c={c} />)}</div>
      ) : (
        <div className="-mx-6 md:-mx-[calc((100vw-72rem)/2+1.5rem)]">
          <Row items={shown.slice(0, half)} />
          <Row items={shown.slice(half)} reverse />
        </div>
      )}
    </Section>
  );
}
