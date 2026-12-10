import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import { LangProvider } from "@/components/lang";
import { profile } from "@/data/site";
import "./globals.css";

const prompt = Prompt({ subsets: ["latin", "thai"], weight: ["400", "500", "600", "700", "800"], variable: "--font-prompt" });

export const metadata: Metadata = { title: `${profile.name.en} | Portfolio`, description: profile.tagline.en };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={prompt.variable}>
      <body className="font-sans antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
