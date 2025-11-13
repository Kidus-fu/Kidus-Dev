export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: "1",
    title: "React Developer Certification",
    issuer: "Meta",
    date: "2024",
    description: "Advanced React patterns, hooks, performance optimization, and state management.",
    icon: "award",
  },
  {
    id: "2",
    title: "Python Django Framework",
    issuer: "Coursera",
    date: "2023",
    description: "Full-stack web development with Django, RESTful APIs, and database management.",
    icon: "code",
  },
  {
    id: "3",
    title: "TypeScript Fundamentals",
    issuer: "FreeCodeCamp",
    date: "2023",
    description: "Type-safe JavaScript development, advanced types, and best practices.",
    icon: "file-code",
  },
  {
    id: "4",
    title: "AI & Machine Learning Basics",
    issuer: "Google",
    date: "2024",
    description: "Introduction to AI, neural networks, and practical machine learning applications.",
    icon: "brain",
  },
];
