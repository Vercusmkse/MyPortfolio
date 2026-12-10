import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Diploma in Software Engineering",
    institution: "WeThinkCode",
    focus: "Peer-to-peer software engineering, algorithms, and systems development",
  },
  {
    degree: "Higher Certificate in User Support",
    institution: "Nelson Mandela University",
    focus: "IT infrastructure, systems support, and technical troubleshooting",
  },
  {
    degree: "National Senior Certificate (Grade 12)",
    institution: "Mandondo Senior Secondary",
    focus: "Secondary education foundation",
  },
];

const Education = () => {
  return (
      <section id="education" className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
          >
            <p className="text-primary font-display text-xs tracking-[0.2em] uppercase mb-2">
              Academic Background
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              <span className="text-gradient">Education</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((edu, i) => (
                <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col justify-between p-6 rounded-xl bg-card border border-border hover:border-primary/35 transition-all duration-300"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                      <GraduationCap className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-foreground mb-1.5 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-primary text-sm font-display mb-3">{edu.institution}</p>
                  </div>
                  <p className="text-muted-foreground text-xs font-body leading-relaxed">
                    {edu.focus}
                  </p>
                </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
};

export default Education;