import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm text-ink">
      <span className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

// Centered section header: "title <accent in italic blue>"
export function Section({ id, eyebrow, title, accent, sub, children }: { id: string; eyebrow: string; title: string; accent: string; sub?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <div className="mb-10 flex flex-col items-center text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-4xl font-bold md:text-5xl">
          {title} <span className="italic text-primary">{accent}</span>
        </h2>
        {sub && <p className="mt-3 text-muted">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

export function FilterTabs({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-8 flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`rounded-full border px-4 py-1.5 text-xs transition ${
            value === o ? "border-navy bg-navy text-white dark:border-primary dark:bg-primary" : "border-line bg-card text-ink hover:border-primary"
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

export function SocialIcon({ s, size = 36 }: { s: { name: string; url: string; icon?: string }; size?: number }) {
  return (
    <a
      href={s.url}
      target="_blank"
      rel="noreferrer"
      aria-label={s.name}
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-full border border-line bg-card transition hover:border-primary"
    >
      {s.icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://cdn.simpleicons.org/${s.icon}/0b1728`} alt="" className="h-4 w-4 dark:invert" />
      ) : (
        <span className="text-xs font-bold">{s.name.slice(0, 2)}</span>
      )}
    </a>
  );
}
