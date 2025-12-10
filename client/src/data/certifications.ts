export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  link:string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    "id": "1",
    "title": "Become a Data Science Expert with Python Django Tutorial",
    "issuer": "simplelearn",
    "link": "https://drive.google.com/file/d/1JQ6a11XLzOZ0ugCMpO3qGOp3npSP5mJG/view",
    "date": "10th Jun 2024",
    "description": "Comprehensive training in building data-driven web applications using Python and Django, covering advanced backend patterns and performance optimization.",
    "icon": "award"
  },
  {
    "id": "2",
    "title": "Master Django REST Framework Bootcamp",
    "issuer": "Udemy",
    "link": "https://www.udemy.com/certificate/UC-08e977b1-d24f-4775-80da-e7766cbe58b0/",
    "date": "June 17, 2025",
    "description": "Hands-on course on designing and developing scalable RESTful APIs with Django REST Framework, including authentication, serialization, and deployment best practices.",
    "icon": "code"
  },
  {
    "id": "3",
    "title": "TypeScript Fundamentals",
    "issuer": "Udemy",
    "link": "",
    "date": "2025",
    "description": "Foundational guide to building type-safe JavaScript applications using TypeScript, covering advanced types, interfaces, and real-world development workflows.",
    "icon": "file-code"
  },
  {
    "id": "4",
    "title": "Next.js",
    "issuer": "Udemy",
    "link": "https://www.udemy.com/certificate/UC-438b40cb-f5da-4da5-93a5-fa06b436e7c5/",
    "date": "2024",
    "description": "Practical training on Next.js focusing on SSR, SSG, routing, API routes, performance optimization, and building full-stack React applications.",
    "icon": "file-code"
  },
  {
    "id": "5",
    "title": "Data Analysis with Python",
    "issuer": "freeCodeCamp",
    "link": "https://freecodecamp.org/certification/fcca12d95f0-9a08-43c0-8b16-051221fc0d52/data-analysis-with-python-v7",
    "date": "2025",
    "description": "In-depth program covering data cleaning, processing, and visualization using Python, with hands-on experience using NumPy, Pandas, and real-world datasets.",
    "icon": "award"
  }
]
