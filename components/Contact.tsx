"use client";
import { useState, type FormEvent } from "react";
import { AtSign, Mail, MessageCircle, MessageSquare, Send, User } from "lucide-react";
import { contactChannels, discord, profile, socials } from "@/data/site";
import { useLang } from "./lang";
import { Section, SocialIcon } from "./Section";

// No backend: the form opens the visitor's mail app. Swap handleSubmit for an API route if needed.
export function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", channel: contactChannels[0], handle: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (reply via ${form.channel}: ${form.handle})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Contact from " + form.name)}&body=${encodeURIComponent(body)}`;
  }

  const input = "w-full rounded-xl border border-line bg-soft px-4 py-3 text-sm outline-none focus:border-primary";
  const label = "mb-2 flex items-center gap-2 text-sm font-medium";
  return (
    <Section
      id="contact"
      eyebrow={t({ th: "ติดต่อ", en: "Get in touch" })}
      title={t({ th: "ติดต่อ", en: "Contact" })}
      accent={t({ th: "ผม", en: "Me" })}
      sub={t({ th: "มีโปรเจกต์ ไอเดีย หรืออยากคุยเรื่อง collaboration ทักมาได้เลย", en: "Have a project, an idea, or a collaboration in mind? Reach out." })}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-card p-6">
          <p className="text-[11px] font-semibold tracking-widest text-primary">CONTACT</p>
          <h3 className="mt-1 text-lg font-bold">{profile.short}</h3>
          <div className="mt-6 space-y-3 rounded-2xl border border-line bg-soft p-5">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-primary"><Mail size={16} /></span>
              {profile.email}
            </a>
            <p className="flex items-center gap-3 text-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-primary"><MessageCircle size={16} /></span>
              Discord: {discord}
            </p>
          </div>
          <p className="mb-3 mt-6 text-xs text-muted2">{t({ th: "ช่องทางอื่น", en: "Other channels" })}</p>
          <div className="flex flex-wrap gap-2">{socials.map((s) => <SocialIcon key={s.name} s={s} size={40} />)}</div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-card p-6">
          <p className="text-[11px] text-primary">{t({ th: "แบบฟอร์มติดต่อ", en: "Contact form" })}</p>
          <h3 className="mt-1 text-xl font-bold">{t({ th: "ส่งข้อความหาได้ตรงนี้", en: "Send me a message" })}</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label}><User size={14} className="text-primary" />{t({ th: "ชื่อ", en: "Name" })}</label>
              <input required className={input} placeholder={t({ th: "ชื่อของคุณ", en: "Your name" })} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className={label}><AtSign size={14} className="text-primary" />{t({ th: "ช่องทางติดต่อกลับ", en: "Reply via" })}</label>
              <div className="flex gap-2">
                <select className={`${input} w-auto`} value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}>
                  {contactChannels.map((c) => <option key={c}>{c}</option>)}
                </select>
                <input className={input} placeholder="@username" value={form.handle} onChange={(e) => setForm({ ...form, handle: e.target.value })} />
              </div>
            </div>
          </div>
          <label className={`${label} mt-4`}><MessageSquare size={14} className="text-primary" />{t({ th: "ข้อความ", en: "Message" })}</label>
          <textarea required rows={5} className={input} placeholder={t({ th: "บอกเราหน่อยว่าอยากคุยเรื่องอะไร...", en: "Tell me what you'd like to talk about..." })} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[11px] text-muted2">{t({ th: "ข้อความจะส่งผ่านอีเมล", en: "Sent via email" })}</p>
            <button className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">
              <Send size={14} />{t({ th: "ส่งข้อความ", en: "Send" })}
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
}
