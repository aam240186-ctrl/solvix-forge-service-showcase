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
  email: "your-email@yourcompany.com",
  phone: "+00 000 000 0000",
  address: "Your office address, City, Country",
  isPlaceholder: true,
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
    "SOLVIX FORGE SOLUTIONS is a forward-thinking company focused on delivering innovative, reliable, and professional solutions.",
    "We combine modern technology with a disciplined, engineering-minded approach to help businesses solve technical challenges and move forward with confidence.",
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

/** Example service categories: replace with the company's actual services. */
export const services: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Compass,
    title: "Technical Consulting",
    description:
      "Clear guidance to assess your needs and define the right technical direction.",
  },
  {
    icon: Cog,
    title: "Technical Solutions",
    description:
      "Solutions designed and delivered around your requirements and operating environment.",
  },
  {
    icon: Wrench,
    title: "Implementation & Setup",
    description:
      "Careful, professional execution from planning through to hand-over.",
  },
  {
    icon: LifeBuoy,
    title: "Technical Support",
    description:
      "Responsive assistance to keep your systems and operations running smoothly.",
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

/** Sample projects: replace with real projects, images and case studies. */
export const projects: {
  title: string;
  category: string;
  description: string;
  image: string;
}[] = [
  {
    title: "Sample Project One",
    category: "Category",
    description: "Replace with a short description of a real project and its outcome.",
    image: projectForge.url,
  },
  {
    title: "Sample Project Two",
    category: "Category",
    description: "Replace with a short description of a real project and its outcome.",
    image: projectGrid.url,
  },
  {
    title: "Sample Project Three",
    category: "Category",
    description: "Replace with a short description of a real project and its outcome.",
    image: projectStructure.url,
  },
];

export const sparkIcon = Sparkles;
