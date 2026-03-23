"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code, MonitorSmartphone, PenTool, Layers } from "lucide-react";

const PROJECTS = [
  {
    title: "Project Alpha",
    category: "WebGL / React",
    year: "2024",
    link: "#",
    icon: <Code className="w-5 h-5" />,
    color: "from-blue-500/20 to-cyan-500/20",
    borderGlow: "group-hover:border-cyan-500/50"
  },
  {
    title: "Digital Ecosystem",
    category: "Fullstack / Next.js",
    year: "2023",
    link: "#",
    icon: <MonitorSmartphone className="w-5 h-5" />,
    color: "from-purple-500/20 to-pink-500/20",
    borderGlow: "group-hover:border-pink-500/50"
  },
  {
    title: "Immersive Campaign",
    category: "Creative Coding",
    year: "2022",
    link: "#",
    icon: <Layers className="w-5 h-5" />,
    color: "from-emerald-500/20 to-teal-500/20",
    borderGlow: "group-hover:border-teal-500/50"
  },
  {
    title: "Brand Platform",
    category: "UX / UI Design",
    year: "2021",
    link: "#",
    icon: <PenTool className="w-5 h-5" />,
    color: "from-orange-500/20 to-amber-500/20",
    borderGlow: "group-hover:border-amber-500/50"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 min-h-screen border-t border-white/5 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span>Selected Work</span>
            </div>
            <h3 className="text-5xl md:text-7xl text-white font-extrabold tracking-tighter">
              Recent <span className="text-white/40">Projects.</span>
            </h3>
          </div>

        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {PROJECTS.map((project, i) => (
            <motion.a
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.01 }}
              href={project.link}
              className={`group relative flex flex-col justify-between h-[450px] p-8 md:p-10 rounded-3xl overflow-hidden bg-white/[0.03] backdrop-blur-xl border border-white/10 ${project.borderGlow} transition-all duration-700 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]`}
            >
              {/* Animated Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

              <div className="flex justify-between items-start relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 group-hover:scale-110 group-hover:bg-white/10 transition-transform duration-500">
                  {project.icon}
                </div>

                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all transform group-hover:scale-110 duration-500 shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  <ArrowUpRight strokeWidth={2} size={20} />
                </div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-white/70 bg-white/10 backdrop-blur-md border border-white/5">
                    {project.category}
                  </span>
                  <span className="text-white/40 text-sm">{project.year}</span>
                </div>
                <h4 className="text-4xl text-white font-extrabold tracking-tighter group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-white/80 group-hover:to-white/40 group-hover:bg-[length:200%_auto] group-hover:animate-gradient transition-all duration-500">
                  {project.title}
                </h4>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
