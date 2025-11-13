import { motion } from "framer-motion";
import { Rocket, Code, Server, Brain } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { learningTimeline } from "@/data/timeline";
import { Card } from "@/components/ui/card";

const iconMap: Record<string, any> = {
  rocket: Rocket,
  code: Code,
  server: Server,
  brain: Brain,
};

export function LearningTimeline() {
  return (
    <section id="timeline" className="py-16 md:py-24 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Learning Journey"
          subtitle="My path from beginner to full-stack developer"
          centered
        />

        <div className="relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-8">
            {learningTimeline.map((event, index) => {
              const Icon = iconMap[event.icon] || Code;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="relative flex gap-8"
                >
                  <div className="hidden md:flex absolute left-8 -translate-x-1/2 w-16 h-16 rounded-full bg-primary/10 border-4 border-background items-center justify-center z-10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <div className="md:ml-24 flex-1">
                    <Card className="p-6 hover-elevate" data-testid={`card-timeline-${event.id}`}>
                      <div className="flex items-start gap-4">
                        <div className="md:hidden p-3 rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-primary mb-2" data-testid={`text-timeline-year-${event.id}`}>
                            {event.year}
                          </div>
                          <h3 className="text-xl font-semibold mb-3" data-testid={`heading-timeline-title-${event.id}`}>
                            {event.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-timeline-description-${event.id}`}>
                            {event.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
