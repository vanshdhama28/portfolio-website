"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  // Section 1: 0% scroll
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.22], [0, -120]);
  const scale1 = useTransform(scrollYProgress, [0, 0.22], [1, 0.95]);

  // Section 2: 30% scroll
  const opacity2 = useTransform(
    scrollYProgress,
    [0.26, 0.35, 0.48, 0.55],
    [0, 1, 1, 0]
  );
  const y2 = useTransform(scrollYProgress, [0.26, 0.55], [120, -120]);

  // Section 3: 60% scroll
  const opacity3 = useTransform(
    scrollYProgress,
    [0.60, 0.70, 0.85, 0.95],
    [0, 1, 1, 0]
  );
  const y3 = useTransform(scrollYProgress, [0.60, 0.95], [120, -120]);

  return (
    <div className="absolute inset-0 flex flex-col pointer-events-none z-10 justify-center h-full w-full px-8 md:px-24">
      {/* Visual noise overlay for texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1, scale: scale1 }}
        className="absolute inset-0 flex items-center justify-center text-center"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-black/40 blur-[80px] rounded-full pointer-events-none z-0" />
          <div className="relative z-10 drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 mb-6 drop-shadow-sm bg-[length:200%_auto] animate-gradient">
              Vansh Dhama
            </h1>
            <p className="text-xl md:text-3xl text-white/80 font-light tracking-[0.2em] uppercase">
              Aspiring Full Stack Developer
            </p>
          </div>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-center justify-start text-left max-w-7xl mx-auto w-full px-8"
      >
        <div className="relative drop-shadow-[0_0_20px_rgba(0,0,0,0.9)]">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white max-w-3xl leading-[1.1] tracking-tighter">
            3rd Year <br/> B.E. CSE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-[length:200%_auto] animate-gradient">Student.</span>
          </h2>
        </div>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-center justify-end text-right max-w-7xl mx-auto w-full px-8"
      >
        <div className="relative drop-shadow-[0_0_20px_rgba(0,0,0,0.9)]">
           <h2 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white max-w-3xl leading-[1.1] tracking-tighter">
            Innovating <br/> with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-[length:200%_auto] animate-gradient">AI.</span>
          </h2>
        </div>
      </motion.div>
    </div>
  );
}
