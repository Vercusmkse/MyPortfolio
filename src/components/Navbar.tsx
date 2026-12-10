import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => item.href.slice(1));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
      <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
              scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
          }`}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-4">
          <a
              href="#"
              className="font-display font-bold text-lg tracking-tight text-foreground hover:text-primary transition-colors"
          >
            VM<span className="text-primary">.</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                  <a
                      key={item.label}
                      href={item.href}
                      className={`text-sm font-body transition-colors ${
                          isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
                      }`}
                  >
                    {item.label}
                  </a>
              );
            })}
            <a
                href="/Vercus_Mkasi_CV_full.pdf"
                download
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-primary/40 bg-primary/10 text-primary text-sm font-display font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
              <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
              >
                <div className="flex flex-col px-4 py-4 gap-3">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.href.slice(1);
                    return (
                        <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`py-1.5 text-sm font-body transition-colors ${
                                isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-primary"
                            }`}
                        >
                          {item.label}
                        </a>
                    );
                  })}
                  <a
                      href="/Vercus_Mkasi_CV_full.pdf"
                      download
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center gap-2 mt-2 px-4 py-2.5 rounded-lg border border-primary/40 bg-primary/10 text-primary text-sm font-display font-medium"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </nav>
  );
};

export default Navbar;