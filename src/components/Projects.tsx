import { motion } from "framer-motion";
import { ExternalLink, Github, ShieldCheck, Globe, Compass } from "lucide-react";

const projects = [
    {
        title: "Safaric Tours",
        subtitle: "Kruger Safaris & Booking Platform",
        icon: Compass,
        description:
            "Full-featured tourism and safari booking platform for Kruger National Park, Panorama Route, and Mozambique experiences with multi-currency support and direct WhatsApp booking.",
        highlights: [
            "Filterable shared, private 4x4, and custom request safari packages",
            "Multi-currency switcher (ZAR) and streamlined booking flow",
            "Dedicated sections for The Big Five, Conservation, and Gallery",
        ],
        tech: ["React.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
        github: "",
        live: "https://safarictours.com",
    },
    {
        title: "ChainConfirm",
        subtitle: "Decentralized Escrow & Proof-of-Delivery",
        icon: ShieldCheck,
        description:
            "Trustless escrow and delivery verification protocol using Dual-Code Verification (DCC/BRC), Chainlink oracles, and a high-performance Rust backend.",
        highlights: [
            "Dual-Code Verification (DCC/BRC) for tamper-resistant delivery confirmation",
            "Automated smart-contract escrow release via Chainlink integration",
            "Cross-platform mobile client paired with Rust & Node.js services",
        ],
        tech: ["Solidity", "Rust", "Chainlink", "Node.js", "React Native"],
        github: "https://github.com/Vercusmkse",
        live: "",
    },
    {
        title: "Phucuka Mzansi Foundation",
        subtitle: "Official Platform & Web3 Tech Strategy",
        icon: Globe,
        description:
            "Designed and engineered the official digital platform for Phucuka Mzansi Foundation, supporting student mentorship and Web3 community initiatives.",
        highlights: [
            "End-to-end architecture and responsive web platform deployment",
            "Technical mentorship for emerging student developers",
            "Web3 integration roadmap and organizational tech leadership",
        ],
        tech: ["React.js", "TypeScript", "Tailwind CSS", "Web3"],
        github: "",
        live: "https://www.phucukamzansifoundation.org.za",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-4">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
                >
                    <div>
                        <p className="text-primary font-display text-xs tracking-[0.2em] uppercase mb-2">
                            Selected Work
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-display font-bold">
                            Featured <span className="text-gradient">Projects</span>
                        </h2>
                    </div>
                    <a
                        href="https://github.com/Vercusmkse"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-display text-muted-foreground hover:text-primary transition-colors"
                    >
                        <Github className="w-4 h-4" />
                        More on GitHub
                        <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, i) => (
                        <motion.article
                            key={project.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="flex flex-col justify-between p-6 rounded-xl bg-card border border-border hover:border-primary/40 transition-all duration-300 group"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-4 mb-5">
                                    <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                                        <project.icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border text-xs font-display text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                                            >
                                                <Github className="w-3.5 h-3.5" />
                                                Code
                                            </a>
                                        )}
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary/40 bg-primary/10 text-xs font-display text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                                            >
                                                Live Site
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-primary/90 font-display text-xs tracking-wide uppercase mt-1 mb-3">
                                    {project.subtitle}
                                </p>
                                <p className="text-muted-foreground text-sm font-body leading-relaxed mb-5">
                                    {project.description}
                                </p>

                                <ul className="space-y-2 mb-6">
                                    {project.highlights.map((point) => (
                                        <li
                                            key={point}
                                            className="text-muted-foreground text-xs font-body flex items-start gap-2 leading-relaxed"
                                        >
                                            <span className="text-primary mt-0.5">›</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/70">
                                {project.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="px-2.5 py-1 text-xs rounded-md bg-secondary text-primary font-body"
                                    >
                    {t}
                  </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;