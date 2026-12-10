"use client";
import { Code2, Wrench, type LucideIcon } from "lucide-react";
import { skills } from "@/data/site";
import { useLang } from "./lang";
import { Section } from "./Section";

const icon = (slug: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

function Card({ title, Icon, items }: { title: string; Icon: LucideIcon; items: { name: string; icon: string }[] }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6">
      <h3 className="mb-5 flex items-center gap-3 font-semibold">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white"><Icon size={14} /></span>
        {title}
      </h3>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {items.map((s) => (
          <div key={s.name} className="flex flex-col items-center gap-2 rounded-xl bg-soft py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon(s.icon)} alt="" className="h-7 w-7" loading="lazy" />
            <span className="text-[11px] text-muted">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const { t } = useLang();
  return (
    <Section id="skills" eyebrow={t({ th: "ความเชี่ยวชาญ", en: "Expertise" })} title={t({ th: "ทักษะ", en: "My" })} accent={t({ th: "ของผม", en: "Skills" })}>
      <div className="grid gap-5 md:grid-cols-[3fr_2fr]">
        <Card title={t({ th: "ทักษะด้านโปรแกรมมิ่ง", en: "Programming" })} Icon={Code2} items={skills.programming} />
        <Card title={t({ th: "ทักษะด้านซอฟต์แวร์", en: "Software" })} Icon={Wrench} items={skills.software} />
      </div>
    </Section>
  );
}
