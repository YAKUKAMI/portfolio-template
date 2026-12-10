"use client";
import { skills } from "@/data/site";
import { useLang } from "./lang";
import { Section } from "./Section";

const icon = (slug: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

function Grid({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 font-semibold text-gray-300">{title}</h3>
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {items.map((s) => (
          <div key={s} className="flex flex-col items-center gap-2 rounded-xl border border-line bg-card p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon(s)} alt={s} className="h-10 w-10" loading="lazy" />
            <span className="text-xs capitalize text-gray-400">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const { t } = useLang();
  return (
    <Section id="skills" eyebrow={t({ th: "ทักษะ", en: "Expertise" })} title={t({ th: "เครื่องมือที่ใช้", en: "Tools I Use" })}>
      <div className="space-y-10">
        <Grid title="Programming" items={skills.programming} />
        <Grid title="Software" items={skills.software} />
      </div>
    </Section>
  );
}
