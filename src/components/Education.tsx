import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Diploma in Software Engineering",
    institution: "WeThinkCode",
    year: "2023 – 2025",
  },
  {
    degree: "Higher Certificate in User Support",
    institution: "Nelson Mandela University",
    year: "",
  },
  {
    degree: "Grade 12",
    institution: "Mandondo Senior Secondary",
    year: "",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-display font-bold mb-16"
        >
          <span className="text-gradient">Education</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <GraduationCap className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-display font-bold text-foreground mb-1">{edu.degree}</h3>
              <p className="text-muted-foreground text-sm font-body">{edu.institution}</p>
              {edu.year && <p className="text-primary text-xs font-display mt-2">{edu.year}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
