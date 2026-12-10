import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Business Analyst",
    company: "Forge Academy & Labs",
    description: [
      "Translating business and stakeholder requirements into clear technical specifications",
      "Bridging product strategy, process analysis, and software delivery teams",
    ],
    tech: ["Business Analysis", "Requirements Gathering", "Process Mapping", "Agile"],
  },
  {
    role: "Co-Founder & CTO",
    company: "Phucuka Mzansi Foundation",
    description: [
      "Architected and launched the official foundation platform",
      "Led Web3 integration roadmap and organizational technology strategy",
      "Mentored students in software engineering and practical problem-solving",
    ],
    tech: ["React.js", "TypeScript", "Web3", "Technical Leadership"],
  },
  {
    role: "Blockchain Developer",
    company: "ChainConfirm",
    description: [
      "Built a Decentralized Escrow & Proof-of-Delivery system",
      "Designed Dual-Code Verification (DCC/BRC) for secure confirmation",
      "Integrated Chainlink oracles with a Rust and Node.js backend",
    ],
    tech: ["Solidity", "Rust", "Chainlink", "Node.js", "React Native"],
  },
];

const Experience = () => {
  return (
      <section id="experience" className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
          >
            <p className="text-primary font-display text-xs tracking-[0.2em] uppercase mb-2">
              Career
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              Work <span className="text-gradient">Experience</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {experiences.map((exp, i) => (
                <motion.div
                    key={exp.company}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="relative pl-8 border-l-2 border-border hover:border-primary/50 transition-colors duration-300"
                >
                  <div className="absolute left-[-7px] top-6 w-3 h-3 rounded-full bg-primary glow-sm" />
                  <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
                    <div className="flex items-center gap-2 text-primary font-display text-xs uppercase tracking-wider mb-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-4">
                      {exp.role}
                    </h3>
                    <ul className="space-y-2 mb-5">
                      {exp.description.map((line) => (
                          <li
                              key={line}
                              className="text-muted-foreground text-sm font-body leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-primary mt-0.5">→</span>
                            <span>{line}</span>
                          </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                          <span
                              key={t}
                              className="px-2.5 py-1 text-xs rounded-md bg-secondary text-primary font-body"
                          >
                      {t}
                    </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
};

export default Experience;