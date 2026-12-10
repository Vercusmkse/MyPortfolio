import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown, ArrowRight, Download } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";

const Hero = () => {
  return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20 pb-16">
        {/* Background grid & glow */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)] pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-primary/10 blur-[130px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-display tracking-wide mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available for Software &amp; Web3 Opportunities
            </div>

            <div className="mx-auto mb-7 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-primary/50 glow-md">
              <img
                  src={profileImg}
                  alt="Vercus Mkasi"
                  className="w-full h-full object-cover object-top"
              />
            </div>

            <p className="text-primary font-display text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
              Software Engineer &amp; Blockchain Developer
            </p>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-5">
              <span className="text-foreground">Vercus </span>
              <span className="text-gradient">Mkasi</span>
            </h1>

            <p className="text-muted-foreground text-base sm:text-xl max-w-xl mx-auto mb-8 font-body leading-relaxed">
              Building decentralized solutions and AI-powered systems. Co-Founder &amp; CTO at{" "}
              <span className="text-foreground font-medium">Phucuka Mzansi Foundation</span>.
            </p>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-4 mb-9"
          >
            <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-display font-medium text-sm hover:opacity-90 glow-sm transition-all duration-200"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
                href="/Vercus_Mkasi_CV_full.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card hover:border-primary/50 text-foreground font-display font-medium text-sm transition-all duration-200"
            >
              <Download className="w-4 h-4 text-primary" />
              Download CV
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex items-center justify-center gap-3.5"
          >
            <a
                href="https://github.com/Vercusmkse"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg border border-border bg-card/60 hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
                href="https://www.linkedin.com/in/vercus-mkasi-b6aa6817b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg border border-border bg-card/60 hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
                href="mailto:vercusmkase@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-lg border border-border bg-card/60 hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
                href="tel:+27726809289"
                aria-label="Phone"
                className="p-2.5 rounded-lg border border-border bg-card/60 hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary"
            >
              <Phone className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-2 text-muted-foreground text-sm mt-6"
          >
            <MapPin className="w-4 h-4 text-primary/80" />
            <span>Johannesburg &amp; Port Elizabeth, South Africa</span>
          </motion.div>
        </div>

        <motion.a
            href="#projects"
            aria-label="Scroll to projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.a>
      </section>
  );
};

export default Hero;