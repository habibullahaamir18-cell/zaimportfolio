
import { Project, Experience, Skill, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: "Zaim Malik",
  title: "UX/Product Designer & BBIT Scholar",
  tagline: "Creating intuitive and user-friendly digital experiences through user-centered design and creative storytelling.",
  about: "I’m Zaim Malik, a UX/Product Designer and BBIT student with a strong passion for creating intuitive and meaningful digital experiences. With a background in graphic design and formal training through the Google UX Design Certificate, I blend creativity with user-centered thinking to design solutions that are both functional and visually engaging. My approach focuses on understanding user needs, simplifying complex problems, and turning insights into thoughtful design decisions. Currently pursuing my Bachelor of Business & Information Technology (BBIT), I’m building a strong foundation in technology, business, and design principles—allowing me to bridge the gap between user needs, product goals, and technical feasibility. As a growing designer, I’m always exploring new ways to improve experiences and tell compelling design stories. I’m excited to collaborate, learn, and contribute to meaningful digital products that make a real impact.",
  email: "zaimmalik945@gmail.com",
  phone: "03045231107",
  // Updated placeholder image. Please replace with your actual hosted image URL.
  avatar: "/avatar.png",
  resume: "/resume.pdf"
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Freelance UX/Product Designer",
    company: "Self-Employed",
    period: "2024 - Present",
    description: "Designing web and mobile experiences for diverse clients. Recently completed 'Arcade Radar', a project for arcade game enthusiasts involving comprehensive user research, user flows, wireframing, and prototypes."
  },
  {
    id: 2,
    role: "Google UX Design Certificate",
    company: "Google (Coursera)",
    period: "Completed 2024",
    description: "Intensive professional certificate covering the foundations of UX design, including User Research, Wireframing, Lo-Fi and Hi-Fi Prototyping, and conducting Usability Studies."
  },
  {
    id: 3,
    role: "BBIT Student",
    company: "University",
    period: "Present",
    description: "Pursuing Bachelor of Business & Information Technology. Focusing on bridging the gap between business goals and technical implementation through effective information architecture and system design."
  }
];

export const SKILLS: Skill[] = [
  {
    category: "UX Research & Design",
    items: ["User Research", "Persona Building", "Usability Testing", "Wireframing", "Prototyping", "User Flows"]
  },
  {
    category: "Visual & Interface",
    items: ["Figma", "Visual Design", "Graphic Design", "Responsive Design", "Information Architecture", "Branding"]
  },
  {
    category: "Tools & Strategy",
    items: ["Google Workspace", "Business Analysis", "HTML/CSS Basics", "Design Systems", "Storytelling"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Arcade Radar",
    description: "A comprehensive UX project designed for arcade game enthusiasts. Included conducting user research, creating detailed user flows, and delivering high-fidelity prototypes for both web and mobile platforms.",
    tags: ["UX Research", "Figma", "Prototyping"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop",
    link: "#"
  },
  // Removed: Portfolio Website and Graphic Design Suite per request
];

export const SOCIALS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/zaim-malik-095916243/", icon: "linkedin" },
  { platform: "Email", url: "mailto:zaimmalik945@gmail.com", icon: "mail" },
];
