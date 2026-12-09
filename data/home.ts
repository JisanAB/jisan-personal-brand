import { Brain, CalendarCheck, Compass, Code2, MessagesSquare, Puzzle, Search, ShoppingCart, type LucideIcon } from "lucide-react";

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
    href: "https://rqpharma.jisanalbanna.me/",
  },
  {
    name: "The Sunway Limited Chatbot",
    result: "15/15",
    resultLabel: "isolation tests passed, live Messenger reply",
    description:
      "A SaaS chatbot platform where each business gets a bot trained only on its own data. Phase 1 and the live Messenger webhook are deployed and working.",
    href: "https://chatbot.jisanalbanna.me/",
  },
  {
    name: "Dawatnama",
    result: "18",
    resultLabel: "original invitation templates live",
    description:
      "A digital invitation service with original wedding and event templates, live client customisation and clear pricing from ৳500 — no copied designs.",
    href: "https://dawatnama.jisanalbanna.me/",
  },
];

export type WorkingStyle = { icon: LucideIcon; title: string; description: string };
export const howIWork: WorkingStyle[] = [
  {
    icon: Puzzle,
    title: "Problem solving first",
    description:
      "I break a problem down to its root cause before writing a single line — reproduce it, isolate it, then fix the cause, not the symptom. That is how The Sunway Limited Chatbot's per-client data isolation passed 15 out of 15 tests before it ever went live.",
  },
  {
    icon: Brain,
    title: "Deep thinking, my own ideas",
    description:
      "I plan before I build: goals, flow, data and risks are thought through first, and the solutions are my own — Dawatnama's 18 invitation templates are original designs, not copies of anyone else's work.",
  },
  {
    icon: Search,
    title: "Deep research before claims",
    description:
      "I check sources instead of guessing. RQ Pharma's catalogue is 1,188 medicines verified one by one, and every delivery charge on it comes from the couriers' real published rates — if I state a number, I have checked it.",
  },
  {
    icon: CalendarCheck,
    title: "Deadlines are commitments",
    description:
      "I plan backwards from the deadline and ship in verifiable stages, so progress is visible long before the final day. Every product on this page was finished and deployed live — none of them is a half-done demo.",
  },
  {
    icon: Compass,
    title: "Proactive, not reactive",
    description:
      "I flag risks and suggest the next step before you have to ask — a missing domain, a verification blocker, a better route. When you give me a task, you get it carried through to done, not handed back half-finished.",
  },
];

export const finalCta = {
  headline: "Have a project in mind? Let's talk it through first.",
  subtext:
    "Tell me what you're building. I'll reply with an honest plan — what it needs, what it doesn't, and what it would take to ship it live.",
};
