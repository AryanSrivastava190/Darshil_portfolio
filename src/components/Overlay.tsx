"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Section 1: 0% to 20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.2], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  // Section 2: 30% to 50%
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.5], [50, -50]);

  // Section 3: 60% to 80%
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.8], [50, -50]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Section 1 */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
              Darshil
            </h1>
            <p className="mt-6 text-xl md:text-3xl text-gray-300 font-light tracking-wide drop-shadow-md">
              From the Parade Ground to Programming..
            </p>
          </div>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-0 flex items-center justify-start px-6 md:px-16 lg:px-24"
        >
          <div className="max-w-2xl text-left">
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-white mb-6 drop-shadow-xl">
              An injury changed my path—not my purpose.
            </h2>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed drop-shadow-md border-l-4 border-white/50 pl-6">
              Today, I apply the discipline of an ex-Navy cadet to building impactful software with precision and determination.
            </p>
          </div>
        </motion.div>

        {/* Section 3 */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
        >
          <div className="max-w-xl text-right">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-xl">
              Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">design</span>
              <br />
              and <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">engineering.</span>
            </h2>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
