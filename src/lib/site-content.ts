/**
 * All editable website content lives here: company details, services,
 * projects and contact information. Change the text below to update the site.
 */
import {
  Cog,
  Compass,
  Facebook,
  Gauge,
  Handshake,
  Instagram,
  Lightbulb,
  Linkedin,
  LifeBuoy,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Twitter,
  Wrench,
  Eye,
  Gem,
  type LucideIcon,
} from "lucide-react";
import projectForge from "@/assets/project-forge.jpg.asset.json";
import projectGrid from "@/assets/project-grid.jpg.asset.json";
import projectStructure from "@/assets/project-structure.jpg.asset.json";

export const company = {
  name: "SOLVIX",
  fullName: "SOLVIX FORGE SOLUTIONS",
  headline: "FORGING INNOVATION. BUILDING THE FUTURE.",
  subheadline:
    "Empowering businesses with innovative solutions, modern technology, and reliable expertise.",
  description:
    "A forward-thinking company focused on delivering innovative, reliable, and professional technical solutions.",
  copyright: `© ${new Date().getFullYear()} SOLVIX FORGE SOLUTIONS. All Rights Reserved.`,
};

/** Placeholders: replace with the real details, then set isPlaceholder to false to enable the form. */
export const contact = {
  email: "aam240186@gmail.com",
  phone: "+91 95671 59349",
  whatsapp: "919567159349",
  // Replace with your exact Cal.com booking link (e.g. "https://cal.com/your-username/30min")
  calUrl: "https://cal.com/appu-am-vrfhgh/30-min-discovery-cal",
  address: "Randamkutti, Kollam, Kerala, India",
  isPlaceholder: false,
};
export const socials: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "X (Twitter)", href: "#", icon: Twitter },
];

/** Only links with a real URL are shown. */
export const activeSocials = socials.filter((s) => s.href !== "#");

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Why Choose Us", to: "/why-choose-us" },
  { label: "Contact", to: "/contact" },
] as const;

export const about = {
  intro: [
        "SOLVIX FORGE SOLUTIONS provides technical solutions that help businesses grow.",
    "From creating websites to ongoing support, we work with business owners to turn their needs into practical results. Supported by Aira Group of Technology.",
  ],
  pillars: [
    {
      icon: Eye,
      title: "Our Vision",
      text: "To be a trusted name for technical solutions that help businesses build what comes next.",
    },
    {
      icon: Target,
      title: "Our Mission",
      text: "To deliver dependable, well-executed solutions with a focus on innovation, quality, and lasting value for every client.",
    },
    {
      icon: Gem,
      title: "Our Values",
      text: "Integrity, precision, accountability, and a constant drive to improve how we work and what we deliver.",
    },
  ] satisfies { icon: LucideIcon; title: string; text: string }[],
};

/** Core service categories offered by SOLVIX FORGE SOLUTIONS. */
export const services: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Compass,
    title: "Website Development",
    description:
      "Fast, mobile-first business websites, landing pages, and custom web apps engineered for conversion.",
  },
  {
    icon: Cog,
    title: "AI & Technical Solutions",
    description:
      "Custom AI assistants, workflow automation, and tailored full-stack software built around your operations.",
  },
  {
    icon: TrendingUp,
    title: "Business Growth Support",
    description:
      "SEO foundations, analytics tracking, and practical digital systems that scale customer acquisition.",
  },
  {
    icon: LifeBuoy,
    title: "Technical Support & SLA",
    description:
      "Dedicated post-launch monitoring, performance tuning, security updates, and ongoing maintenance.",
  },
];

export const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Lightbulb,
    title: "Innovation-driven approach",
    text: "We look for smarter, more effective ways to solve every challenge.",
  },
  {
    icon: ShieldCheck,
    title: "Quality and reliability",
    text: "Work you can depend on, delivered to a consistently high standard.",
  },
  {
    icon: Gauge,
    title: "Professional execution",
    text: "Structured, disciplined delivery with attention to every detail.",
  },
  {
    icon: Handshake,
    title: "Customer-focused solutions",
    text: "Your goals shape the solution, not the other way around.",
  },
  {
    icon: TrendingUp,
    title: "Continuous improvement",
    text: "We keep refining our methods, skills, and results.",
  },
  {
    icon: Rocket,
    title: "Future-ready mindset",
    text: "Solutions built with tomorrow's needs in mind.",
  },
];

/** Featured startup projects and live case studies. */
export const projects: {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
}[] = [
  {
    title: "Nexa AI — Bilingual Assistant",
    category: "AI & Machine Learning",
    description:
      "Custom fine-tuned 360M bilingual AI model fluent in Malayalam, Manglish, and English with live cloud inference.",
    image: "/project1.jpg.jpg",
    tags: ["PyTorch", "SmolLM2", "Gradio"],
    liveUrl: "https://adameehan-nexa-ai.hf.space/",
  },
  {
    title: "Solvix Commerce & Booking",
    category: "Web Platform",
    description:
      "High-converting storefront and appointment booking architecture with responsive UI and instant client inquiry flows.",
    image: "/Project 2.jpg",
    tags: ["React", "TypeScript", "Tailwind"],
  },
  {
    title: "Solvix NetPulse — Network Suite",
    category: "Networking & Security",
    description:
      "Full-stack DNS resolver, TLS/SSL inspector, HTTP security header auditor, TCP port prober, and CIDR subnet calculator.",
    image: "/project 3.jpg",
    tags: ["Next.js 15", "Node TLS/DNS", "TypeScript"],
    liveUrl: "https://github.com/aam240186-ctrl/Solvix-net-pulse-",
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "How fast can SOLVIX FORGE SOLUTIONS launch my website?",
    answer:
      "Most business showcase websites launch within 5 to 10 business days after finalizing your requirements and brand assets.",
  },
  {
    question: "Do you build custom AI chatbots and automation tools?",
    answer:
      "Yes! From bilingual customer support assistants like Nexa AI to automated WhatsApp/email inquiry workflows, we integrate practical AI tailored to your business.",
  },
  {
    question: "What ongoing support do you provide after launch?",
    answer:
      "Through SOLVIX CareForge, we handle uptime monitoring, content updates, performance optimization, and troubleshooting so your team can focus on growth.",
  },
  {
    question: "Where is SOLVIX FORGE SOLUTIONS located?",
    answer:
      "We are based in Kollam, Kerala, India, and work remotely with businesses across India and globally.",
  },
];

export const sparkIcon = Sparkles;
