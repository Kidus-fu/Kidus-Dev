export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export const learningTimeline: TimelineEvent[] = [
  {
    id: "1",
    year: "2021",
    title: "Started Web Development",
    description: "Began learning HTML, CSS, and JavaScript. Built my first static websites and discovered a passion for creating beautiful user interfaces.",
    icon: "rocket",
  },
  {
    id: "2",
    year: "2022",
    title: "Mastered React & TypeScript",
    description: "Dove deep into React ecosystem, learned TypeScript for type-safe development, and started building complex single-page applications.",
    icon: "code",
  },
  {
    id: "3",
    year: "2023",
    title: "Backend with Django",
    description: "Expanded skills to full-stack development with Django and PostgreSQL. Built RESTful APIs and learned database design patterns.",
    icon: "server",
  },
  {
    id: "4",
    year: "2024",
    title: "AI & Data Analytics",
    description: "Currently exploring artificial intelligence, machine learning, and data analytics to build smarter, data-driven applications.",
    icon: "brain",
  },
];
