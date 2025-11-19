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
    title: "MemoEthiopia",
    description: "🧠 MemoEthiopia is an AI-powered note-taking app built with Django and React. It helps users generate structured Markdown notes using LLaMA3 via Groq, with support for folders, user settings, and a clean mobile-friendly UI.",
    image: "MemoEthiopia",
    technologies: ["React", "TypeScript", "Django", "PostgreSQL", "langchain"],
    liveUrl: "https://memoethiopia.pro.et/",
    githubUrl: "https://github.com/Kidus-fu/memoEthiopia/",
  },
  {
    id: "2",
    title: "DTU-CMS",
    description: "Debre Tabor University clearance system will enable students to complete clearance digitally,reducing delays and improving accuracy.",
    image: "dtucms",
    technologies: ["React", "JavaScript", "Node.js", "MongoDB"],
    liveUrl: "https://dtu-cms.onrender.com/",
    githubUrl: "https://github.com/zemacoders/DTU-CMS",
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
