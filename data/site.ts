// All site content lives here. Replace placeholders with your own data.
// Each bilingual string is { th, en }.

export type T = { th: string; en: string };

// Prefix for files in /public; must match basePath in next.config.mjs
const asset = (path: string) => `/portfolio-template${path}`;

export const profile = {
  name: { th: "ชื่อ นามสกุล", en: "Your Name" },
  short: "เซน",
  role: { th: "Frontend Developer & Designer", en: "Frontend Developer & Designer" },
  tagline: {
    th: "ความสำเร็จไม่ได้ขึ้นอยู่กับอายุ แต่มาจากความคิด",
    en: "Success doesn't depend on age. It comes from how you think.",
  },
  highlight: { value: "22+", label: { th: "เกียรติบัตร", en: "Certificates" }, sub: { th: "จากการแข่งขันและการอบรม", en: "From competitions and training" } },
  bio: {
    th: "เล่าเรื่องของคุณที่นี่ เริ่มเขียนโค้ดได้ยังไง ทำอะไรมาบ้าง และเชื่อในอะไร",
    en: "Tell your story here: how you started coding, what you've built, and what you believe in.",
  },
  quote: { th: "ทุกคนสามารถเป็นนวัตกรได้", en: "Anyone can be an innovator." },
  photo: asset("/me.png"),
  cv: "", // e.g. asset("/files/cv.pdf")
  email: "you@example.com",
  info: [
    { label: { th: "ชื่อ", en: "Name" }, value: "Your Name" },
    { label: { th: "ชื่อเล่น", en: "Nickname" }, value: "เซน" },
    { label: { th: "โรงเรียน", en: "School" }, value: "-" },
    { label: { th: "อีเมล", en: "Email" }, value: "you@example.com" },
  ],
};

export const services = ["Frontend", "UI/UX Design", "MVP & SaaS", "Business Systems", "Web Development"];
export const marquee = ["Web Development", "UI/UX Design", "Business Systems", "MVP & SaaS", "AI", "Python"];

// icon: slug from https://simpleicons.org (omit to show text instead)
export const socials = [
  { name: "Facebook", url: "https://facebook.com/", icon: "facebook" },
  { name: "Instagram", url: "https://instagram.com/", icon: "instagram" },
  { name: "GitHub", url: "https://github.com/YAKUKAMI", icon: "github" },
  { name: "Discord", url: "https://discord.com/", icon: "discord" },
];

// icon: lucide-react icon name, see components/Stats.tsx
export const stats = [
  { value: 5, suffix: "+", icon: "Cpu", label: { th: "Years In Tech", en: "Years In Tech" }, sub: { th: "ในสายเทคโนโลยี", en: "in technology" } },
  { value: 22, suffix: "", icon: "Award", label: { th: "Certificates", en: "Certificates" }, sub: { th: "รวมเกียรติบัตรทั้งหมด", en: "certificates earned" } },
  { value: 9, suffix: "", icon: "TrendingUp", label: { th: "Competitions", en: "Competitions" }, sub: { th: "รายการแข่งขันที่เข้าร่วม", en: "competitions entered" } },
  { value: 1000, suffix: "+", icon: "Users", label: { th: "Users", en: "Users" }, sub: { th: "ผู้ใช้งานผลงาน", en: "people using my work" } },
  { value: 10000, suffix: "+", icon: "Eye", label: { th: "Total Views", en: "Total Views" }, sub: { th: "ยอดวิวรวมทุกช่องทาง", en: "across all channels" } },
];

export type Project = {
  title: string;
  subtitle: string;
  year: string;
  category: string;
  featured?: boolean;
  active: boolean;
  desc: T;
  tags: string[];
  image?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Brain Tumor Segmentation",
    subtitle: "MRI Decision-Support System",
    year: "2026",
    category: "Innovation Project",
    featured: true,
    active: true,
    desc: { th: "ระบบช่วยระบุตำแหน่งเนื้องอกในสมองจากภาพ MRI ด้วย Attention U-Net", en: "Locates brain tumors in MRI scans with an Attention U-Net." },
    tags: ["Python", "Deep Learning", "U-Net"],
  },
  {
    title: "Project Two",
    subtitle: "Web App",
    year: "2025",
    category: "Web Development",
    active: true,
    desc: { th: "เว็บแอปตัวอย่าง", en: "An example web app." },
    tags: ["Next.js", "TypeScript"],
  },
  {
    title: "Project Three",
    subtitle: "Logo Design",
    year: "2024",
    category: "Graphic Design",
    active: false,
    desc: { th: "งานออกแบบโลโก้", en: "Logo design work." },
    tags: ["Figma"],
  },
];

// icon: slug from https://devicon.dev
export const skills = {
  programming: [
    { name: "Python", icon: "python" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Tailwind CSS", icon: "tailwindcss" },
    { name: "HTML", icon: "html5" },
    { name: "CSS", icon: "css3" },
  ],
  software: [
    { name: "Git", icon: "git" },
    { name: "Figma", icon: "figma" },
    { name: "Photoshop", icon: "photoshop" },
    { name: "VS Code", icon: "vscode" },
  ],
};

export type Certificate = { title: string; issuer: string; category: string; image?: string };

// Images live in /public/cer
const cer = (file: string) => asset(`/cer/${file}.jpg`);

export const certificates: Certificate[] = [
  { title: "Bronze Award – HKICO Final Round 2025-2026 (Python, Senior)", issuer: "Hong Kong International Computational Olympiad", category: "Competitions", image: cer("hkico-final-bronze-2026") },
  { title: "Bronze Award – HKICO Heat Round 2025-2026 (Python, Senior)", issuer: "Hong Kong International Computational Olympiad", category: "Competitions", image: cer("hkico-heat-bronze-2025") },
  { title: "Top 36 Finalist – Thailand Robot & Coding Challenge 2026 (Python)", issuer: "Kasetsart University", category: "Competitions", image: cer("robot-coding-challenge-2026") },
  { title: "KMUTNB Innovation Award 2026 – MRI Brain Tumor Localization (Attention U-Net)", issuer: "KMUTNB", category: "Competitions", image: cer("kmutnb-innovation-award-2026") },
  { title: "Coding Box High-School Edition 2026", issuer: "CPE Chiang Mai University × IEEE Thailand", category: "Competitions", image: cer("coding-box-2569") },
  { title: "Coding Box High-School Edition 2025", issuer: "CPE Chiang Mai University × IEEE Thailand", category: "Competitions", image: cer("coding-box-2568") },
  { title: "Mahout Game 2026 – Robotics Competition", issuer: "Faculty of Engineering, Chiang Mai University", category: "Robotics", image: cer("mahout-game-2026") },
  { title: "Young Innovators 2025 – Engineering Education Robot Contest", issuer: "KMITL", category: "Robotics", image: cer("young-innovators-2025") },
  { title: "Bebras Computational Thinking Challenge 2026", issuer: "Bebras Thailand / KMITL", category: "Competitions", image: cer("bebras-2026") },
  { title: "HCCDA-AI – Huawei Cloud Developer Certification", issuer: "Huawei Cloud", category: "AI", image: cer("huawei-hccda-ai") },
  { title: "Certificate of Competency – AI Literacy for Power Users", issuer: "TPQI × Huawei Thailand", category: "AI", image: cer("tpqi-ai-literacy") },
  { title: "OBEC AI Spark Camp & Hackathon", issuer: "OBEC (สพฐ.)", category: "AI", image: cer("obec-ai-spark") },
  { title: "AI Camp Season 2", issuer: "Hamster Hub", category: "AI", image: cer("ai-camp-s2") },
  { title: "Introduction to AI in the Workplace", issuer: "Samsung Innovation Campus", category: "AI", image: cer("samsung-ai-workplace") },
  { title: "Introduction to Programming with Python", issuer: "Samsung Innovation Campus", category: "Programming", image: cer("samsung-python") },
  { title: "Coding for Beginners", issuer: "Chula MOOC", category: "Programming", image: cer("chula-mooc-coding") },
  { title: "Python for Mathematical Thinking Workshop", issuer: "National Science Week 2025", category: "Programming", image: cer("python-math-workshop") },
  { title: "Game Development with Python", issuer: "ECE, Naresuan University", category: "Programming", image: cer("nu-python-game") },
  { title: "POSN Camp 1 – Computer (2026)", issuer: "POSN (สอวน.)", category: "Olympiad Camp", image: cer("posn-camp1-2569") },
  { title: "POSN Camp 1 – Computer (2025)", issuer: "POSN (สอวน.)", category: "Olympiad Camp", image: cer("posn-camp1-2568") },
  { title: "Staff – Thailand-Japan Game Programming Hackathon 2026", issuer: "PCSHS Phitsanulok", category: "Volunteer", image: cer("th-jp-game-hackathon-staff") },
  { title: "EF SET English Certificate – B1 Intermediate", issuer: "EF SET", category: "Language", image: cer("ef-set") },
];

export const contactChannels = ["Email", "Instagram", "Discord", "Facebook", "LINE"];
