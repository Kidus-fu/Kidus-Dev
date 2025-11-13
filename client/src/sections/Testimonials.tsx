import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { testimonials } from "@/data/testimonials";
import { Card } from "@/components/ui/card";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Client Testimonials"
          subtitle="What clients and collaborators say about working with me"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-8 h-full flex flex-col hover-elevate" data-testid={`card-testimonial-${testimonial.id}`}>
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-base leading-relaxed mb-6 flex-1" data-testid={`text-testimonial-content-${testimonial.id}`}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-1 mb-4" data-testid={`rating-testimonial-${testimonial.id}`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <div>
                  <div className="font-semibold" data-testid={`text-testimonial-name-${testimonial.id}`}>{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${testimonial.id}`}>
                    {testimonial.role}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-company-${testimonial.id}`}>
                    {testimonial.company}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
