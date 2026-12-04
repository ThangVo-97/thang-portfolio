// Facts that are the same in every language. Translated copy lives in src/content/.

export type Link = { label: string; href: string };

// Career start (Jun 2020). Years of experience are derived from this at build time.
const careerStart = new Date(2020, 5, 1);
const msPerYear = 365.25 * 24 * 60 * 60 * 1000;
export const yearsOfExperience = Math.floor((Date.now() - careerStart.getTime()) / msPerYear);

const phoneLocal = "0397284003";
const phoneIntl = "84397284003";

export const profile = {
  name: "Võ Đình Thắng",
  nameAscii: "Vo Dinh Thang",
  title: "Full-Stack Developer",
  city: "Ho Chi Minh City",
  countryCode: "VN",
  timezone: "GMT+7",
  email: "vodinhthang26@gmail.com",
  phone: `+${phoneIntl}`,
  phoneDisplay: "+84 397 284 003",
  zalo: `https://zalo.me/${phoneLocal}`,
  whatsapp: `https://wa.me/${phoneIntl}`,
  socials: [
    { label: "GitHub", href: "https://github.com/ThangVo-97" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thang-vo-dinh/" },
  ] satisfies Link[],
  stack: ["React", "Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Java · Spring Boot", "Tailwind CSS"],
};

/** Companies worked at, shown as a compact background strip. */
export const background = [
  { company: "Galaxy Finx", period: "2024 – now", domain: { en: "Banking systems", vi: "Hệ thống ngân hàng" } },
  { company: "Titan Technology", period: "2022 – 2024", domain: { en: "Audit software", vi: "Phần mềm kiểm toán" } },
  { company: "TMA Solutions", period: "2020 – 2022", domain: { en: "Call-center & mobile apps", vi: "Tổng đài & ứng dụng di động" } },
];

export const whatsappLink = (text: string) => `${profile.whatsapp}?text=${encodeURIComponent(text)}`;
export const mailtoLink = (subject: string, body: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
