export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  live: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const PERSONAL = {
  name: "Onifade Damilare",
  firstName: "Damilare",
  role: "Software Developer",
  tagline: "Building digital experiences that matter.",
  heroHeadline: "Software Developer\nBuilding Digital\nExperiences",
  heroSubtext:
    "I design and build modern web applications with clean code, thoughtful UX, and scalable architecture. Let's create something great together.",
  email: "hello@damilareonifade.com",
  aboutText:
    "I'm a passionate software developer with expertise in building modern web applications. I focus on creating clean, efficient, and user-friendly digital solutions that solve real problems and deliver exceptional experiences.",
  socials: {
    github: "https://github.com/damilareonifade",
    linkedin: "https://linkedin.com/in/damilareonifade",
    twitter: "https://twitter.com/damilareonifade",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: Service[] = [
  {
    icon: "globe",
    title: "Website Development",
    description:
      "Building responsive, performant websites with modern frameworks and best practices.",
  },
  {
    icon: "smartphone",
    title: "App Development",
    description:
      "Creating cross-platform mobile applications with seamless user experiences.",
  },
  {
    icon: "server",
    title: "Backend Development",
    description:
      "Designing scalable APIs and server infrastructure to power your applications.",
  },
];

export const STATS: Stat[] = [
  { value: "120+", label: "Projects Completed" },
  { value: "95%", label: "Client Satisfaction" },
  { value: "10+", label: "Years Experience" },
];

export const PROJECTS: Project[] = [
  {
    title: "Battleship",
    description:
      "A classic battleship game built with modern web technologies. Features real-time gameplay, responsive design, and intelligent AI opponent.",
    image: "/images/project-1.png",
    tags: ["React", "TypeScript", "Socket.io"],
    github: "https://github.com/damilareonifade/battleship",
    live: "https://battleship-demo.vercel.app",
  },
  {
    title: "Movie Titles API",
    description:
      "A RESTful API for movie data with comprehensive search, filtering, and pagination. Built with Node.js and MongoDB.",
    image: "/images/project-2.png",
    tags: ["Node.js", "Express", "MongoDB"],
    github: "https://github.com/damilareonifade/movie-api",
    live: "https://movie-api-demo.vercel.app",
  },
  {
    title: "JavaScript Calculator",
    description:
      "A feature-rich calculator application with history tracking, keyboard support, and a clean minimal interface.",
    image: "/images/project-3.png",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/damilareonifade/calculator",
    live: "https://calculator-demo.vercel.app",
  },
  {
    title: "SaaS Landing Page",
    description:
      "A conversion-optimized landing page for a SaaS product. Features smooth animations, testimonials, and a modern design system.",
    image: "/images/project-4.png",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/damilareonifade/saas-landing",
    live: "https://saas-landing-demo.vercel.app",
  },
];

export const TECH_LOGOS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
];
