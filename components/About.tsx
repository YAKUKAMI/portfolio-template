"use client";
import { profile } from "@/data/site";
import { useLang } from "./lang";
import { Section } from "./Section";

export function About() {
  const { t } = useLang();
  return (
    <Section id="about" eyebrow={t({ th: "เกี่ยวกับผม", en: "About Me" })} title={t(profile.name)}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="leading-relaxed text-gray-300">{t(profile.bio)}</p>
          <blockquote className="mt-6 border-l-4 border-accent pl-4 italic text-gray-400">“{t(profile.quote)}”</blockquote>
          <div className="mt-8 flex gap-4">
            <a href="#projects" className="rounded-full bg-accent px-5 py-2.5 font-semibold">{t({ th: "ดูผลงาน", en: "View projects" })}</a>
            {profile.cv && (
              <a href={profile.cv} className="rounded-full border border-line px-5 py-2.5 font-semibold">{t({ th: "ดาวน์โหลด CV", en: "Download CV" })}</a>
            )}
          </div>
        </div>
        <dl className="divide-y divide-line rounded-2xl border border-line bg-card">
          {profile.info.map((row) => (
            <div key={row.value + row.label.en} className="flex justify-between px-6 py-4">
              <dt className="text-gray-400">{t(row.label)}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
