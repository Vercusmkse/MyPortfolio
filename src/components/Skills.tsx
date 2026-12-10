import { motion } from "framer-motion";
import { Code2, Layout, Server, Blocks, Wrench, Compass } from "lucide-react";

const skills = [
  {
    category: "Programming",
    icon: Code2,
    items: ["Python", "Java", "TypeScript", "JavaScript", "Solidity", "Rust"],
  },
  {
    category: "Frontend & Product UI",
    icon: Layout,
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive UI",
      "Booking Flows",
    ],
  },
  {
    category: "Backend & APIs",
    icon: Server,
    items: ["Node.js", "Express.js", "FastAPI", "Spring Boot", "Django"],
  },
  {
    category: "Blockchain & Web3",
    icon: Blocks,
    items: ["Smart Contracts", "Chainlink", "Web3", "Tokenization", "Stablecoins", "NFTs"],
  },
  {
    category: "Business Analysis & Strategy",
    icon: Compass,
    items: [
      "Business Analysis",
      "Requirements Gathering",
      "Process Mapping",
      "Stakeholder Management",
      "Agile",
      "Technical Leadership",
      "Mentorship",
    ],
  },
  {
    category: "DevOps & Tools",
    icon: Wrench,
    items: ["Docker", "CI/CD", "Git / GitHub", "Red Hat", "SEO & Performance"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const Skills = () => {
  return (
      <section id="skills" className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
          >
            <p className="text-primary font-display text-xs tracking-[0.2em] uppercase mb-2">
              Technical Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              <span className="text-gradient">Skills</span> &amp; Technologies
            </h2>
          </motion.div>

          <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills.map((group) => (
                <motion.div
                    key={group.category}
                    variants={item}
                    className="p-6 rounded-xl bg-card border border-border hover:border-primary/35 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <group.icon className="w-4 h-4 text-primary shrink-0" />
                    <h3 className="text-primary font-display font-medium text-sm tracking-wider uppercase">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                        <span
                            key={skill}
                            className="px-3 py-1.5 text-sm rounded-md bg-secondary text-secondary-foreground font-body hover:text-primary transition-colors"
                        >
                    {skill}
                  </span>
                    ))}
                  </div>
                </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
  );
};

export default Skills;