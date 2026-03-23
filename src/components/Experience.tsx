import { motion } from "framer-motion";

const experiences = [
  {
    role: "Co-Founder & CTO",
    company: "Phucuka Mzansi Foundation",
    description: [
      "Developed the official platform & mentored students",
      "Led Web3 integration & tech strategy",
    ],
    tech: [],
  },
  {
    role: "Blockchain Developer",
    company: "ChainConfirm",
    description: [
      "Built Decentralized Escrow & Proof-of-Delivery system",
      "Designed Dual-Code Verification (DCC/BRC)",
      "Integrated Chainlink & Rust backend",
    ],
    tech: ["Solidity", "Rust", "Node.js", "React Native"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-display font-bold mb-16"
        >
          <span className="text-gradient">Experience</span> & Projects
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative pl-8 border-l-2 border-border hover:border-primary/50 transition-colors duration-300"
            >
              <div className="absolute left-[-7px] top-2 w-3 h-3 rounded-full bg-primary glow-sm" />
              <h3 className="text-xl font-display font-bold text-foreground">{exp.role}</h3>
              <p className="text-primary font-display text-sm mt-1 mb-3">{exp.company}</p>
              <ul className="space-y-1.5 mb-4">
                {exp.description.map((line) => (
                  <li key={line} className="text-muted-foreground text-sm font-body leading-relaxed">
                    → {line}
                  </li>
                ))}
              </ul>
              {exp.tech.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-primary font-body">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
