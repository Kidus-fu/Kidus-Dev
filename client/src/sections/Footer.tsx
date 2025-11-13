import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: personalInfo.social.github, label: "GitHub" },
    { icon: Linkedin, url: personalInfo.social.linkedin, label: "LinkedIn" },
    { icon: Twitter, url: personalInfo.social.twitter, label: "Twitter" },
    { icon: Mail, url: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <footer id="footer" className="py-12 px-6 md:px-12 border-t bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4" data-testid="heading-footer-name">{personalInfo.name}</h3>
            <p className="text-sm text-muted-foreground" data-testid="text-footer-title">
              {personalInfo.title}
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-footer-country">
              {personalInfo.country}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {["About", "Projects", "Certifications", "Testimonials"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => {
                      const element = document.querySelector(
                        `#${item.toLowerCase()}`
                      );
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                    data-testid={`link-footer-${item.toLowerCase()}`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Button
                    key={link.label}
                    size="icon"
                    variant="outline"
                    asChild
                    data-testid={`button-${link.label.toLowerCase()}`}
                  >
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-8 border-t text-center"
        >
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2" data-testid="text-footer-copyright">
            Made with <Heart className="h-4 w-4 fill-red-500 text-red-500" />{" "}
            by {personalInfo.name} © {currentYear}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
