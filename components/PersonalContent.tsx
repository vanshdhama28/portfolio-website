"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Code2, Sparkles, BookOpen, BrainCircuit } from "lucide-react";

export default function PersonalContent() {
  return (
    <section className="relative w-full bg-[#121212] py-32 px-8 md:px-24 border-t border-white/5 overflow-hidden">
      {/* Animated Background Decorative Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[150px]"
        />
        <motion.div
          animate={{
            opacity: [0.1, 0.25, 0.1],
            scale: [1, 1.5, 1],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[150px]"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Behind the Code</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-6">
            Personal <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-[length:200%_auto] animate-gradient">Background.</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl font-light leading-relaxed">
            A deeper look into my educational journey, my origins, and what drives my passion for building digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="group relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 text-purple-400 group-hover:scale-110 transition-transform duration-500">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-medium text-white tracking-tight">Education</h3>
            </div>

            <div className="space-y-8 text-white/70 relative before:absolute before:inset-0 before:ml-[6px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group/item">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-[#121212] bg-purple-500 absolute left-[-2px] md:left-1/2 md:-translate-x-1/2 shadow-[0_0_10px_rgba(168,85,247,0.5)] z-10" />
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] ml-8 md:ml-0 pl-0 md:group-odd/item:pr-8 md:group-even/item:pl-8 md:text-right group-odd/item:text-left">
                   <p className="text-xl font-semibold text-white/90">B.E. CSE at Chandigarh University</p>
                   <p className="text-sm mt-2 text-white/50 bg-white/5 inline-block px-3 py-1 rounded-full border border-white/10">3rd Year Student</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group/item">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-[#121212] bg-blue-500 absolute left-[-2px] md:left-1/2 md:-translate-x-1/2 z-10" />
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] ml-8 md:ml-0 pl-0 md:group-odd/item:pr-8 md:group-even/item:pl-8 md:text-right group-odd/item:text-left">
                   <p className="text-xl font-semibold text-white/90">Dayawati Modi Academy</p>
                   <p className="text-sm mt-2 text-white/50">Completed 10th & 12th</p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Origins and Interests separate cards */}
          <div className="flex flex-col gap-8">
            {/* Origins Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="group relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-400 group-hover:scale-110 transition-transform duration-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-medium text-white tracking-tight">Origins</h3>
              </div>
  
              <div>
                <p className="text-sm uppercase tracking-widest text-white/40 mb-2 font-medium">Birthplace</p>
                <p className="text-2xl font-medium text-white/90">Baghpat, UP</p>
              </div>
            </motion.div>
  
            {/* Interests Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="group relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden flex-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 text-purple-400 group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-medium text-white tracking-tight">Core Interests</h3>
              </div>
  
              <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm hover:bg-white/10 transition-colors">
                    <BrainCircuit className="w-4 h-4 text-purple-400" /> Artificial Intelligence
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm hover:bg-white/10 transition-colors">
                    <Code2 className="w-4 h-4 text-blue-400" /> Full-Stack Dev
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm hover:bg-white/10 transition-colors">
                    <BookOpen className="w-4 h-4 text-emerald-400" /> Continuous Learning
                  </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
