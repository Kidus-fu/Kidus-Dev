import { motion } from "framer-motion";
import { Award, Code, FileCode, Brain } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { certifications } from "@/data/certifications";
import { Card } from "@/components/ui/card";

const iconMap: Record<string, any> = {
  award: Award,
  code: Code,
  "file-code": FileCode,
  brain: Brain,
};

export function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Certifications & Learning"
          subtitle="Professional certifications and continuous learning achievements"
          centered
        />

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          <div className="space-y-12">
            {certifications.map((cert, index) => {
              const Icon = iconMap[cert.icon] || Award;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col gap-8`}
                >
                  <div className="flex-1 md:text-right">
                    {isEven && (
                      <Card className="p-6 hover-elevate" data-testid={`card-certification-${cert.id}`}>
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1 text-left">
                            <h3 className="text-xl font-semibold mb-2" data-testid={`heading-cert-title-${cert.id}`}>
                              {cert.title}
                            </h3>
                            <div className="text-sm text-muted-foreground mb-3" data-testid={`text-cert-issuer-${cert.id}`}>
                              {cert.issuer} • {cert.date}
                            </div>
                            <p className="text-sm leading-relaxed" data-testid={`text-cert-description-${cert.id}`}>
                              {cert.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    )}
                  </div>

                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />

                  <div className="flex-1">
                    {!isEven && (
                      <Card className="p-6 hover-elevate" data-testid={`card-certification-${cert.id}`}>
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2" data-testid={`heading-cert-title-${cert.id}`}>
                              {cert.title}
                            </h3>
                            <div className="text-sm text-muted-foreground mb-3" data-testid={`text-cert-issuer-${cert.id}`}>
                              {cert.issuer} • {cert.date}
                            </div>
                            <p className="text-sm leading-relaxed" data-testid={`text-cert-description-${cert.id}`}>
                              {cert.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    )}
                  </div>

                  <div className="md:hidden">
                    {isEven && (
                      <Card className="p-6 hover-elevate w-full" data-testid={`card-certification-mobile-${cert.id}`}>
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2" data-testid={`heading-cert-title-mobile-${cert.id}`}>
                              {cert.title}
                            </h3>
                            <div className="text-sm text-muted-foreground mb-3" data-testid={`text-cert-issuer-mobile-${cert.id}`}>
                              {cert.issuer} • {cert.date}
                            </div>
                            <p className="text-sm leading-relaxed" data-testid={`text-cert-description-mobile-${cert.id}`}>
                              {cert.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    )}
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
