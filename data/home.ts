import { Code2, MessagesSquare, ShoppingCart, type LucideIcon } from "lucide-react";

export const hero = {
  eyebrow: "Open to internships & freelance web projects",
  headline: "I build live web products that real businesses can use today.",
  subtext:
    "I'm Jisan Al Banna, a CSE undergraduate at AIUB in Dhaka. I don't stop at coursework — I design, build and deploy complete products, from a medicine e-commerce platform to an AI chatbot SaaS for small businesses.",
};

export const trustStrip = {
  label: "Products and brands I have built and shipped",
  names: ["RQ Pharma", "The Sun Way Ltd.", "Dawatnama", "Kavish Motors", "QALB", "Zikir Run"],
};

export type Stat = { value: number; suffix: string; label: string; note: string };
export const stats: Stat[] = [
  { value: 6, suffix: "+", label: "Live products shipped", note: "Public, working websites — not demos" },
  { value: 1188, suffix: "", label: "Verified medicines catalogued", note: "Across 61 generics on RQ Pharma" },
  { value: 18, suffix: "", label: "Invitation templates live", note: "Original designs on Dawatnama" },
];

export type Service = { icon: LucideIcon; title: string; description: string; href: string; linkLabel: string };
export const services: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Fast, production-grade websites built end-to-end — design, code and deployment handled by one person.",
    href: "#case-studies",
    linkLabel: "See websites I've shipped",
  },
  {
    icon: MessagesSquare,
    title: "AI Chatbots for Business",
    description: "Messenger chatbots that answer customers with your own business and price data — built as The Sunway Limited Chatbot SaaS.",
    href: "#case-studies",
    linkLabel: "See the chatbot case study",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Stores",
    description: "Online stores with real catalogues, cart and delivery pricing — like RQ Pharma, serving both customers and shop owners.",
    href: "#case-studies",
    linkLabel: "See the store case study",
  },
];

export type CaseStudy = {
  name: string; result: string; resultLabel: string; description: string; href: string;
};
export const caseStudies: CaseStudy[] = [
  {
    name: "RQ Pharma",
    result: "1,188",
    resultLabel: "verified medicine listings live",
    description:
      "A medicine e-commerce platform for Bangladesh serving retail customers and pharmacy shop owners, with bulk ordering and zone-based courier charges.",
    href: "https://rq-pharma.vercel.app/",
  },
  {
    name: "The Sunway Limited Chatbot",
    result: "15/15",
    resultLabel: "isolation tests passed, live Messenger reply",
    description:
      "A SaaS chatbot platform where each business gets a bot trained only on its own data. Phase 1 and the live Messenger webhook are deployed and working.",
    href: "https://sunway-limited-chatbot.vercel.app/",
  },
  {
    name: "Dawatnama",
    result: "18",
    resultLabel: "original invitation templates live",
    description:
      "A digital invitation service with original wedding and event templates, live client customisation and clear pricing from ৳500 — no copied designs.",
    href: "https://dawatnama-jisan-ab.vercel.app/",
  },
];

export const finalCta = {
  headline: "Have a project in mind? Let's talk it through first.",
  subtext:
    "Tell me what you're building. I'll reply with an honest plan — what it needs, what it doesn't, and what it would take to ship it live.",
};
