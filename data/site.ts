export const site = {
  name: "Jisan Al Banna",
  shortName: "Jisan",
  role: "CSE Undergraduate & Aspiring Software Engineer",
  brand: "The Sun Way Ltd.",
  location: "Dhaka, Bangladesh",
  university: "American International University-Bangladesh (AIUB)",
  graduation: "Expected graduation: Q1 2028",
  email: "jisanbanna@gmail.com",
  // Supplied by Jisan to publish for client contact (2026-12-12).
  whatsapp: "https://wa.me/8801714233535",
  audience: "Startup founders, local businesses and internship recruiters",
  tone: "Confident, friendly, no jargon",
  // No booking system exists yet, so the primary CTA opens a pre-filled email.
  // [PLACEHOLDER: replace with a Cal.com / Calendly link when available]
  cta: {
    label: "Book a Free Call",
    href: "mailto:jisanbanna@gmail.com?subject=Free%20call%20%E2%80%94%20website%20project&body=Hi%20Jisan%2C%20I%27d%20like%20to%20talk%20about%3A%20",
  },
  secondaryCta: { label: "See My Work", href: "#case-studies" },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#case-studies" },
    { label: "How I Work", href: "#how-i-work" },
    { label: "Results", href: "#stats" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/jisanalbanna" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jisan-al-banna-167b04247/" },
    { label: "Email", href: "mailto:jisanbanna@gmail.com" },
    { label: "WhatsApp", href: "https://wa.me/8801714233535" },
  ],
  footerGroups: [
    {
      title: "Explore",
      links: [
        { label: "Services", href: "#services" },
        { label: "Case Studies", href: "#case-studies" },
        { label: "Results", href: "#stats" },
        { label: "Book a Free Call", href: "#contact" },
      ],
    },
    {
      title: "Live Products",
      links: [
        { label: "RQ Pharma", href: "https://rqpharma.jisanalbanna.me/" },
        { label: "Dawatnama", href: "https://dawatnama.jisanalbanna.me/" },
        { label: "The Sunway Limited Chatbot", href: "https://chatbot.jisanalbanna.me/" },
      ],
    },
  ],
} as const;

export const metadata_ = {
  title: "Jisan Al Banna — CSE Student & Web Product Builder | Dhaka",
  description:
    "Jisan Al Banna is a CSE undergraduate at AIUB in Dhaka, Bangladesh, building live web products — medicine e-commerce, an AI chatbot SaaS and a digital invitation service. Open to internships and freelance projects.",
};
