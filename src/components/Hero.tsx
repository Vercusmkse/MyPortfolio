import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mx-auto mb-8 w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-primary/40 glow-md">
            <img src={profileImg} alt="Vercus Mkasi" className="w-full h-full object-cover object-top" />
          </div>
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-4">
            Software Engineer & Blockchain Developer
          </p>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6">
            <span className="text-foreground">Vercus</span>
            <br />
            <span className="text-gradient">Mkasi</span>
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-xl mx-auto mb-10 font-body leading-relaxed">
            Building decentralized solutions and AI-powered systems. 
            Co-Founder & CTO at Phucuka Mzansi Foundation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-5"
        >
          <a href="https://github.com/Vercusmkse" target="_blank" rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/vercus-mkasi" target="_blank" rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:vercusmkase@gmail.com"
            className="p-3 rounded-lg border border-border hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary">
            <Mail className="w-5 h-5" />
          </a>
          <a href="tel:+27726809289"
            className="p-3 rounded-lg border border-border hover:border-primary/50 hover:glow-sm transition-all duration-300 text-muted-foreground hover:text-primary">
            <Phone className="w-5 h-5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-2 text-muted-foreground text-sm mt-6"
        >
          <MapPin className="w-4 h-4" />
          <span>Johannesburg & Port Elizabeth, South Africa</span>
        </motion.div>
      </div>

      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-float"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
};

export default Hero;
