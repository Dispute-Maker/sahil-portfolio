import mindscope from "@/assets/images/mindscope_tablet_showcase_1797267417258.jpg";
import dentalCare from "@/assets/projects/dental-care.png";
import everydayPhilosophy from "@/assets/projects/everyday-philosophy.png";
import pulsechat from "@/assets/projects/pulsechat.jpg";

// MindScope external links:
const MINDSCOPE_GITHUB_URL = "https://github.com/Dispute-Maker/MindScope";
const MINDSCOPE_LIVE_URL = "https://mindscopekhushi.netlify.app/";

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageBgClass?: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "everyday-philosophy",
    title: "Everyday Philosophy",
    category: "Full-Stack · Publishing",
    year: "2026",
    description:
      "A quiet editorial publishing platform for everyday essays and thoughtful discussion. Features Google OAuth 2.0 and email/password login, pen-name profiles, drafts, voting, bookmarks, nested comments and image uploads backed by MongoDB Atlas.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Google OAuth", "Vercel"],
    image: everydayPhilosophy,
    imageAlt:
      "Everyday Philosophy editorial publishing platform displayed on a laptop, featuring the hero banner and recent reflections feed",
    github: "https://github.com/Dispute-Maker/Everyday_Philosophy",
    live: "https://everydayphilosophy.vercel.app/",
  },
  {
    slug: "mindscope",
    title: "MindScope",
    category: "Full-Stack · AI Wellness",
    year: "2026",
    description:
      "An interactive storybook mental wellness platform featuring voice-guided slow breathing, Khushi (an AI companion chat), and personalized self-reflection assessments with automated email reports. Built with Google OAuth, MongoDB persistence, and Activepieces workflows.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Google OAuth",
      "Activepieces",
      "Gemini API",
      "Netlify",
    ],
    image: mindscope,
    imageAlt:
      "MindScope interactive storybook mental wellness homepage displayed on a tablet, featuring Khushi and her puppy Sheru in a sunlit meadow",
    github: MINDSCOPE_GITHUB_URL,
    live: MINDSCOPE_LIVE_URL,
  },
  {
    slug: "dental-care",
    title: "Dental Care",
    category: "Full-Stack · Healthcare",
    year: "2026",
    description:
      "A modern dental clinic platform with interactive treatment selection, doctor profiles, and streamlined online appointment booking. Built with a resilient backend that syncs every patient inquiry across n8n webhooks and Google Sheets in real time.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Express", "n8n", "Google Sheets"],
    image: dentalCare,
    imageAlt:
      "Dental Care clinic website for Dr. Aanya Mehta displayed on an iMac, showcasing treatment options, clinic details, and online appointment booking",
    github: "https://github.com/Dispute-Maker/Dental-Care",
    live: "https://dentalcaredraanya.vercel.app/",
  },
  {
    slug: "pulsechat",
    title: "PulseChat",
    category: "Full-Stack · Realtime",
    year: "2024",
    description:
      "A realtime messaging app with presence indicators, typing status, read receipts and media sharing, backed by socket rooms and a lightweight REST API.",
    stack: ["React", "Socket.io", "Node.js", "MongoDB", "JWT"],
    image: pulsechat,
    imageAlt: "PulseChat messaging interface on a smartphone",
    github: "https://github.com/sahilbarve",
    live: "https://github.com/sahilbarve",
  },
];
