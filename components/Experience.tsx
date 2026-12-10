"use client";
import { CheckCircle2, MapPin } from "lucide-react";
import { experience } from "@/data/site";
import { useLang } from "./lang";
import { Section } from "./Section";

export function Experience() {
  const { t } = useLang();
  const { highlights, activities } = experience;
  return (
    <Section id="experience" eyebrow={t({ th: "ประสบการณ์", en: "Experience" })} title={t({ th: "กิจกรรม", en: "Activities &" })} accent={t({ th: "และประสบการณ์", en: "Experience" })}>
      <div className="grid gap-5 md:grid-cols-[3fr_2fr]">
        <div className="space-y-5">
          {highlights.map((h) => (
            <article key={h.title.en} className="overflow-hidden rounded-3xl border border-line bg-card p-2">
              <div className={`grid gap-2 ${h.photos.length > 1 ? "grid-cols-2" : ""}`}>
                {h.photos.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt={t(h.title)} className="aspect-[4/3] w-full rounded-2xl object-cover object-top" loading="lazy" />
                ))}
              </div>
              <div className="p-4">
                <p className="flex items-center gap-1.5 text-xs text-primary"><MapPin size={12} />{t(h.place)}</p>
                <h3 className="mt-1 text-lg font-bold">{t(h.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(h.story)}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="self-start rounded-3xl border border-line bg-card p-6">
          <h3 className="font-bold">{t({ th: "กิจกรรมอื่นๆ", en: "Other activities" })}</h3>
          <ul className="mt-4 space-y-3">
            {activities.map((a) => (
              <li key={a.en} className="flex gap-3 rounded-2xl bg-soft p-4 text-sm">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                {t(a)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
