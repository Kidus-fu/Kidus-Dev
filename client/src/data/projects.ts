export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Dashboard",
    description: "A full-featured e-commerce admin dashboard built with React, TypeScript, and Django REST API. Includes real-time analytics, inventory management, and order processing.",
    image: "ecommerce",
    technologies: ["React", "TypeScript", "Django", "PostgreSQL", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "2",
    title: "Smart Task Manager",
    description: "AI-powered task management application with intelligent prioritization, drag-and-drop interface, and collaborative features for teams.",
    image: "taskmanager",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "AI"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "3",
    title: "Real-Time Chat Application",
    description: "Modern messaging platform with real-time communication, file sharing, and AI-powered chat suggestions using Django Channels and React.",
    image: "chatapp",
    technologies: ["React", "Django", "WebSockets", "Redis", "AI"],
    liveUrl: "#",
    githubUrl: "#",
  },
];
