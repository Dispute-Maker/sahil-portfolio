import type { ComponentType } from "react";
import {
  FigmaIcon,
  GitHubIcon,
  GitIcon,
  LovableIcon,
  N8nIcon,
  NpmIcon,
  PostmanIcon,
  ViteIcon,
  VsCodeIcon,
  type ToolIconProps,
} from "@/components/site/tool-icons";

export const journey = [
  {
    step: "Building",
    note: "Turning ideas into practical applications through hands-on projects.",
  },
  {
    step: "Exploring",
    note: "Discovering new possibilities in technology, AI, and automation.",
  },
  {
    step: "Problem Solving",
    note: "Breaking down complex problems into practical solutions.",
  },
] as const;

export const focusAreas = [
  {
    index: "01",
    title: "Frontend",
    description: "Creating intuitive, responsive, and user-friendly digital experiences.",
  },
  {
    index: "02",
    title: "Backend",
    description:
      "Understanding application logic, server-side architecture, and how systems work behind the interface.",
  },
  {
    index: "03",
    title: "Full-Stack",
    description: "Connecting frontend, backend, and databases to build complete applications.",
  },
  {
    index: "04",
    title: "Automation & AI",
    description:
      "Exploring intelligent workflows, AI integrations, and ways to automate practical tasks.",
  },
] as const;

export const skillGroups = [
  {
    index: "01",
    group: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "EJS"],
  },
  {
    index: "03",
    group: "Databases & Cloud Services",
    items: ["MongoDB", "MySQL", "Mongoose", "MongoDB Atlas", "Cloudinary", "Backblaze B2"],
  },
  {
    index: "04",
    group: "Automation & AI",
    items: [
      "n8n",
      "Webhooks",
      "Google Apps Script",
      "AI Integrations",
      "AI-Assisted Coding",
      "Prompt Engineering",
    ],
  },
  {
    index: "05",
    group: "Deployment & Hosting",
    items: ["Vercel", "Render", "AWS"],
  },
] as const;

export const tools: { name: string; icon: ComponentType<ToolIconProps> }[] = [
  { name: "VS Code", icon: VsCodeIcon },
  { name: "Git", icon: GitIcon },
  { name: "GitHub", icon: GitHubIcon },
  { name: "Vite", icon: ViteIcon },
  { name: "npm", icon: NpmIcon },
  { name: "Postman", icon: PostmanIcon },
  { name: "Figma", icon: FigmaIcon },
  { name: "Lovable", icon: LovableIcon },
  { name: "n8n", icon: N8nIcon },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Dispute-Maker", handle: "@Dispute-Maker" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sahilbarve/", handle: "/in/sahilbarve" },
  { label: "Email", href: "mailto:officialdispute@gmail.com", handle: "officialdispute@gmail.com" },
] as const;
