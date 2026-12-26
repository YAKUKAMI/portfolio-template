// All site content lives here. Replace placeholders with your own data.
// Each bilingual string is { th, en }.

export type T = { th: string; en: string };

// Prefix for files in /public; must match basePath in next.config.mjs
const asset = (path: string) => `/portfolio-template${path}`;

export const profile = {
  name: { th: "พัชรดนัย สุขยุคล", en: "Patcharadanai Sukyukol" },
  short: "เซน",
  brand: "Zen", // navbar logo, top-left
  role: { th: "AI & Python Developer\nFounder of z2zs", en: "AI & Python Developer\nFounder of z2zs" },
  tagline: { th: "ทุกคนล้วนเป็นนักประดิษฐ์", en: "Everyone is an inventor." },
  highlight: { value: "25+", label: { th: "เกียรติบัตร", en: "Certificates" }, sub: { th: "จากการแข่งขันและการอบรม", en: "From competitions and training" } },
  bio: {
    th: "ผมเริ่มต้นจากการทำโปรเจกต์คอมพิวเตอร์เล็กๆ ได้ทดลองอะไรหลายๆ อย่าง และพัฒนาเว็บสำหรับเปิดเพลงตามสายให้โรงเรียน จนปัจจุบันกลุ่มคนที่ช่วยกันทำโปรเจกต์นั้นได้กลายเป็นทีม และทุกงานที่ลงแข่งแบบทีม ผมมักจะเป็นหัวหน้าทีม งานที่ดีสำหรับผมไม่ใช่แค่งานที่ใช้งานได้ แต่ต้องใช้ง่าย น่าเชื่อถือ และแก้ปัญหาให้ผู้ใช้ได้จริง ตอนนี้ผมกำลังศึกษาอยู่ที่ จภ.พิษณุโลก และเป็น Founder of z2zs",
    en: "I started with small computer projects, experimenting with many things, and built a web app that runs the school's PA music. The group of friends who built those projects with me has since become a team, and I usually lead the teams I compete with. To me, good work isn't just work that runs: it has to be easy to use, reliable, and truly solve users' problems. I'm currently studying at PCSHS Phitsanulok and am the Founder of z2zs.",
  },
  quote: { th: "ผมอยากเปลี่ยนประเทศไทย ให้เป็นประเทศแนวหน้าของโลก", en: "I want to change Thailand into one of the world's leading nations." },
  heroPhoto: asset("/me.png"),
  logo: asset("/logo.png"),
  favicon: asset("/favicon.png"),
  aboutPhoto: asset("/me-about.jpg"), // full photo with background, cropped 4:5
  cv: "", // e.g. asset("/files/cv.pdf")
  email: "patcharadanai@z2zs.space",
  info: [
    { label: { th: "ชื่อ", en: "Name" }, value: { th: "พัชรดนัย สุขยุคล", en: "Patcharadanai Sukyukol" } },
    { label: { th: "ชื่อเล่น", en: "Nickname" }, value: { th: "เซน", en: "Zen" } },
    { label: { th: "อายุ", en: "Age" }, value: { th: "17 ปี", en: "17" } },
    { label: { th: "โรงเรียน", en: "School" }, value: { th: "โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย พิษณุโลก", en: "Princess Chulabhorn Science High School Phitsanulok" } },
    { label: { th: "ตำแหน่ง", en: "Position" }, value: { th: "Founder of z2zs", en: "Founder of z2zs" } },
    { label: { th: "อีเมล", en: "Email" }, value: { th: "patcharadanai@z2zs.space", en: "patcharadanai@z2zs.space" } },
  ],
};

export const services = ["Web Development", "Coding Tutor", "Algorithms", "AI / Deep Learning"];
export const marquee = ["Web Development", "AI", "Python", "C++", "Algorithms", "Robotics", "Next.js"];

// icon: slug from https://simpleicons.org (omit to show text instead)
export const socials = [
  { name: "GitHub", url: "https://github.com/YAKUKAMI", icon: "github" },
  { name: "Instagram", url: "https://instagram.com/zenjapainai", icon: "instagram" },
  { name: "LINE", url: "https://line.me/ti/p/62E3WhyHqq", icon: "line" },
];

// Shown as text: Discord has no public profile link by username
export const discord = "kaminozen";

// icon: lucide-react icon name, see components/Stats.tsx
export const stats = [
  { value: 4, suffix: "+", icon: "Cpu", label: { th: "Years Coding", en: "Years Coding" }, sub: { th: "ปีที่เขียนโค้ด", en: "years of coding" } },
  { value: 20, suffix: "+", icon: "FolderGit2", label: { th: "Projects", en: "Projects" }, sub: { th: "โปรเจกต์ที่ทำ", en: "projects built" } },
  { value: 19, suffix: "", icon: "TrendingUp", label: { th: "Competitions", en: "Competitions" }, sub: { th: "รายการแข่งขันที่เข้าร่วม", en: "competitions entered" } },
  { value: 4, suffix: "", icon: "Award", label: { th: "Awards", en: "Awards" }, sub: { th: "รางวัลที่ได้รับ", en: "awards won" } },
  { value: 500, suffix: "+", icon: "Users", label: { th: "Users", en: "Users" }, sub: { th: "ผู้ใช้งานผลงาน", en: "people using my work" } },
];

export type Project = {
  title: string;
  subtitle: T;
  year: string;
  category: string;
  featured?: boolean;
  active: boolean;
  desc: T;
  tags: string[];
  award?: T;
  image?: string;
  video?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Brain Tumor Segmentation",
    subtitle: { th: "ระบบช่วยระบุตำแหน่งเนื้องอกในสมองจากภาพ MRI", en: "Brain tumor localization from MRI scans" },
    year: "2026",
    category: "Innovation / AI",
    featured: true,
    active: true,
    desc: {
      th: "โมเดล AI แบ่งส่วนเนื้องอกจากภาพ MRI พร้อมเว็บต้นแบบแสดงผล โมเดล V4 ได้ค่า Dice เฉลี่ยประมาณ 0.94 บนชุดข้อมูลพัฒนา ผมเป็นหัวหน้าทีม ทำตั้งแต่เตรียมข้อมูล ทดลองโมเดล ประเมินผล ไปจนถึงทำเว็บ",
      en: "An AI model that segments tumors in MRI scans, with a prototype web viewer. Model V4 reaches a mean Dice of about 0.94 on the development set. As team leader, I worked on data prep, model experiments, evaluation and the web prototype.",
    },
    tags: ["Python", "nnU-Net", "SwinUNETR"],
    award: { th: "นำเสนอที่ KOSEN Nagano College ประเทศญี่ปุ่น", en: "Presented at KOSEN Nagano College, Japan" },
    image: asset("/kosen/presentation.jpg"),
    video: asset("/videos/tuma.mp4"),
    url: "https://github.com/YAKUKAMI/TUMA---AI-assistant-project",
  },
  {
    title: "WAREE information",
    subtitle: { th: "เว็บรวมข่าวและข้อมูลสถานการณ์น้ำ", en: "Thai water news and data hub" },
    year: "2026",
    category: "Web Development",
    featured: true,
    active: true,
    desc: {
      th: "ดึงข่าวเรื่องน้ำปนเปื้อนจาก RSS ของสำนักข่าวไทยมารวมไว้ที่เดียว พร้อมแผนที่จุดเสี่ยงคุณภาพน้ำ ผู้ใช้บอกว่าเว็บนี้ช่วยเขาได้จริง",
      en: "Collects contaminated-water news from Thai outlets' RSS feeds in one place, with a map of water-quality risk spots. Users said it genuinely helped them.",
    },
    tags: ["React", "TypeScript", "Supabase", "Leaflet"],
    image: asset("/projects/waree.jpg"),
    video: asset("/videos/waree.mp4"),
    url: "https://wareeiformation.com/",
  },
  {
    title: "Bang Rakam 3D",
    subtitle: { th: "ตัวแก้ไขผังเมืองสามมิติ", en: "3D urban planning editor" },
    year: "2026",
    category: "Web Development",
    active: true,
    desc: {
      th: "จำลองเทศบาลตำบลบางระกำเป็นเมือง 3 มิติจากข้อมูลแผนที่จริง ย้าย หมุน ปรับความสูงอาคาร วาดถนน แบ่งโซน และเทียบผังก่อน/หลังแก้ได้",
      en: "Recreates Bang Rakam municipality in 3D from real map data. Move, rotate and resize buildings, draw roads, paint zones, and compare before/after plans.",
    },
    tags: ["Three.js", "React", "TypeScript", "OpenStreetMap"],
    image: asset("/projects/bang-rakam-3d.jpg"),
    url: "https://yakukami.github.io/bang-rakam-3d/",
  },
  {
    title: "BruteForce",
    subtitle: { th: "เว็บฝึกเขียนโปรแกรมแข่งขันภาษาไทย", en: "Thai competitive programming practice" },
    year: "2026",
    category: "Web Development",
    active: true,
    desc: {
      th: "คลังโจทย์ภาษาไทย กรองตามสนามแข่ง ระดับ Rating และหมวดอัลกอริทึม เขียนและตรวจโค้ด Python ได้ในเบราว์เซอร์ พร้อมติดตามความก้าวหน้า",
      en: "A Thai problem archive filterable by contest, rating and algorithm topic. Write and judge Python in the browser and track your progress.",
    },
    tags: ["Next.js", "Supabase", "Firebase", "Python"],
    image: asset("/projects/bruteforce.jpg"),
    url: "https://bruteforce-yakukami.web.app",
  },
  {
    title: "KeepKapook",
    subtitle: { th: "แอปฝึกนิสัยการออมสำหรับวัยรุ่น", en: "Saving-habit app for teens" },
    year: "2026",
    category: "Mobile App",
    active: true,
    desc: {
      th: "เปลี่ยนเป้าหมายการออมเป็น \"กระปุก\" สนุกกับการเก็บเงินผ่าน EXP, เลเวล, Badge และ Streak มีทั้งเว็บและแอป Flutter",
      en: "Turns each saving goal into a \"piggy bank\", with EXP, levels, badges and streaks to keep you saving. Built for web and as a Flutter app.",
    },
    tags: ["Next.js", "Flutter", "Dart", "Firebase"],
    image: asset("/projects/keepkapook.jpg"),
    url: "https://keepkapook-8fa2d2.web.app",
  },
  {
    title: "SAPA Song Request",
    subtitle: { th: "เว็บขอเพลงเปิดตามสายของโรงเรียน", en: "School PA song-request web app" },
    year: "2026",
    category: "Web Development",
    active: false,
    desc: {
      th: "ให้นักเรียนส่งชื่อและลิงก์เพลงที่อยากฟัง เพื่อเปิดตามสายในกิจกรรมของโรงเรียน",
      en: "Lets students submit songs by name and link to be played over the school PA during events.",
    },
    tags: ["HTML", "JavaScript", "Firebase"],
    image: asset("/projects/song-request.jpg"),
    url: "https://sapa-activities.web.app",
  },
  {
    title: "Khao Yai SafeTrail",
    subtitle: { th: "เว็บแจ้งเหตุไฟป่าเขาใหญ่", en: "Khao Yai wildfire reporting app" },
    year: "2026",
    category: "Web Development",
    active: true,
    desc: {
      th: "เว็บแอปสำหรับนักท่องเที่ยวเขาใหญ่ แจ้งเตือนเมื่อมีไฟป่าในระยะ 5 กม. นำทางไปจุดปลอดภัยที่ใกล้ที่สุด แจ้งเหตุไฟป่า ควัน หรือคนเจ็บพร้อมพิกัด GPS และกดขอความช่วยเหลือ SOS ได้ รองรับ 4 ภาษา",
      en: "A web app for Khao Yai visitors: alerts when a wildfire is within 5 km, guides you to the nearest safe zone, reports fire, smoke or injuries with GPS location, and sends SOS. Available in 4 languages.",
    },
    tags: ["JavaScript", "Firebase", "Leaflet"],
    image: asset("/projects/safetrail.jpg"),
    url: "https://faipa-8fa0b.web.app",
  },
  {
    title: "Floodworks",
    subtitle: { th: "เกมวางแผนรับมือน้ำท่วม", en: "Flood-defense strategy game" },
    year: "2026",
    category: "Game",
    active: true,
    desc: {
      th: "เกมวางแผนปกป้องชุมชนจากน้ำท่วม สร้างแนวกั้น บ่อรับน้ำ คลอง ประตูน้ำ และปั๊ม ภายใต้งบจำกัด แล้วปล่อยน้ำทดสอบด้วยระบบจำลองการไหลของน้ำ มีภาษาไทย/อังกฤษ พัฒนาสำหรับโครงการ NSC",
      en: "Protect communities from floods by building levees, basins, canals, gates and pumps on a budget, then test them with a water-flow simulation. Thai/English UI. Built for the NSC competition.",
    },
    tags: ["Unity", "C#", "Blender"],
    image: asset("/projects/floodworks.jpg"),
  },
  {
    title: "ReMind",
    subtitle: { th: "เกมต่อคำภาษาไทยฟื้นฟูผู้ป่วยหลอดเลือดสมอง", en: "Thai word game for stroke rehabilitation" },
    year: "2026",
    category: "Mobile App",
    active: true,
    desc: {
      th: "เกมต่อคำภาษาไทยช่วยผู้ป่วยหลอดเลือดสมองฝึกนึกคำและภาษา ลากตัวอักษรใส่ช่องให้ตรงกับภาพ ฟังเสียงอ่านได้ ตอบผิดไม่เสียชีวิต มีโหมดตัวใหญ่สำหรับผู้สูงอายุ",
      en: "A Thai word-building game that helps stroke survivors practice word retrieval. Drag letters to spell the pictured word, hear it read aloud, no penalty for mistakes, and a large-text accessibility mode.",
    },
    tags: ["React Native", "Expo", "TypeScript"],
    image: asset("/projects/remind.jpg"),
  },
  {
    title: "JARVIS",
    subtitle: { th: "ผู้ช่วยส่วนตัวบน Windows", en: "Personal assistant for Windows" },
    year: "2026",
    category: "AI",
    active: true,
    desc: {
      th: "ผู้ช่วย AI ที่คุยได้ทั้งข้อความและตอบเป็นเสียงไทย-อังกฤษแบบออฟไลน์ สั่งเปิดโปรแกรมอย่าง Chrome, VS Code หรือ Spotify ได้ และกำลังทดลองให้ควบคุมหน้าจอเองได้",
      en: "An AI assistant that chats by text and answers aloud in Thai and English offline. It can open apps like Chrome, VS Code or Spotify, and computer control is being prototyped.",
    },
    tags: ["Python", "Codex CLI", "TTS"],
  },
  {
    title: "plasmaVE",
    subtitle: { th: "เครื่องล้างผักด้วยน้ำพลาสมา", en: "Plasma-activated water vegetable washer" },
    year: "2026",
    category: "Research",
    active: true,
    desc: {
      th: "โครงงานออกแบบเครื่องล้างผักด้วยน้ำพลาสมา (PAW) เพื่อลดเชื้อจุลินทรีย์ ขนาด 26×26×28 ซม. ใช้น้ำ 2 ลิตรต่อรอบ มีแบบ 3D และ blueprint แล้ว กำลังเตรียมสร้างต้นแบบและทดลองเทียบกับน้ำประปาและโอโซน",
      en: "Designing a plasma-activated water (PAW) vegetable washer to reduce microbes: 26×26×28 cm, 2 L of water per cycle. The 3D design and blueprint are done; the prototype and tests against tap water and ozone are next.",
    },
    tags: ["Blender", "Research", "Hardware"],
    image: asset("/projects/plasmave.jpg"),
  },
];

export const experience = {
  highlights: [
  {
    title: { th: "ตัวแทนประเทศไทย HKICO รอบ Final", en: "Thailand representative, HKICO Final Round" },
    place: { th: "เหรียญทองแดง · Python ระดับ Senior · 2026", en: "Bronze Award · Python, Senior · 2026" },
    story: {
      th: "เป็นตัวแทนประเทศไทยแข่งขัน Hong Kong International Computational Olympiad (HKICO) รอบ Final 2025-2026 ได้เหรียญทองแดง และได้รับเกียรติในพิธีเชิดชูเกียรตินักเรียนผลงานดีเด่น จังหวัดพิษณุโลก",
      en: "Represented Thailand at the Hong Kong International Computational Olympiad (HKICO) Final Round 2025-2026, won a Bronze Award, and was honored at Phitsanulok's ceremony for outstanding students.",
    },
    photos: [asset("/experience/hkico.jpg")],
  },
  {
    title: { th: "นำเสนอโครงงานที่ KOSEN Nagano College", en: "Project presentation at KOSEN Nagano College" },
    place: { th: "ประเทศญี่ปุ่น · 2026", en: "Japan · 2026" },
    story: {
      th: "ไปนำเสนอโครงงาน Brain Tumor Segmentation และได้แลกเปลี่ยนความรู้ทางวิทยาศาสตร์กับอาจารย์และเพื่อนชาวญี่ปุ่น",
      en: "Presented the Brain Tumor Segmentation project and exchanged scientific ideas with Japanese teachers and students.",
    },
    photos: [asset("/kosen/team.jpg"), asset("/kosen/visit.jpg")],
  },
  {
    title: { th: "ค่าย 1 สอวน. วิชาคอมพิวเตอร์", en: "POSN Camp 1 – Computer" },
    place: { th: "โรงเรียนกำแพงเพชรพิทยาคม · 2568 และ 2569", en: "Kamphaeng Phet Pittayakom School · 2025 and 2026" },
    story: {
      th: "ผ่านการคัดเลือกเข้าค่าย 1 โอลิมปิกวิชาการ สอวน. วิชาคอมพิวเตอร์ 2 ปีติดต่อกัน (ศูนย์คณะวิทยาศาสตร์ มหาวิทยาลัยนเรศวร) ได้ฝึกอัลกอริทึมและการเขียนโปรแกรมแข่งขันกับเพื่อนจากหลายโรงเรียน",
      en: "Selected for POSN Olympiad Camp 1 in Computer two years in a row (Naresuan University center), training in algorithms and competitive programming with students from many schools.",
    },
    photos: [asset("/experience/posn-ceremony.jpg"), asset("/experience/posn-group.jpg"), asset("/experience/posn2-ceremony.jpg"), asset("/experience/posn2-portrait.jpg")],
  },
  ],
  activities: [
    { th: "สภานักเรียน ตำแหน่งโสตทัศนูปกรณ์", en: "Student council, audio-visual officer" },
    { th: "สตาฟงาน Thailand-Japan Game Programming Hackathon 2026", en: "Staff, Thailand-Japan Game Programming Hackathon 2026" },
  ],
};

// icon: slug from https://devicon.dev, or src: full image URL (omit both to show initials)
// Brand icons devicon lacks, from https://icon-sets.iconify.design
const iconify = (name: string) => `https://api.iconify.design/${name}.svg`;
const lobe = (slug: string) => `https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/${slug}.svg`;

export const skills = {
  programming: [
    { name: "Python", icon: "python" },
    { name: "C++", icon: "cplusplus" },
    { name: "C", icon: "c" },
    { name: "C#", icon: "csharp" },
    { name: "Lua", icon: "lua" },
    { name: "Rust", icon: "rust" },
    { name: "TypeScript", icon: "typescript" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "HTML", icon: "html5" },
    { name: "CSS", icon: "css3" },
  ],
  software: [
    { name: "VS Code", icon: "vscode" },
    { name: "Git", icon: "git" },
    { name: "Docker", icon: "docker" },
    { name: "Figma", icon: "figma" },
    { name: "Canva", icon: "canva" },
    { name: "CapCut", src: iconify("selfhst/capcut") },
    { name: "Microsoft 365", src: iconify("selfhst/microsoft-365") },
  ],
  // AI brand icons from https://lobehub.com/icons (devicon has none)
  ai: [
    { name: "ChatGPT", src: lobe("openai") },
    { name: "Claude", src: lobe("claude-color") },
    { name: "Gemini", src: lobe("gemini-color") },
    { name: "Cursor", src: lobe("cursor") },
    { name: "Grok", src: lobe("grok") },
    { name: "Muse", src: lobe("muse") },
    { name: "Z.ai", src: lobe("zai") },
  ],
};

export type Certificate = { title: string; issuer: string; category: string; image?: string };

// Images live in /public/cer
const cer = (file: string) => asset(`/cer/${file}.jpg`);

export const certificates: Certificate[] = [
  { title: "Bronze Award – HKICO Final Round 2025-2026 (Python, Senior) · Thailand representative", issuer: "Hong Kong International Computational Olympiad", category: "Competitions", image: cer("hkico-final-bronze-2026") },
  { title: "Bronze Award – HKICO Heat Round 2025-2026 (Python, Senior)", issuer: "Hong Kong International Computational Olympiad", category: "Competitions", image: cer("hkico-heat-bronze-2025") },
  { title: "Top 36 Finalist – Thailand Robot & Coding Challenge 2026 (Python)", issuer: "Kasetsart University", category: "Competitions", image: cer("robot-coding-challenge-2026") },
  { title: "KMUTNB Innovation Award 2026 – MRI Brain Tumor Localization (Attention U-Net)", issuer: "KMUTNB", category: "Competitions", image: cer("kmutnb-innovation-award-2026") },
  { title: "Coding Box High-School Edition 2026", issuer: "CPE Chiang Mai University × IEEE Thailand", category: "Competitions", image: cer("coding-box-2569") },
  { title: "Coding Box High-School Edition 2025", issuer: "CPE Chiang Mai University × IEEE Thailand", category: "Competitions", image: cer("coding-box-2568") },
  { title: "Mahout Game 2026 – Robotics Competition", issuer: "Faculty of Engineering, Chiang Mai University", category: "Robotics", image: cer("mahout-game-2026") },
  { title: "Young Innovators 2025 – Engineering Education Robot Contest", issuer: "KMITL", category: "Robotics", image: cer("young-innovators-2025") },
  { title: "Bebras Computational Thinking Challenge 2026", issuer: "Bebras Thailand / KMITL", category: "Competitions", image: cer("bebras-2026") },
  { title: "The Next Decade: Elemental Hackathon 2026 (Water element, team ไม่ซ้อมพร้อมแข่ง)", issuer: "PassionSeed × The Next Decade", category: "Competitions", image: cer("elemental-hackathon-2026") },
  { title: "HCCDA-AI – Huawei Cloud Developer Certification", issuer: "Huawei Cloud", category: "AI", image: cer("huawei-hccda-ai") },
  { title: "Artificial Intelligence Ethics", issuer: "NSTDA × NRCT", category: "AI", image: cer("nstda-ai-ethics") },
  { title: "Certificate of Competency – AI Literacy for Power Users", issuer: "TPQI × Huawei Thailand", category: "AI", image: cer("tpqi-ai-literacy") },
  { title: "OBEC AI Spark Camp & Hackathon", issuer: "OBEC (สพฐ.)", category: "AI", image: cer("obec-ai-spark") },
  { title: "AI Camp Season 2", issuer: "Hamster Hub", category: "AI", image: cer("ai-camp-s2") },
  { title: "Introduction to AI in the Workplace", issuer: "Samsung Innovation Campus", category: "AI", image: cer("samsung-ai-workplace") },
  { title: "Introduction to Programming with Python", issuer: "Samsung Innovation Campus", category: "Programming", image: cer("samsung-python") },
  { title: "Coding for Beginners", issuer: "Chula MOOC", category: "Programming", image: cer("chula-mooc-coding") },
  { title: "Python for Mathematical Thinking Workshop", issuer: "National Science Week 2025", category: "Programming", image: cer("python-math-workshop") },
  { title: "Game Development with Python", issuer: "ECE, Naresuan University", category: "Programming", image: cer("nu-python-game") },
  { title: "Basic Human Subject Protection Course (5 Hours)", issuer: "Thai MOOC × Naresuan University", category: "Research", image: cer("thaimooc-human-subject-protection") },
  { title: "POSN Camp 1 – Computer (2026)", issuer: "POSN (สอวน.)", category: "Olympiad Camp", image: cer("posn-camp1-2569") },
  { title: "POSN Camp 1 – Computer (2025)", issuer: "POSN (สอวน.)", category: "Olympiad Camp", image: cer("posn-camp1-2568") },
  { title: "Staff – Thailand-Japan Game Programming Hackathon 2026", issuer: "PCSHS Phitsanulok", category: "Volunteer", image: cer("th-jp-game-hackathon-staff") },
  { title: "EF SET English Certificate – B1 Intermediate", issuer: "EF SET", category: "Language", image: cer("ef-set") },
];

export const contactChannels = ["Email", "Instagram", "Discord", "LINE"];
