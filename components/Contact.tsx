"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, ArrowRight, MessageSquare } from "lucide-react";
import { useState } from "react";

const SOCIAL_LINKS = [
  { name: "GitHub", icon: <Github className="w-5 h-5" />, href: "https://github.com/vanshdhama28" },
  { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/vansh-dhama-2ab786293/" },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setStatus("loading");
      const form = e.currentTarget;
      const formData = new FormData(form);
      
      try {
          const response = await fetch("https://formsubmit.co/ajax/vansh.dhama2004@gmail.com", {
              method: "POST",
              headers: { 
                  'Content-Type': 'application/json',
                  'Accept': 'application/json'
              },
              body: JSON.stringify({
                  name: formData.get("name"),
                  email: formData.get("email"),
                  message: formData.get("message"),
                  _subject: "New Message from Portfolio Website"
              })
          });
          
          if (response.ok) {
              setStatus("success");
              form.reset();
              setTimeout(() => setStatus("idle"), 5000);
          } else {
              setStatus("error");
              setTimeout(() => setStatus("idle"), 5000);
          }
      } catch (error) {
          setStatus("error");
          setTimeout(() => setStatus("idle"), 5000);
      }
  };

  return (
    <section className="relative z-20 bg-[#121212] pt-32 pb-16 px-8 border-t border-white/5 overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none -translate-x-1/3 -translate-y-1/3" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-start">
          
          {/* Left Column: Heading & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-8">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>Get in Touch</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-8">
                Let&apos;s build <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-[length:200%_auto] animate-gradient">something great.</span>
              </h2>
              <p className="text-xl text-white/50 max-w-md font-light leading-relaxed mb-12">
                I&apos;m currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I&apos;ll try my best to get back to you!
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8 lg:mt-12">
              {SOCIAL_LINKS.map((link, index) => {
                const isExternal = !link.href.startsWith("mailto:") && !link.href.startsWith("tel:");
                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    whileHover={{ y: -5, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 px-6 py-4 rounded-full bg-white/[0.03] border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all text-white/80 hover:text-white"
                  >
                    {link.icon}
                    <span className="font-medium tracking-wide">{link.name}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full max-w-xl lg:ml-auto"
          >
            <form 
               onSubmit={handleSubmit}
               className="p-8 md:p-10 rounded-[2rem] bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-2xl space-y-6"
            >
              <h3 className="text-2xl font-semibold text-white mb-8 tracking-tight">Send me a message</h3>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 uppercase tracking-widest pl-1">Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 uppercase tracking-widest pl-1">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 uppercase tracking-widest pl-1">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === "loading"}
                className="w-full mt-4 flex items-center justify-center gap-2 group bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-2xl px-6 py-4 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>
                  {status === "loading" ? "Sending..." : status === "success" ? "Message Sent!" : status === "error" ? "Error Sending" : "Send Message"}
                </span>
                {status === "idle" && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
