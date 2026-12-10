import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, Phone, Github, Linkedin, Globe, Compass, Copy, Check, Send } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const links = [
  { icon: Mail, label: "vercusmkase@gmail.com", href: "mailto:vercusmkase@gmail.com" },
  { icon: Phone, label: "072 680 9289", href: "tel:+27726809289" },
  { icon: Github, label: "GitHub", href: "https://github.com/Vercusmkse" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/vercus-mkasi-b6aa6817b/" },
  { icon: Compass, label: "Safaric Tours", href: "https://safarictours.com" },
  { icon: Globe, label: "Phucuka Mzansi Foundation", href: "https://www.phucukamzansifoundation.org.za" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText("vercusmkase@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = (data: ContactFormValues) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:vercusmkase@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email client...");
    reset();
  };

  return (
      <section id="contact" className="py-24 px-4 border-t border-border/60">
        <div className="max-w-5xl mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
          >
            <p className="text-primary font-display text-xs tracking-[0.2em] uppercase mb-2">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-muted-foreground font-body max-w-lg">
              Interested in collaborating on software engineering, blockchain systems, or business analysis? Send a message or reach out directly.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Direct links & copy email */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
            >
              <div className="p-6 rounded-xl bg-card border border-border">
                <p className="text-xs font-display uppercase tracking-wider text-muted-foreground mb-2">
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-3">
                  <a
                      href="mailto:vercusmkase@gmail.com"
                      className="text-foreground font-display font-medium hover:text-primary transition-colors truncate"
                  >
                    vercusmkase@gmail.com
                  </a>
                  <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-xs font-display text-foreground hover:text-primary transition-colors shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {links.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 px-4 py-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:glow-sm transition-all duration-300 text-sm font-body text-muted-foreground hover:text-primary"
                    >
                      <link.icon className="w-4 h-4 text-primary/80" />
                      {link.label}
                    </a>
                ))}
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                onSubmit={handleSubmit(onSubmit)}
                className="p-6 sm:p-7 rounded-xl bg-card border border-border space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-xs font-display uppercase tracking-wider text-muted-foreground mb-1.5">
                  Name
                </label>
                <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    {...register("name")}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                />
                {errors.name && (
                    <p className="text-destructive text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-display uppercase tracking-wider text-muted-foreground mb-1.5">
                  Email
                </label>
                <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                />
                {errors.email && (
                    <p className="text-destructive text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-display uppercase tracking-wider text-muted-foreground mb-1.5">
                  Message
                </label>
                <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell me about your project or role..."
                    {...register("message")}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
                />
                {errors.message && (
                    <p className="text-destructive text-xs mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-display font-medium text-sm hover:opacity-90 glow-sm transition-all duration-200"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </motion.form>
          </div>

          <footer className="mt-20 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-muted-foreground text-xs font-body">
            <p>© {new Date().getFullYear()} Vercus Mkasi. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
              <a href="/Vercus_Mkasi_CV_full.pdf" download className="hover:text-primary transition-colors">Resume</a>
            </div>
          </footer>
        </div>
      </section>
  );
};

export default Contact;