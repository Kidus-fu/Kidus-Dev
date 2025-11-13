export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Project Manager",
    company: "TechStart Inc.",
    content: "Kidus delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise exceeded our expectations. The project was completed ahead of schedule!",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "CTO",
    company: "InnovateHub",
    content: "Working with Kidus was a pleasure. He quickly understood our requirements and built a robust, scalable solution. His React and Django skills are impressive for someone so young.",
    rating: 5,
  },
  {
    id: "3",
    name: "Amara Okafor",
    role: "Lead Developer",
    company: "CodeCraft Studios",
    content: "Kidus is a talented developer with a bright future. His code is clean, well-documented, and follows best practices. I'd highly recommend him for any web development project.",
    rating: 5,
  },
];
