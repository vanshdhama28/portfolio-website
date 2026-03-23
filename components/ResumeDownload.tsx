"use client";

import { motion } from "framer-motion";
import { Download, Eye } from "lucide-react";

export default function ResumeDownload() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 border-t border-white/5 pb-40 overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <motion.div
           animate={{
             scale: [1, 1.1, 1],
             opacity: [0.3, 0.5, 0.3],
           }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
           className="w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Experience</span>
          </div>
          <h3 className="text-5xl md:text-7xl font-extrabold mb-16 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 bg-[length:200%_auto] animate-gradient">
            Curriculum <span className="text-white/40">Vitae.</span>
          </h3>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-12 md:p-20 flex flex-col items-center justify-center max-w-3xl mx-auto shadow-[0_0_50px_rgba(255,255,255,0.02)] group hover:shadow-[0_0_80px_rgba(255,255,255,0.05)] transition-shadow duration-700"
        >
          {/* Decorative Inner Glow on Hover */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-white/10 blur-[120px] rounded-full pointer-events-none" />

          <p className="text-white/60 text-xl mb-12 max-w-lg leading-relaxed font-light relative z-10">
            A comprehensive overview of my professional timeline, technical proficiencies, and academic foundations.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 w-full justify-center relative z-10">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/VanshDhama_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-5 rounded-full bg-white text-black font-semibold shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-shadow group/btn"
            >
              <Eye className="w-5 h-5 group-hover/btn:text-neutral-700" />
              <span>View Resume</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/VanshDhama_Resume.pdf"
              download="Vansh_Dhama_Resume.pdf"
              className="flex items-center justify-center gap-3 px-8 py-5 rounded-full bg-white/5 border border-white/20 text-white font-semibold hover:bg-white/10 hover:border-white/40 transition-colors group/btn"
            >
              <Download className="w-5 h-5 group-hover/btn:-translate-y-1 transition-transform" />
              <span>Download PDF</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
