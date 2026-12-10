import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent2">{eyebrow}</p>
      <h2 className="mt-2 mb-10 text-3xl font-bold md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

export function FilterTabs({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`rounded-full border px-4 py-1.5 text-sm transition ${
            value === o ? "border-accent bg-accent text-white" : "border-line text-gray-400 hover:text-white"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function categoriesOf(items: { category: string }[]) {
  return ["All", ...Array.from(new Set(items.map((i) => i.category)))];
}
