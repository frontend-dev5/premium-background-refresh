import { Bot, Palette, Code2, Megaphone, type LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  num: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  tech: string[];
  icon: LucideIcon;
  tone: "blue" | "orange" | "cyan" | "mix";
};

export const services: Service[] = [
  {
    id: "ai-integration",
    num: "01",
    title: "AI Integration & Automation",
    short: "Put intelligent workflows to work inside your business.",
    description:
      "We connect modern AI models to your products and operations — chat assistants, document processing, smart search and automated workflows that remove repetitive work and help teams decide faster.",
    features: ["AI chatbots & assistants", "Workflow automation", "Document & data extraction", "Recommendation engines"],
    tech: ["Python", "OpenAI", "LangChain", "Node.js"],
    icon: Bot,
    tone: "cyan",
  },
  {
    id: "web-designing",
    num: "02",
    title: "Web Designing",
    short: "Interfaces that look sharp and feel effortless.",
    description:
      "From brand-led landing pages to complex dashboards, we design clear, conversion-focused interfaces with strong typography, thoughtful motion and design systems your team can grow with.",
    features: ["UI/UX design", "Wireframes & prototypes", "Design systems", "Responsive layouts"],
    tech: ["Figma", "Framer", "Illustrator", "Webflow"],
    icon: Palette,
    tone: "orange",
  },
  {
    id: "web-development",
    num: "03",
    title: "Web Development",
    short: "Fast, secure and scalable websites and web apps.",
    description:
      "We engineer modern websites, e-commerce stores and custom web applications with clean code, solid performance and integrations that fit the way your business already works.",
    features: ["Custom web applications", "E-commerce stores", "CMS & WordPress", "API integrations"],
    tech: ["React", "Node.js", "PHP", "Shopify"],
    icon: Code2,
    tone: "blue",
  },
  {
    id: "digital-marketing",
    num: "04",
    title: "Digital Marketing",
    short: "Get found, get chosen, keep growing.",
    description:
      "Search, social and performance campaigns planned around measurable goals. We combine SEO, content and paid media with honest reporting so you always know what is working.",
    features: ["SEO & content", "Social media marketing", "Paid ad campaigns", "Analytics & reporting"],
    tech: ["SEO", "Google Analytics", "Meta Ads", "Google Ads"],
    icon: Megaphone,
    tone: "mix",
  },
];
