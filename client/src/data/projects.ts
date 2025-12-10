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
    title: "MOYA",
    description: "Moya is a beautifully crafted personal recipe platform designed to help people collect, organize, and cook their favorite dishes with ease and inspiration. Rooted in Ethiopian culture and named after the word “moya” (meaning essence, spirit, or inner flavor), the platform celebrates the soulful connection people have with food.",
    image: "moya",
    technologies: ["React", "Django", "WebSockets", "Redis", "AI"],
    liveUrl: "https://moyahome.mystrikingly.com/",
    githubUrl: "https://github.com/Kidus-fu/Moya",
  },
];
