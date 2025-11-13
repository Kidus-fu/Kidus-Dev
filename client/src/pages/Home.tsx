import { Navigation } from "@/components/Navigation";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Certifications } from "@/sections/Certifications";
import { Testimonials } from "@/sections/Testimonials";
import { LearningTimeline } from "@/sections/LearningTimeline";
import { AIAssistant } from "@/sections/AIAssistant";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Certifications />
        <Testimonials />
        <LearningTimeline />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}
