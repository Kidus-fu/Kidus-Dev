import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Brain,
  BarChart3,
  Braces,
  Server,
  FileCode,
  Palette,
  GitBranch,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { personalInfo } from "@/data/personal";
import { Card } from "@/components/ui/card";

const skillIcons: Record<string, any> = {
  react: Code2,
  typescript: Braces,
  javascript: FileCode,
  django: Server,
  python: Code2,
  database: Database,
  html: Globe,
  css: Palette,
  nodejs: Server,
  git: GitBranch,
  brain: Brain,
  chart: BarChart3,
};

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="About Me"
          subtitle={`${personalInfo.age} years old | ${personalInfo.country}`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base md:text-lg leading-relaxed mb-6" data-testid="text-about-bio">
              {personalInfo.bio}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground" data-testid="text-about-description">
              I love creating web applications that solve real-world problems
              and provide exceptional user experiences. When I'm not coding,
              I'm exploring new technologies and contributing to open-source
              projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="grid grid-cols-2 gap-4 w-full">
              <Card className="p-6 hover-elevate" data-testid="card-stat-technologies">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-technologies">
                  {personalInfo.skills.length}+
                </div>
                <div className="text-sm text-muted-foreground">
                  Technologies
                </div>
              </Card>
              <Card className="p-6 hover-elevate" data-testid="card-stat-experience">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-experience">3+</div>
                <div className="text-sm text-muted-foreground">
                  Years Experience
                </div>
              </Card>
              <Card className="p-6 hover-elevate" data-testid="card-stat-projects">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-projects">10+</div>
                <div className="text-sm text-muted-foreground">
                  Projects Built
                </div>
              </Card>
              <Card className="p-6 hover-elevate" data-testid="card-stat-clients">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-clients">5+</div>
                <div className="text-sm text-muted-foreground">
                  Happy Clients
                </div>
              </Card>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-semibold mb-8" data-testid="heading-technical-skills">
            Technical Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {personalInfo.skills.map((skill, index) => {
              const Icon = skillIcons[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Card className="p-6 hover-elevate active-elevate-2 transition-all flex flex-col items-center gap-3 text-center" data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Icon className="h-8 w-8 text-primary" />
                    <span className="text-sm font-medium" data-testid={`text-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}>{skill.name}</span>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
