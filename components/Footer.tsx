import { profile, socials } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-gray-500 md:flex-row">
        <p>© {new Date().getFullYear()} {profile.name.en}. All Rights Reserved.</p>
        <div className="flex gap-4">
          {socials.map((s) => <a key={s.name} href={s.url} className="hover:text-white">{s.name}</a>)}
        </div>
      </div>
    </footer>
  );
}
