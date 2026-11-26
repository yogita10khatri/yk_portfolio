import { BrainCircuit, Code2, Database, Layers3, type LucideIcon, Wrench } from "lucide-react";

export const navigationItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const skillGroups: {
  name: string;
  icon: LucideIcon;
  items: { name: string; learning?: boolean }[];
}[] = [
  {
    name: "Programming languages",
    icon: Code2,
    items: [
      { name: "Java" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "C" },
      { name: "C++" },
      { name: "C#" },
      { name: "Solidity", learning: true },
    ],
  },
  {
    name: "Web technologies",
    icon: Layers3,
    items: [
      { name: "Node.js" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "PHP" },
      { name: "ASP.NET" },
      { name: "RESTful APIs" },
    ],
  },
  {
    name: "Databases",
    icon: Database,
    items: [{ name: "MySQL" }, { name: "SQL" }, { name: "HeidiSQL" }, { name: "Hibernate" }],
  },
  {
    name: "Tools & frameworks",
    icon: Wrench,
    items: [
      { name: "Git" },
      { name: "VS Code" },
      { name: "NetBeans" },
      { name: ".NET Framework" },
      { name: "Microservices" },
    ],
  },
  {
    name: "Core competencies",
    icon: BrainCircuit,
    items: [
      { name: "Data structures & algorithms" },
      { name: "Problem solving" },
      { name: "Software project management" },
    ],
  },
];

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    id: "splitpay",
    number: "01",
    name: "SplitPay App",
    category: "Web application",
    description: "Expense sharing with intuitive bill splitting and balance calculations.",
    technologies: ["Expense sharing", "Bill splitting"],
    live: "https://split-pay-v1.vercel.app",
  },
  {
    id: "retail",
    number: "02",
    name: "Retail Glow Spot",
    category: "Storefront UI",
    description: "A modern storefront focused on seamless browsing and responsive shopping.",
    technologies: ["Storefront", "Responsive UI"],
    live: "https://retail-glow-spot.lovable.app",
  },
  {
    id: "medical",
    number: "03",
    name: "Medical Store Web Application",
    category: "Academic project",
    description: "A medical store with a shopping cart and dynamic item updates in the database.",
    technologies: ["HTML", "CSS", "JavaScript", "ASP.NET", "C#", "MySQL"],
    repo: "https://github.com/yogita10khatri/GLP",
  },
  {
    id: "events",
    number: "04",
    name: "YAR Events",
    category: "Desktop application",
    description: "A Java event-planning application built for cost-conscious event management.",
    technologies: ["Core Java", "Swing", "JDBC"],
    repo: "https://github.com/yogita10khatri/Event_Management",
  },
  {
    id: "social",
    number: "05",
    name: "Social Media Clones",
    category: "Self-directed project",
    description: "Instagram-, Facebook-, and Twitter-inspired apps with full CRUD functionality.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    repo: "https://github.com/yogita10khatri/social_site",
  },
];

export const experience = [
  {
    role: "Assistant Professor",
    company: "Lucky Institute of Professional Studies",
    dates: "September 2025 — Present",
    details: [
      "Teach computer science and application subjects to undergraduate students.",
      "Mentor practical laboratory sessions, software projects, and technical coursework.",
    ],
  },
  {
    role: "Java Backend Developer Intern",
    company: "Fistreet Systems Pvt. Ltd.",
    dates: "December 2024 — March 2025",
    details: [
      "Developed and maintained RESTful APIs for ERP software.",
      "Implemented microservices and optimized database queries with HeidiSQL and Hibernate.",
      "Collaborated on custom ERP modules for business requirements.",
    ],
  },
  {
    role: "Software Intern",
    company: "JIET Group of Institutions",
    dates: "December 2023 — May 2024",
    details: [
      "Developed an in-house Tutor Management System for faculty workflows.",
      "Built responsive interfaces with HTML, CSS, JavaScript, and PHP.",
    ],
  },
];

export const education = [
  {
    year: "2023 — 2025",
    degree: "Master of Computer Applications",
    school: "JIET Group of Institutions, Jodhpur",
  },
  {
    year: "2020 — 2023",
    degree: "Bachelor of Computer Applications",
    school: "Lucky Institute of Professional Studies (JNVU), Jodhpur",
  },
  {
    year: "2020",
    degree: "Senior Secondary · Class 12",
    school: "Rajasthan Board of Secondary Education",
    score: "90%",
  },
  {
    year: "2018",
    degree: "Secondary · Class 10",
    school: "Rajasthan Board of Secondary Education",
    score: "88%",
  },
];

export const credentials = [
  "Red Hat Certified System Administrator (RHCSA)",
  "SilverZone International Olympiad of English Language",
  "Conference paper: “Evaluation of ERP System” · RACMT-2025",
];
