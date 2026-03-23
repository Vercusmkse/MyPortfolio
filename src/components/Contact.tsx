import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Globe } from "lucide-react";

const links = [
  { icon: Mail, label: "vercusmkase@gmail.com", href: "mailto:vercusmkase@gmail.com" },
  { icon: Phone, label: "072 680 9289", href: "tel:+27726809289" },
  { icon: Github, label: "GitHub", href: "https://github.com/Vercusmkse" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/vercus-mkasi" },
  { icon: Globe, label: "Portfolio", href: "https://www.phucukamzansifoundation.org.za" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-display font-bold mb-6"
        >
          Get in <span className="text-gradient">Touch</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground font-body mb-12 max-w-md mx-auto"
        >
          Interested in working together or just want to say hi? Feel free to reach out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:glow-sm transition-all duration-300 text-sm font-body text-muted-foreground hover:text-primary"
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="mt-24 text-center text-muted-foreground text-xs font-body">
        <p>© {new Date().getFullYear()} Vercus Mkasi. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Contact;
