"use client";
import { useState, type FormEvent } from "react";
import { contactChannels, profile } from "@/data/site";
import { useLang } from "./lang";
import { Section } from "./Section";

// No backend: the form opens the visitor's mail app. Swap handleSubmit for an API route if needed.
export function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", channel: contactChannels[0], message: "" });
  const email = profile.info.find((r) => r.label.en === "Email")?.value ?? "";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (reply via ${form.channel})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Contact from " + form.name)}&body=${encodeURIComponent(body)}`;
  }

  const input = "w-full rounded-lg border border-line bg-bg px-4 py-3 outline-none focus:border-accent";
  return (
    <Section id="contact" eyebrow={t({ th: "ติดต่อ", en: "Get In Touch" })} title={t({ th: "ติดต่อผม", en: "Contact Me" })}>
      <p className="-mt-6 mb-10 text-gray-400">
        {t({ th: "มีโปรเจกต์ ไอเดีย หรืออยากคุยเรื่อง collaboration ทักมาได้เลย", en: "Have a project, an idea, or a collaboration in mind? Reach out." })}
      </p>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 rounded-2xl border border-line bg-card p-6">
        <input required placeholder={t({ th: "ชื่อ", en: "Name" })} className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <select className={input} value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}>
          {contactChannels.map((c) => <option key={c}>{c}</option>)}
        </select>
        <textarea required rows={5} placeholder={t({ th: "ข้อความ", en: "Message" })} className={input} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="rounded-full bg-accent px-6 py-3 font-semibold">{t({ th: "ส่งข้อความ", en: "Send Message" })}</button>
      </form>
    </Section>
  );
}
