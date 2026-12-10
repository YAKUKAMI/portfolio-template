// All site content lives here. Replace placeholders with your own data.
// Each bilingual string is { th, en }.

export type T = { th: string; en: string };

export const profile = {
  name: { th: "ชื่อ นามสกุล", en: "Your Name" },
  short: "YourName",
  role: { th: "Frontend Developer & Designer", en: "Frontend Developer & Designer" },
  tagline: {
    th: "ความสำเร็จไม่ได้ขึ้นอยู่กับอายุ แต่มาจากความคิด",
    en: "Success doesn't depend on age. It comes from how you think.",
  },
  bio: {
    th: "เล่าเรื่องของคุณที่นี่ เริ่มเขียนโค้ดได้ยังไง ทำอะไรมาบ้าง และเชื่อในอะไร",
    en: "Tell your story here: how you started coding, what you've built, and what you believe in.",
  },
  quote: { th: "ทุกคนสามารถเป็นนวัตกรได้", en: "Anyone can be an innovator." },
  photo: "", // e.g. "/portfolio-template/me.png" — file goes in /public; include the basePath from next.config.mjs
  cv: "", // e.g. "/portfolio-template/files/cv.pdf"
  info: [
    { label: { th: "ชื่อ", en: "Name" }, value: "Your Name" },
    { label: { th: "โรงเรียน/ที่ทำงาน", en: "School/Work" }, value: "-" },
    { label: { th: "อีเมล", en: "Email" }, value: "you@example.com" },
  ],
};

export const services = ["Frontend", "UI/UX Design", "MVP & SaaS", "Business Systems", "Web Development"];

export const socials = [
  { name: "GitHub", url: "https://github.com/" },
  { name: "Instagram", url: "https://instagram.com/" },
  { name: "LinkedIn", url: "https://linkedin.com/" },
  { name: "Facebook", url: "https://facebook.com/" },
];

export const stats = [
  { value: 5, suffix: "+", label: { th: "ปีในสายเทค", en: "Years in Tech" } },
  { value: 20, suffix: "+", label: { th: "เกียรติบัตร", en: "Certificates" } },
  { value: 1000, suffix: "+", label: { th: "ผู้ใช้ & ลูกค้า", en: "Users & Clients" } },
  { value: 100000, suffix: "+", label: { th: "ยอดวิวรวม", en: "Total Views" } },
];

export type Project = {
  title: string;
  year: string;
  category: string;
  status: "Featured" | "Active" | "Not Active";
  desc: T;
  tags: string[];
  image?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    year: "2026",
    category: "Innovation Project",
    status: "Featured",
    desc: { th: "คำอธิบายโปรเจกต์สั้นๆ", en: "A short project description." },
    tags: ["Python", "AI"],
  },
  {
    title: "Project Two",
    year: "2025",
    category: "Web Development",
    status: "Active",
    desc: { th: "เว็บแอปตัวอย่าง", en: "An example web app." },
    tags: ["Next.js", "TypeScript"],
  },
  {
    title: "Project Three",
    year: "2024",
    category: "Graphic Design",
    status: "Not Active",
    desc: { th: "งานออกแบบโลโก้", en: "Logo design work." },
    tags: ["Figma"],
  },
];

// Icon slugs from https://devicon.dev (rendered via jsDelivr)
export const skills = {
  programming: ["python", "javascript", "typescript", "react", "nextjs", "tailwindcss", "html5", "css3", "postgresql"],
  software: ["git", "figma", "photoshop", "vscode"],
};

export type Certificate = { title: string; issuer: string; category: string; image?: string };

export const certificates: Certificate[] = [
  { title: "Example Award 2026", issuer: "Organizer", category: "Competitions" },
  { title: "Web Bootcamp", issuer: "Organizer", category: "Web Development" },
  { title: "CTF 2025", issuer: "Organizer", category: "Cybersecurity" },
];

export const contactChannels = ["Email", "Instagram", "Discord", "Facebook", "LINE"];
